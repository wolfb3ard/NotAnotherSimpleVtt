# Not Another Simple Vtt — UX redesign roadmap

Redesign the app around three jobs: **join a table, take a turn, and run a scene**. This roadmap complements the [VTT v2 feature roadmap](../vtt_v2.md). Preserve existing campaigns, legacy sheets, manual overrides, and server-enforced permissions and visibility.

## Design review baseline

The Impeccable review found a recognizable tabletop with useful building blocks: the private practice scene, **My character**, turn cues, reversible map edits, and persistent roll history. The main problems were:

- At a 390 px viewport the room still occupies 1,000 px. Navigation clips at narrow widths and browser zoom, and moving an existing token requires a pointer.
- First-session guidance sends users to other panels instead of giving them an immediate action. Practice is tucked into Settings.
- The default sheet covers much of the map and puts audience, settings, builder, and catalogue controls above combat essentials. A sticky save bar takes space even when there is no draft.
- Roll audience, player preview, and publishing consequences are easy to miss. Undo can restore fog but cannot retract something players already saw.

The review used deployed sign-in and invalid invitation pages, local GM/player/empty-room fixtures, and source review for the dashboard and journal. Live OAuth, persistence, and multiplayer were outside the review.

## Phase 1 — Establish the visual system and accessible workspace

Prototype the palette, a compact player sheet, and a GM scene publish together before committing to shared layouts.

### R01 · Colour and visual system

- [ ] Prototype a restrained charcoal workspace and a warm matte sheet, including the sheet header and controls. Use campaign artwork, portraits, and dice for richer colour.
- [ ] Define shared roles for surfaces, text, primary action, focus, selection, and semantic states. Reserve brass for the primary action; pair state colour with labels, icons, or both.
- [ ] Standardize type, spacing, control states, and the restrained use of borders. Test computed contrast and focus on dark and warm surfaces, map overlays, and dense sheets.

**Done when:** A dense sheet and a live encounter prototype share a clear hierarchy. Primary actions, focus, and status are distinguishable without relying on colour alone.

### R02 · Map-first room shell

- [ ] Consolidate room identity, live status, presence, and current scene. Keep live-channel health and snapshot freshness distinguishable, with technical details available on demand.
- [ ] Use predictable panels that can collapse or dock. Keep character, encounter, journal, and exit reachable without covering the active map.
- [ ] Replace the fixed-width room with a layout that reflows. Design narrow-screen navigation explicitly.

**Done when:** GM and player can reach the core destinations at 1280×720 and at 200% browser zoom without page-level horizontal scrolling.

### R03 · Accessible map and token controls

- [ ] Give keyboard users a path to select, move, confirm, and undo an existing token movement using the same permissions and validation as pointer play.
- [ ] Surface Find, Fit, the active tool, and **Undo [last action]** where they are used. Group grid, ruler, pings, camera requests, and templates by task.
- [ ] Give common token actions visible labels. Keep Follow/Decline explicit and retain fog-safe targets.

**Done when:** A keyboard-only player can find, select, move, and undo the movement of their token, with clear destination and result feedback.

## Phase 2 — Make joining and preparation clear

### R04 · Invitation to first roll

- [ ] Carry invitation context through Google sign-in and back to the party. Explain what to do if a link is invalid, expired, or revoked.
- [ ] Give new GMs and players a direct, role-specific next action from the empty table. Connect the existing first-session guidance and optional private practice to that flow.
- [ ] Clarify built-in D&D support and custom sheet flexibility. Present the current default as text where there is only one choice.

**Done when:** A new player can join, reach a character, and make a first roll without a walkthrough. A new GM can create a game, add a map, and invite a player from the first-session flow.

### R05 · GM preparation, preview, and publish

- [ ] Bring scene upload, grid/fog, spawn, creature placement, and reusable groups into a coherent prep flow. Explain linked tokens versus independent creatures at the point of choice.
- [ ] Keep draft, live, and player-preview states visibly distinct. Provide a persistent **Exit preview** action.
- [ ] Review destination, player-visible changes, and optional party movement before publishing. Confirm bulk reveal on a live scene.

**Done when:** A GM can stage a scene privately, check the player view, and know what players will see and whether PCs will move before publishing.

## Phase 3 — Make live play faster

### R06 · Play-first character and monster sheets

- [ ] Open a compact, dockable play view. Put character identity, HP, AC where applicable, conditions, roll audience, and common actions first.
- [ ] Group attack, damage, and critical with the action they belong to. Keep spells and resources easy to reach, with long rules on demand.
- [ ] Reduce nested panels and repeated chrome. Keep the same hierarchy across custom sheets, SRD characters, and monsters; omit stats and actions that do not apply.

**Done when:** At 1280×720 a player can open a sheet, see HP and roll audience, and roll a common attack without scrolling or losing sight of the board.

### R07 · Character editing, progression, and reference

- [ ] Give **Edit character** a dedicated workspace for configuration, creation, and level-up. Keep the catalogue and full rules one click away from the relevant choice or action.
- [ ] Show **Save changes** when there is a configuration draft. Distinguish draft saves from immediate HP and resource updates, and protect drafts on close, sheet switch, and room navigation.
- [ ] Surface outstanding builder choices alongside the action that is blocked. Link each message to the field that resolves it.

**Done when:** Users can tell which changes are immediate, resolve a blocked builder step without searching the form, and leave or switch sheets without silently losing a draft.

### R08 · Fast rolls with explicit audience

- [ ] Put dice, audience, and Roll together. Use consistent audience labels across sheets, quick actions, the tray, and pop-outs. Explain where private initiative totals can still appear.
- [ ] Keep advanced expressions available without putting them in the path of a basic roll. Protect an entered expression from silent replacement and move personal presentation controls to preferences.
- [ ] Offer **Retry same roll** for unconfirmed submissions, preserving the exact attempt. Keep authoritative history and reduced-motion fallback.

**Done when:** A player can make a basic roll without scrolling, knows who will see it before committing, and can retry the original attempt without creating a duplicate.

### R09 · Encounter setup and turn flow

- [ ] Name initiative paths by outcome: **Wait for player rolls** or **Roll missing initiative now**. Show selected and ready counts and support group selection with explicit hidden-token handling.
- [ ] Connect **Your turn** to the active token, its common actions, and **End turn**. Keep GM-only controls and conditions, concentration, and outcome bookkeeping close at hand but secondary.

**Done when:** A GM can start and run a mixed encounter from one workflow. A player can act and end their turn from the turn cue, with hidden combatants still hidden.

## Phase 4 — Make campaigns easy to return to

### R10 · Campaign home, journal, and settings

- [ ] Make recently visited games easy to resume. Give campaign cards useful role and campaign context.
- [ ] Make the journal scannable by title, type, date, and audience. Open full entries and handouts on demand without losing search or page position. Show sharing audience before confirmation.
- [ ] Separate personal preferences, help, and GM administration. Confirm bulk invitation revocation and show local copy and save feedback.

**Done when:** Returning users can resume a campaign or find a shared handout quickly, and a GM can tell who will see an entry before sharing it.

### R11 · Recovery and release validation

- [ ] Standardize loading, stale, offline, denied, conflict, and unconfirmed states. Add local retries for failed map images and transient room loads while preserving nondisclosure for inaccessible rooms.
- [ ] Validate join-to-first-roll, prep-to-publish, and take-a-turn in real GM/player sessions, including reconnect, revoked permissions, and exact retries.
- [ ] Verify keyboard navigation, zoom, supported viewport sizes, reduced motion, and compatibility with existing campaigns and legacy sheets.

**Done when:** The three core journeys pass in a real multiplayer session and across the agreed accessibility and viewport targets. Changes preserve private data boundaries.

## Unresolved questions

- **Phones:** Companion view for sheets, rolls, and journal (recommended first), or full touch tabletop?
- **GM navigation:** One scene workspace with a clear mode switch (prototype first), or separate Prepare and Run workspaces?
- **Colour direction:** Validate the proposed charcoal-and-warm-paper palette against the paired player and GM prototypes before fixing tokens.
