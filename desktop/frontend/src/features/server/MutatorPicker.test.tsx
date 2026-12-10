import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import { I18nProvider } from '../../i18n';

vi.mock('../../shared/backend', () => ({
  backend: {
    mutators: () =>
      Promise.resolve([
        { id: 'BulletSponge', label: 'Bullet Sponge', changes: [], conflicts: [] },
        { id: 'Ultralethal', label: 'Ultralethal', changes: [], conflicts: [] },
        {
          id: 'AllYouCanEat',
          label: 'All You Can Eat',
          changes: ['supply'],
          conflicts: ['Strapped'],
        },
        { id: 'Strapped', label: 'Strapped', changes: ['supply'], conflicts: ['AllYouCanEat'] },
      ]),
    modMutators: () => Promise.resolve([]),
    status: () => Promise.resolve({ refusedMutators: ['Ultralethal'] }),
    pendingModMutators: () =>
      Promise.resolve([
        { modId: 2947266, modName: 'Faster Reloads', reason: 'otherAccount' },
        { modId: 119098, modName: 'Tactical Bots', reason: 'otherAccount' },
        { modId: 144626, modName: 'Double Health', reason: 'notDownloaded' },
      ]),
  },
}));

import { MutatorPicker } from './MapsExtras';

// 13/11/2026: o servidor recusou o Ultralethal no Checkpoint (com e sem o Bullet Sponge); só o log dizia (ADR-041).
describe('MutatorPicker', () => {
  it('marks the mutators the server refused on the current map', async () => {
    render(
      <I18nProvider initial="en-US">
        <MutatorPicker value={['BulletSponge', 'Ultralethal']} onChange={() => {}} />
      </I18nProvider>,
    );
    expect(await screen.findByText(/the server refused: Ultralethal/)).toBeInTheDocument();
    const ultra = screen.getByText('Ultralethal', { selector: 'span' }).closest('label')!;
    expect(within(ultra).getByText('refused by the server')).toBeInTheDocument();
    const sponge = screen.getByText('Bullet Sponge').closest('label')!;
    expect(within(sponge).queryByText('refused by the server')).toBeNull();
  });

  // Mutators que trocam os mesmos pontos de abastecimento iniciais: um sobrescreve o outro (ADR-045).
  it('turns off the game mutators that change the same setting as a chosen one', async () => {
    render(
      <I18nProvider initial="en-US">
        <MutatorPicker value={['AllYouCanEat']} onChange={() => {}} />
      </I18nProvider>,
    );
    const strapped = (await screen.findByText('Strapped', { selector: 'span' })).closest('label')!;
    expect(within(strapped).getByRole('checkbox')).toBeDisabled();
    expect(within(strapped).getByText(/same setting as All You Can Eat/)).toBeInTheDocument();
    const sponge = screen.getByText('Bullet Sponge').closest('label')!;
    expect(within(sponge).getByRole('checkbox')).toBeEnabled();
    const eat = screen.getByText('All You Can Eat', { selector: 'span' }).closest('label')!;
    expect(within(eat).getByRole('checkbox')).toBeEnabled();
  });

  // Busca na lista (pedido de 14/11/2026): pelo nome, pela chave do jogo ou pela descrição.
  it('filters the list by name, game key or description', async () => {
    render(
      <I18nProvider initial="en-US">
        <MutatorPicker value={[]} onChange={() => {}} />
      </I18nProvider>,
    );
    const search = await screen.findByRole('searchbox', { name: 'Search the mutators' });
    await userEvent.type(search, 'all you');
    expect(screen.getByText('All You Can Eat', { selector: 'span' })).toBeInTheDocument();
    expect(screen.queryByText('Bullet Sponge')).toBeNull();
    await userEvent.clear(search);
    await userEvent.type(search, 'bulletsponge');
    expect(screen.getByText('Bullet Sponge')).toBeInTheDocument();
    expect(screen.queryByText('Strapped', { selector: 'span' })).toBeNull();
    await userEvent.clear(search);
    await userEvent.type(search, 'zzz');
    expect(screen.getByText('Nothing found for "zzz".')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Clear search' }));
    expect(screen.getByText('Strapped', { selector: 'span' })).toBeInTheDocument();
  });

  // 09/12/2026, comunidade: mutators de mods inscritos não apareciam, sem dizer por quê (ADR-050).
  it('says why a subscribed mutator mod is not in the list yet', async () => {
    render(
      <I18nProvider initial="en-US">
        <MutatorPicker value={[]} onChange={() => {}} />
      </I18nProvider>,
    );
    expect(await screen.findByText('Mutator mods the server cannot use yet:')).toBeInTheDocument();
    // Um aviso por motivo, com os mods dele juntos.
    const bots = screen.getByText('Faster Reloads, Tactical Bots').closest('li')!;
    expect(within(bots).getByText(/probably your player account/)).toBeInTheDocument();
    const health = screen.getByText('Double Health').closest('li')!;
    expect(within(health).getByText(/not downloaded yet/)).toBeInTheDocument();
    // Não é um mutator para marcar: o servidor não o carregaria.
    expect(within(bots).queryByRole('checkbox')).toBeNull();
    expect(screen.queryByText(/No mutator in the installed mods/)).toBeNull();
  });

  it('flags two conflicting mutators kept from an older profile without locking them', async () => {
    render(
      <I18nProvider initial="en-US">
        <MutatorPicker value={['AllYouCanEat', 'Strapped']} onChange={() => {}} />
      </I18nProvider>,
    );
    const strapped = (await screen.findByText('Strapped', { selector: 'span' })).closest('label')!;
    expect(within(strapped).getByRole('checkbox')).toBeEnabled();
    expect(within(strapped).getByText('conflict')).toBeInTheDocument();
  });
});
