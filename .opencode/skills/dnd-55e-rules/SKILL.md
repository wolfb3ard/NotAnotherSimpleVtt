---
name: dnd-55e-rules
description: Look up, implement, or review D&D 5.5e (2024 rules, SRD 5.2.1) mechanics in Not Another Simple VTT. Use for rules questions, character sheets and advancement, rolls, combat, conditions, rests, spells, equipment, monsters, and SRD data or citations.
---

# D&D 5.5e rules for Not Another Simple VTT

## Look up the rule

1. Use `SRD_CC_v5.2.1.pdf` if available in the checkout. `src/lib/srd-data/pages.json` is the checked-in text extraction of all 364 pages of that PDF and works in fresh checkouts. Paths here are relative to the repository root. The source filename, SHA-256, and CC BY 4.0 attribution are in `src/lib/srd-data/manifest.json`.
2. Narrow the lookup to the relevant pages. `src/lib/srd-data/catalog.json` indexes named entries and `src/lib/srd-data/monsters.json` indexes stat blocks; both use inclusive `page` and `endPage` fields. Confirm details in the source pages, especially tables and entries that span pages. Read only the pages you need. For example, from the repository root, print the character creation multiclassing pages with:

   ```sh
   node -e "for (const {page, text} of require('./src/lib/srd-data/pages.json').slice(23, 26)) console.log('PDF p. ' + page + '\n' + text)"
   ```

3. Follow referenced glossary terms and check the exact feature, spell, item, or stat block for exceptions. An explicit exception supersedes the general rule (PDF p. 5). If the extraction makes a table or rule ambiguous, consult the PDF layout before relying on it.
4. Cite the heading or entry and PDF page(s), e.g. `SRD 5.2.1, “Critical Hits,” p. 16`. Distinguish the published rule from app behavior, GM adjudication, and house rules. If a rule or option is absent from SRD 5.2.1, say so; don't silently substitute 2014/5.1 rules or assume the SRD covers every 2024 option. Preserve the manifest's attribution when redistributing SRD material.

## Page index

| Topic                                                                                           | SRD 5.2.1 PDF pages |
| ----------------------------------------------------------------------------------------------- | ------------------- |
| Core rules: abilities, D20 Tests, proficiency, actions, exploration, combat, damage and healing | 5–18                |
| Character creation, advancement, and multiclassing                                              | 19–27               |
| Classes, subclasses, and class spell lists                                                      | 28–82               |
| Backgrounds, species, and feats                                                                 | 83–88               |
| Equipment, weapon mastery, armor, tools, and mundane crafting                                   | 89–103              |
| Spellcasting and spell descriptions                                                             | 104–175             |
| Rules Glossary: defined actions, conditions, Concentration, rests, and other terms              | 176–191             |
| Gameplay Toolbox: travel, hazards, traps, and combat encounters                                 | 192–203             |
| Magic item rules and descriptions                                                               | 204–253             |
| Stat block rules, monsters, and animals                                                         | 254–364             |

## Apply it in the app

- Trace sheet and roll behavior through `src/lib/dnd.ts`, creation and progression through `src/lib/srd-engine.ts` and `src/lib/srd-rules.ts`, and specialized behavior through `src/lib/srd-casting.ts`, `src/lib/srd-equipment.ts`, `src/lib/srd-monsters.ts`, or `src/lib/srd-shapes.ts` as relevant.
- Before changing a calculation, check nearby tests and whether the rule is intentionally manual or configurable. See `src/lib/srd-data/manifest.json` for known coverage limits and `docs/sheet-compatibility.md` for legacy sheets. Preserve GM and homebrew controls unless the task calls for changing them.
