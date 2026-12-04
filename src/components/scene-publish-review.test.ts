// @vitest-environment jsdom
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { expect, it, vi } from 'vitest';
import type { Snapshot } from '@/lib/types';
import { ScenePublishReview } from './scene-publish-review';

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

it('previews the destination and opts into party movement only for the current review', async () => {
  const scene: Snapshot['scenes'][number] = {
    id: 'draft',
    game_id: 'game',
    name: 'Forest',
    asset_id: 'map',
    width: 600,
    height: 400,
    units_per_pixel: 1,
    unit: 'ft',
    fog: [],
    revision: 2,
  };
  const snapshot: Snapshot = {
    role: 'gm',
    userId: 'gm',
    game: { id: 'game', gm_id: 'gm', name: 'Game', active_scene_id: 'live', dice: [20] },
    scenes: [{ ...scene, id: 'live', name: 'Town' }, scene],
    preparedSceneId: scene.id,
    onboarding: { invited: false, hasRolled: false, spawn: { x: 100, y: 100 } },
    actors: [],
    diceStyles: [],
    grants: [],
    members: [],
    rolls: [],
    rollCues: [],
    templates: [],
    tokens: [],
  };
  const onPublish = vi.fn(async () => undefined);
  const container = document.createElement('div');
  document.body.append(container);
  const root = createRoot(container);
  const button = (label: string) =>
    [...container.querySelectorAll('button')].find((item) => item.textContent === label)!;
  const checkbox = () => container.querySelector<HTMLInputElement>('input[type=checkbox]')!;
  try {
    await act(async () =>
      root.render(
        createElement(ScenePublishReview, { scene, snapshot, onPublish, blocked: false }),
      ),
    );
    await act(async () => button('Review and publish').click());
    expect(container.textContent).toContain('Publish Forest?');
    expect(container.textContent).toContain('This replaces Town as the live map.');
    expect(checkbox().checked).toBe(false);
    expect(onPublish).not.toHaveBeenCalled();

    await act(async () => checkbox().click());
    expect(container.textContent).toContain('The destination point is concealed.');
    await act(async () => button('Cancel').click());
    await act(async () => button('Review and publish').click());
    expect(checkbox().checked).toBe(false);
    await act(async () => button('Publish scene').click());
    expect(onPublish).toHaveBeenCalledExactlyOnceWith(false);

    await act(async () => button('Review and publish').click());
    await act(async () => checkbox().click());
    await act(async () => button('Publish scene').click());
    expect(onPublish).toHaveBeenNthCalledWith(2, true);
  } finally {
    await act(async () => root.unmount());
    container.remove();
  }
});
