import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import { I18nProvider } from '../../i18n';
import type { ModRow, NewModsCheck } from '../../shared/backend';
import { useAction } from '../../shared/hooks';

const downloadNewMods = vi.fn(() => Promise.resolve(true));
const checkNewMods = vi.fn(() => Promise.resolve({ new: ['Outback'] } as unknown as NewModsCheck));
vi.mock('../../shared/backend', () => ({
  backend: {
    downloadNewMods: () => downloadNewMods(),
    checkNewMods: () => checkNewMods(),
  },
}));

import { CheckNewMods, PendingMods } from './ModsPage';

const row = (id: number, name: string, installed: boolean, live = '') =>
  ({ id, name, size: 1, onDisk: 0, installed, subscribed: true, live, done: 0 }) as ModRow;

const mods = [
  row(1, 'Border', true),
  row(2, 'Operation Metro', false),
  row(3, 'Outback', false),
  row(4, 'Estates', false, 'installing'),
];

const ui = (running: boolean, list = mods, ask = 0) => (
  <I18nProvider initial="en-US">
    <PendingMods mods={list} running={running} ask={ask} />
  </I18nProvider>
);

// Mods inscritos e ainda não baixados (ADR-038): o servidor baixa ao iniciar.
describe('PendingMods', () => {
  beforeEach(() => {
    downloadNewMods.mockClear();
    downloadNewMods.mockImplementation(() => Promise.resolve(true));
  });

  it('lists the mods not downloaded yet and starts the server', async () => {
    render(ui(false));
    expect(screen.getByText(/Not downloaded yet: Operation Metro, Outback\./)).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Download now' }));
    expect(downloadNewMods).toHaveBeenCalledTimes(1);
    expect(await screen.findByText(/The server is starting and downloads/)).toBeInTheDocument();
  });

  it('asks before restarting a running server', async () => {
    render(ui(true));
    await userEvent.click(screen.getByRole('button', { name: 'Restart and download now' }));
    expect(downloadNewMods).not.toHaveBeenCalled();
    expect(screen.getByText(/players leave for a moment/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Restart now' }));
    expect(downloadNewMods).toHaveBeenCalledTimes(1);
  });

  it('shows nothing when every subscribed mod is on disk', () => {
    const { container } = render(ui(false, [row(1, 'Border', true)]));
    expect(container).toBeEmptyDOMElement();
  });

  // ADR-053: "Check for new mods" achou mods: parado, baixa na hora; ligado, pergunta antes de reiniciar.
  it('downloads at once after a check when the server is stopped', async () => {
    const { rerender } = render(ui(false));
    rerender(ui(false, mods, 1));
    expect(await screen.findByText(/The server is starting and downloads/)).toBeInTheDocument();
    expect(downloadNewMods).toHaveBeenCalledTimes(1);
  });

  it('asks first after a check when the server is running', async () => {
    const { rerender } = render(ui(true));
    rerender(ui(true, mods, 1));
    expect(await screen.findByText(/players leave for a moment/)).toBeInTheDocument();
    expect(downloadNewMods).not.toHaveBeenCalled();
  });

  it('says so when the app had nothing new to download', async () => {
    downloadNewMods.mockImplementation(() => Promise.resolve(false));
    render(ui(false));
    await userEvent.click(screen.getByRole('button', { name: 'Download now' }));
    expect(await screen.findByText(/No new mods/)).toBeInTheDocument();
  });
});

function Check({ next, onChecked }: { next?: string; onChecked: (c: NewModsCheck) => void }) {
  const action = useAction();
  return <CheckNewMods next={next} disabled={false} run={action.run} onChecked={onChecked} />;
}

describe('CheckNewMods', () => {
  it('checks mod.io and hands over what it found', async () => {
    const onChecked = vi.fn();
    render(
      <I18nProvider initial="en-US">
        <Check onChecked={onChecked} />
      </I18nProvider>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Check for new mods' }));
    expect(checkNewMods).toHaveBeenCalledTimes(1);
    expect(onChecked).toHaveBeenCalledWith({ new: ['Outback'] });
  });

  it('stays off with a countdown until the next check is allowed', () => {
    const next = new Date(Date.now() + 20_000).toISOString();
    render(
      <I18nProvider initial="en-US">
        <Check next={next} onChecked={vi.fn()} />
      </I18nProvider>,
    );
    const btn = screen.getByRole('button', { name: /Check again in (19|20) s/ });
    expect(btn).toBeDisabled();
  });
});
