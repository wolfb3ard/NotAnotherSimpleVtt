'use client';

import { useRef, useState } from 'react';
import { visibleAt } from '@/lib/geometry';
import type { Snapshot } from '@/lib/types';

export function ScenePublishReview({
  scene,
  snapshot,
  blocked,
  onPublish,
}: {
  scene: Snapshot['scenes'][number];
  snapshot: Snapshot;
  blocked: boolean;
  onPublish: (bringParty: boolean) => Promise<unknown>;
}) {
  const [reviewing, setReviewing] = useState(false);
  const [bringParty, setBringParty] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const reviewButton = useRef<HTMLButtonElement>(null);
  const reviewHeading = useRef<HTMLHeadingElement>(null);
  const live = snapshot.scenes.find((s) => s.id === snapshot.game.active_scene_id);
  const spawn = snapshot.onboarding?.spawn ?? { x: scene.width / 2, y: scene.height / 2 };
  const visibleTokens = snapshot.tokens.filter(
    (t) => t.scene_id === scene.id && !t.hidden && visibleAt(scene.fog, t.x, t.y),
  ).length;

  function closeReview() {
    setReviewing(false);
    setBringParty(false);
    requestAnimationFrame(() => reviewButton.current?.focus());
  }
  if (!reviewing)
    return (
      <button
        ref={reviewButton}
        className="primary"
        disabled={blocked}
        onClick={() => {
          setReviewing(true);
          requestAnimationFrame(() => {
            const heading = reviewHeading.current;
            heading?.closest('form')?.scrollIntoView?.({ block: 'start' });
            heading?.focus({ preventScroll: true });
          });
        }}
      >
        Review and publish
      </button>
    );

  return (
    <form
      className="card stack"
      aria-label="Publish review"
      aria-busy={publishing}
      onSubmit={async (event) => {
        event.preventDefault();
        if (publishing || blocked) return;
        setPublishing(true);
        try {
          await onPublish(bringParty);
        } finally {
          setPublishing(false);
          closeReview();
        }
      }}
    >
      <h3 ref={reviewHeading} tabIndex={-1}>
        Publish {scene.name}?
      </h3>
      <p>
        {live ? (
          <>
            This replaces <strong>{live.name}</strong> as the live map.
          </>
        ) : (
          <>This becomes the party’s first live map.</>
        )}{' '}
        Players will see the revealed areas and{' '}
        {visibleTokens === 1 ? '1 placed token' : `${visibleTokens} placed tokens`} before any party
        transfers. Concealed areas and hidden tokens stay private.
      </p>
      {live && (
        <label className="dnd-check">
          <input
            type="checkbox"
            checked={bringParty}
            disabled={publishing}
            onChange={(event) => setBringParty(event.target.checked)}
          />
          Bring player characters from {live.name}
        </label>
      )}
      <p className="small muted">
        {bringParty
          ? `Characters already placed here stay put. The rest get a token at ${snapshot.onboarding?.spawn ? 'the party spawn' : 'the map center'}.`
          : 'No character tokens will be moved or added.'}
      </p>
      {bringParty && !visibleAt(scene.fog, spawn.x, spawn.y) && (
        <p className="notice">
          The destination point is concealed. Reveal it so players can see their tokens.
        </p>
      )}
      <div className="wrap">
        <button className="primary" disabled={publishing || blocked}>
          {publishing ? 'Publishing…' : 'Publish scene'}
        </button>
        <button type="button" disabled={publishing} onClick={closeReview}>
          Cancel
        </button>
      </div>
    </form>
  );
}
