import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { vi } from 'vitest';
import { I18nProvider } from '../i18n';
import { UnsavedProvider, useUnsaved, useUnsavedGuard } from './unsaved';

// Página de teste: "Change" deixa mudanças não salvas; save devolve o que o teste mandar.
function Page({ save }: { save: () => Promise<boolean> }) {
  const [dirty, setDirty] = useState(false);
  useUnsavedGuard(dirty, save);
  return (
    <button type="button" onClick={() => setDirty(true)}>
      Change
    </button>
  );
}

function Nav({ onLeave }: { onLeave: () => void }) {
  const { confirm } = useUnsaved();
  return (
    <button type="button" onClick={() => confirm(onLeave)}>
      Leave
    </button>
  );
}

const show = (save: () => Promise<boolean>, onLeave: () => void) =>
  render(
    <I18nProvider initial="en-US">
      <UnsavedProvider>
        <Page save={save} />
        <Nav onLeave={onLeave} />
      </UnsavedProvider>
    </I18nProvider>,
  );

// Pedido de 09/12/2026: sair de Servidor sem salvar perdia as mudanças sem aviso.
describe('unsaved changes guard', () => {
  it('leaves at once when nothing changed', async () => {
    const onLeave = vi.fn();
    show(() => Promise.resolve(true), onLeave);
    await userEvent.click(screen.getByRole('button', { name: 'Leave' }));
    expect(onLeave).toHaveBeenCalledOnce();
    expect(screen.queryByRole('alertdialog')).toBeNull();
  });

  it('asks first, and keeps editing stays on the page', async () => {
    const onLeave = vi.fn();
    show(() => Promise.resolve(true), onLeave);
    await userEvent.click(screen.getByRole('button', { name: 'Change' }));
    await userEvent.click(screen.getByRole('button', { name: 'Leave' }));
    expect(screen.getByRole('alertdialog', { name: 'Unsaved changes' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Keep editing' }));
    expect(onLeave).not.toHaveBeenCalled();
    expect(screen.queryByRole('alertdialog')).toBeNull();
  });

  it('leaves without saving, or saves and leaves', async () => {
    const onLeave = vi.fn();
    const save = vi.fn(() => Promise.resolve(true));
    show(save, onLeave);
    await userEvent.click(screen.getByRole('button', { name: 'Change' }));
    await userEvent.click(screen.getByRole('button', { name: 'Leave' }));
    await userEvent.click(screen.getByRole('button', { name: 'Leave without saving' }));
    expect(onLeave).toHaveBeenCalledOnce();
    expect(save).not.toHaveBeenCalled();

    await userEvent.click(screen.getByRole('button', { name: 'Leave' }));
    await userEvent.click(screen.getByRole('button', { name: 'Save and leave' }));
    expect(save).toHaveBeenCalledOnce();
    expect(onLeave).toHaveBeenCalledTimes(2);
  });

  it('stays on the page when saving fails', async () => {
    const onLeave = vi.fn();
    show(() => Promise.resolve(false), onLeave);
    await userEvent.click(screen.getByRole('button', { name: 'Change' }));
    await userEvent.click(screen.getByRole('button', { name: 'Leave' }));
    await userEvent.click(screen.getByRole('button', { name: 'Save and leave' }));
    expect(onLeave).not.toHaveBeenCalled();
    expect(screen.queryByRole('alertdialog')).toBeNull();
  });
});
