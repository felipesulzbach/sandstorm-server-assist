import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { TriangleAlert } from 'lucide-react';
import { useI18n } from '../i18n';

/** O que a página com mudanças não salvas sabe fazer antes de o usuário sair dela. */
export type UnsavedGuard = {
  /** Salva; devolve false se não salvou (o erro aparece na própria página). */
  save: () => Promise<boolean>;
};

type Ctx = {
  setGuard: (g: UnsavedGuard | null) => void;
  /** Roda `leave` na hora, ou depois de o usuário escolher salvar ou descartar as mudanças. */
  confirm: (leave: () => void) => void;
};

// Sem provedor (testes de um componente só): sai direto.
const UnsavedContext = createContext<Ctx>({ setGuard: () => {}, confirm: (leave) => leave() });

export const useUnsaved = () => useContext(UnsavedContext);

/** A página registra o guarda enquanto tem mudanças não salvas; ao desmontar, o guarda sai. */
export function useUnsavedGuard(dirty: boolean, save: () => Promise<boolean>) {
  const { setGuard } = useUnsaved();
  const saveRef = useRef(save);
  saveRef.current = save;
  useEffect(() => {
    setGuard(dirty ? { save: () => saveRef.current() } : null);
    return () => setGuard(null);
  }, [dirty, setGuard]);
}

/**
 * Trocar de página, de servidor ou fechar a janela com mudanças não salvas perdia tudo sem aviso. Agora o app
 * pergunta: continuar editando, sair sem salvar ou salvar e sair.
 */
export function UnsavedProvider({ children }: { children: ReactNode }) {
  const { t } = useI18n();
  const guard = useRef<UnsavedGuard | null>(null);
  const [pending, setPending] = useState<(() => void) | null>(null);
  const [busy, setBusy] = useState(false);
  const saveBtn = useRef<HTMLButtonElement>(null);

  const setGuard = useCallback((g: UnsavedGuard | null) => {
    guard.current = g;
  }, []);
  const confirm = useCallback((leave: () => void) => {
    if (guard.current) setPending(() => leave);
    else leave();
  }, []);

  const stay = useCallback(() => {
    if (!busy) setPending(null);
  }, [busy]);

  useEffect(() => {
    if (!pending) return;
    saveBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && stay();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [pending, stay]);

  // O guarda sai quando a página desmonta (ou salva); se ela continuar aberta, continua protegida.
  const leave = (fn: () => void) => {
    setPending(null);
    fn();
  };

  return (
    <UnsavedContext.Provider value={{ setGuard, confirm }}>
      {children}
      {pending && (
        <div className="modal-backdrop">
          <div
            className="modal modal--small"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="unsaved-title"
            aria-describedby="unsaved-text"
          >
            <header className="modal__head">
              <h2 id="unsaved-title" className="card__title">
                <TriangleAlert size={18} aria-hidden /> {t('unsaved.title')}
              </h2>
            </header>
            <div className="modal__body">
              <p id="unsaved-text">{t('unsaved.text')}</p>
            </div>
            <footer className="modal__foot">
              <button type="button" className="btn" disabled={busy} onClick={stay}>
                {t('unsaved.stay')}
              </button>
              <button
                type="button"
                className="btn btn--danger"
                disabled={busy}
                onClick={() => leave(pending)}
              >
                {t('unsaved.discard')}
              </button>
              <button
                ref={saveBtn}
                type="button"
                className="btn btn--primary"
                disabled={busy}
                onClick={async () => {
                  setBusy(true);
                  const ok = await guard.current?.save().catch(() => false);
                  setBusy(false);
                  // Não salvou (campo inválido): fica na página, que mostra o erro.
                  if (ok) leave(pending);
                  else setPending(null);
                }}
              >
                {t('unsaved.save')}
              </button>
            </footer>
          </div>
        </div>
      )}
    </UnsavedContext.Provider>
  );
}
