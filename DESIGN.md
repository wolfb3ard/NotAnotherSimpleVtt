---
name: Not Another Simple Vtt
description: A quiet charcoal tabletop with a continuous matte paper character sheet.
colors:
  bg: '#15191b'
  panel: '#1d2326'
  card: '#252d30'
  line: '#384347'
  control: '#273034'
  control-hover: '#333f44'
  control-line: '#768488'
  input: '#191f22'
  text: '#eef0eb'
  muted: '#b5c0bb'
  label: '#c9d0cb'
  gold: '#ddc19a'
  action: '#e1be8c'
  action-ink: '#272017'
  action-hover: '#f0cea0'
  focus: '#a9d9f5'
  selection: '#28413c'
  selection-line: '#85b6a7'
  selection-ink: '#d0f0e4'
  success: '#a6d6ba'
  warning: '#f1ce95'
  warning-surface: '#3a3024'
  warning-line: '#98754a'
  error: '#ffdcd5'
  error-surface: '#47302f'
  error-line: '#b77a72'
  green: '#8fb3a2'
  sheet-panel: '#f6f0e4'
  sheet-card: '#ebe2d2'
  sheet-line: '#c9bca6'
  sheet-control: '#eee6d8'
  sheet-control-hover: '#e7dbc8'
  sheet-control-line: '#827663'
  sheet-input: '#fffaf1'
  sheet-text: '#2a261f'
  sheet-muted: '#635848'
  sheet-label: '#514737'
  sheet-gold: '#745025'
  sheet-action: '#bc9057'
  sheet-action-hover: '#cea366'
  sheet-focus: '#17577c'
  sheet-selection: '#d5e7de'
  sheet-selection-line: '#51786a'
  sheet-selection-ink: '#233f36'
  sheet-warning: '#584122'
  sheet-warning-surface: '#f2e4c9'
  sheet-warning-line: '#8b6e47'
  sheet-error: '#6d302c'
  sheet-error-surface: '#f4dfd9'
  sheet-error-line: '#9a5d56'
typography:
  display:
    fontFamily: 'Manrope, sans-serif'
    fontSize: '46px'
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: '-1.8px'
  headline:
    fontFamily: 'Manrope, sans-serif'
    fontSize: '23px'
    fontWeight: 700
    letterSpacing: '-0.6px'
  title:
    fontFamily: 'Manrope, sans-serif'
    fontSize: '16px'
    fontWeight: 700
  room-title:
    fontFamily: 'Manrope, sans-serif'
    fontSize: '1.25rem'
    fontWeight: 700
    letterSpacing: '-0.02em'
  body:
    fontFamily: 'DM Sans, sans-serif'
    fontSize: '14px'
    fontWeight: 400
  label:
    fontFamily: 'DM Sans, sans-serif'
    fontSize: '13px'
    fontWeight: 500
  eyebrow:
    fontFamily: 'DM Sans, sans-serif'
    fontSize: '10px'
    fontWeight: 700
    letterSpacing: '2px'
rounded:
  sheet-field: '4px'
  field: '6px'
  button: '7px'
  inset: '8px'
  card: '10px'
  window: '12px'
spacing:
  wrap-gap: '8px'
  row-gap: '10px'
  grid-gap: '12px'
  stack-gap: '16px'
components:
  button:
    backgroundColor: '{colors.control}'
    textColor: '{colors.text}'
    typography: '{typography.body}'
    rounded: '{rounded.button}'
    padding: '10px 13px'
  button-primary:
    backgroundColor: '{colors.action}'
    textColor: '{colors.action-ink}'
    rounded: '{rounded.button}'
    padding: '10px 13px'
  button-primary-hover:
    backgroundColor: '{colors.action-hover}'
  button-ghost:
    backgroundColor: 'transparent'
    textColor: '{colors.text}'
    rounded: '{rounded.button}'
    padding: '10px 13px'
  field:
    backgroundColor: '{colors.input}'
    textColor: '{colors.text}'
    rounded: '{rounded.field}'
    padding: '11px 12px'
  sheet-tab-selected:
    backgroundColor: '{colors.sheet-selection}'
    textColor: '{colors.sheet-selection-ink}'
    rounded: '{rounded.button}'
    padding: '10px 13px'
  initiative-score:
    backgroundColor: '{colors.card}'
    rounded: '{rounded.field}'
    padding: '4px 8px'
  scene-card:
    rounded: '{rounded.inset}'
    padding: '14px'
  sheet-window:
    backgroundColor: '{colors.sheet-panel}'
    textColor: '{colors.sheet-text}'
    rounded: '{rounded.window}'
---

# Design System: Not Another Simple Vtt

## Overview

**Creative North Star: "Charcoal tabletop, matte paper sheet"**

The board carries the world. The charcoal workspace keeps controls legible around it, while the character window reads as one warm surface from the name through the save controls.

**Key Characteristics:**

- Charcoal workspace with tonal separation and fine dividers.
- One continuous warm sheet with inset fields and sections.
- Brass actions, teal selection, and a separate blue keyboard outline.

## Colors

- **Primary:** Brass `action`, dark `action-ink`, and lighter `action-hover` mark the primary action, such as **End turn** or **Show to players**. `gold` is the quieter accent for eyebrows and roll results.
- **Secondary:** Teal `selection`, `selection-line`, and `selection-ink` mark turn, tool, and tab states. Room sidebar tabs have a local muted green fill and stroke; the current tab is underlined. `focus` is blue in both scopes.
- **Neutral:** `bg` is the workspace, `panel` the surrounding chrome, `card` the raised tone, and `line` the divider. `control-line` is the stronger stroke for controls and fields. `text`, `muted`, and `label` distinguish content, supporting text, and labels. Warm sheet equivalents keep the same roles.
- **Status:** `success` colors the connected status. Warning and error each have an ink, surface, and stroke; the paper scope supplies its own triplets.

**CSS mapping:** In `src/app/globals.css`, each unprefixed color key maps directly to `:root`'s `--<key>`. Each `sheet-<key>` maps to `--<key>` on `.sheet-window:not(.roll-window)`; other properties, including `--action-ink`, inherit. The workspace and roll window use the dark scheme; the character window sets `color-scheme: light`. Components consume the shared properties so their colors follow the surface.

**The State Color Rule.** Use brass for the primary action, teal for selection and turn state, and blue for keyboard focus. Pair meaningful state with text such as “Your turn,” “Current turn,” “Live,” or “Private preparation.”

## Typography

Manrope sets headings; DM Sans (`--font`) sets body, controls, and labels. Both fall back to sans-serif. Use the heading scale for structure and numeric emphasis for the values players scan during a turn.

| Role     | Implemented hierarchy                                                                                        |
| -------- | ------------------------------------------------------------------------------------------------------------ |
| Display  | 46px Manrope page heading.                                                                                   |
| Headline | 23px room panel heading; 22px window title and 26px character name.                                          |
| Title    | 16px section heading; 15px within the D&D sheet.                                                             |
| Body     | 14px DM Sans; paragraphs use 1.7 line height.                                                                |
| Label    | 13px/500 field labels, 12px supporting text, and 10px/700 gold eyebrows with 2px tracking.                   |
| Numbers  | Initiative chips use bold tabular numerals; HP uses 26px/700 tabular numerals and combat stats use 24px/600. |

## Layout

On wide screens the map and room panel sit side by side, and **Map only** collapses the panel without resetting the view. At `52rem` and below, the room panels and the map take turns filling the workspace. Campaign navigation, connection and presence, and character access stay in the wrapping header and toolbar.

## Elevation & Depth

Workspace panels and encounter rows use tonal fills and borders. Floating overlays use shadows: help/popovers `0 5px 30px #0005`, token quick actions `0 16px 50px #0008`, and the sheet `0 16px 64px #000b`. Inside the sheet, rules and pale insets divide content on the shared paper surface.

## Shapes

Small corners distinguish fields (6px, 4px inside the D&D sheet), buttons (7px), and inset sections and tracker rows (8px). Cards use 10px; the clipped floating sheet uses 12px.

## Components

- **Buttons and fields:** Neutral controls use a visible 1px stroke. Ghost buttons start transparent. Primary buttons use bold ink and a lighter hover fill. Keyboard focus uses a 2px outline with a 3px offset on standard controls.
- **Encounter:** Teal ties the player's turn strip to the current tracker row. An underlined actor name, “Current turn” label, and initiative chip keep the row readable; the brass **End turn** sits below it.
- **Scene cards:** Bordered cards retain explicit “Live” and “Viewing” labels. **Return to live scene** uses the neutral button; **Show to players** uses the primary fill.
- **Character window:** The title, scrolling body, tabs, and sticky save bar share the paper panel color. The combat summary uses the lighter input tone; selected tabs use the sheet teal and a stronger weight. Roll rows are outlined and start transparent.

## Do's and Don'ts

- **Do** reuse semantic custom properties so controls pick up the workspace or sheet palette.
- **Do** keep the paper visible through the title, body, and save bar.
- **Don't** rely on color alone to tell players whose turn it is or GMs which scene is live.
