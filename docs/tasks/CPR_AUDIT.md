# CPR audit

**Date:** 2026-12-08  
**Mode:** Audit only. No component code was changed.  
**Page:** `src/dev/components/cpr-components/CprComponentsPage.vue`  
**Scope:** files in `src/dev/components/cpr-components/` plus `CprChatMessage.vue` and `CprChatComposer.vue` (shown on that page). `FlexChat.vue` was only checked as the shared chat shell; it is not part of the CPR rewrite.  
**Standards:** `vue-app-architecture-naming-guidelines.md`, `Expanded Vue App Naming Convention.txt`, `CSS_TAILWIND_LINDEN_AUDIT.md`.

**Status:** Icons, visible copy, Vietnamese copy, Linden `data-*` on CPR roots and actions, and the kebab-case folder are in. Color classes stay on the original hex. Still open: moving the gallery out of `dev`; `FlexChat`.

**Copy pass (2026-12-08):** Popup, form, toast, table, and page-demo sentences go through `t()`. English on screen is unchanged. `vi.json` now has Vietnamese for those sentences. Names, emails, prices, and the product words Kinks and Clips stay as they are. Prop defaults that used to be the English sentence are empty, and the template falls back to `t()`.

**Still open:** Hex that sits inside a drop-shadow, a gradient, an inline style, or `cprCustomRequestOrdersTable.config.js`. Moving this gallery from `src/dev` into `src/components`. `FlexChat`. The findings below are the original audit. They are not a live checklist.

**UI after the fix:** The screen should look the same. Copy moves into locale files with the current English text, and each icon key in `assetMap` points at the same file that is used today. Colors, spacing, and layout stay as they are. The Linden token and `data-*` items below are listed so they are not forgotten. They are not part of the first pass, because swapping hex for a theme token can shift a color if the token is not the exact same value.

---

## What was audited

1. **Visible text.** Every label, button, placeholder, toast, popup sentence, and demo string must come from i18n (`t()` / `useI18n`). No English left in templates or in prop `default` values.
2. **Icons and images.** No component may point at `/dev/cdn/...` itself. Paths live in `src/config/assetMap.json` and are read with `useAssetUrl` / `getAssetUrl`.
3. **File and folder names.** PascalCase components, camelCase JS modules, kebab-case folders, names that say what the file does. From `Expanded Vue App Naming Convention.txt`.
4. **Where the code sits.** Reusable UI belongs under `src/components/`, route screens under `src/templates/`, static maps under `src/config/`. From `vue-app-architecture-naming-guidelines.md` sections 2.6, 2.7, 35.9, and 36.6. A folder move must not change behavior or the look.
5. **Linden CSS / Tailwind.** Tailwind first, no hardcoded hex, no one-off `<style>` blocks, Linden `data-component` / `data-action` / `data-state`, real buttons, and `focus-visible` wherever `outline-none` is used. From `CSS_TAILWIND_LINDEN_AUDIT.md`. This is recorded only. It is not the first implementation, so the current pixels stay.

---

## 1. Visible text — Fail

**0 of 52 files** call `useI18n` or `$t()`.

About **33 files** ship English in prop defaults (order of 100 strings). Examples:

| File | Example still in the file |
|---|---|
| `BlockPopup.vue` | `Block @mangoes?` |
| `BlockUserPopup.vue` | `Blocked user` |
| `CprMarkOrderResolvedPopup.vue` | `Mark order #123456 as resolved` |
| `CprOrderSummary.vue` | `Order Summary` |
| `CprOrderTracking.vue` | `Tracking information` |
| `CprCustomRequestFormPreview.vue` | `Custom Request`, `Princess Carrot Pop` |
| `CprComponentsPage.vue` | Toast, table, and chat demo sentences written in the template |

`CprComponentsPage.vue` is the largest pile: status labels, toast titles, chat replies, and button labels are written in the template instead of locale keys.

Demo names such as `@Mangoes` and `#123456` are still copy. They go in the locale file too, or they are passed in as data while the surrounding sentence is translated. Either way, the English the user sees now is what the locale file must return, so the page reads the same.

---

## 2. Icons and images — Fail

**29 files** contain a literal `/dev/cdn/` path (**58** hits).

Two more files hide the same thing behind a prefix:

| File | `` `${cdn}/...` `` uses |
|---|---:|
| `cprCustomRequestOrdersTable.config.js` | 57 |
| `CprComponentsPage.vue` | 56 |

`assetMap.json` has **no** `custom-request` / CPR icon keys. Chat and order icons (smile, send, alert-square, slash, handshake, avatars, and the rest) are not registered.

`useAssetUrl` is **not used** anywhere in this set.

First implementation: add one `assetMap` key per file, value = the current `/dev/cdn/...` path, then read it through `useAssetUrl`. The browser still requests the same URL, so the icon does not change.

`CprChatMessage.vue` also points at `/dev/cdn/remote/GQFhzHdh-logo-bg.webp`. That becomes a key as well. `FlexChat.vue` is out of this pass.

---

## 3. Names — Partial

Component file names are PascalCase and mostly say what they are (`CprOrderStatusTabs.vue`, `CprMarkOrderResolvedPopup.vue`, `DeclineOrderPopup.vue`). JS modules are camelCase (`cprCustomRequestOrdersTable.config.js`, `cprFlowTheme.js`). That matches the naming note.

What does not:

| Item | Problem |
|---|---|
| Folder `CprComponents/` | Folders should be kebab-case (`cpr-components` or `custom-request`). |
| `fake.html` | Not a component. Not part of the page. |
| `CprButtonsShowcase.vue` / `CprButtonShowcaseGroup.vue` | Dev gallery, not product UI. Fine to keep out of a production move. |

Renaming the folder is a separate move. It does not change the UI, but it is not required to clear items 1 and 2.

---

## 4. Place in the repo — Partial

The guidelines put reusable popups, tables, and chat bubbles in `src/components/`, and a route screen in `src/templates/`. This set lives under `src/dev/components/` because the page is a component gallery.

| Keep in `dev` for now | Why |
|---|---|
| `CprComponentsPage.vue` | Showcase page, not a product route |
| `CprButtonsShowcase.vue` | Gallery only |

| Would move later, without a visual change | Why |
|---|---|
| Popups, order table, summary, tracking, chat bubbles, composer | Reusable UI (`components/custom-request/` or `components/chat/`) |
| `cprCustomRequestOrdersTable.config.js` | Static config, next to the table or under `config/` |

Do not move files in the first pass. The guidelines say a move must only relocate files and fix imports, and must not change the UI. Do items 1 and 2 in place first.

---

## 5. Linden CSS / Tailwind — Fail, not in the first pass

Checked against `CSS_TAILWIND_LINDEN_AUDIT.md`. Same gaps as the rest of the app.

| Check | Result |
|---|---|
| Hardcoded hex | **48 / 52 files**, about **615** hex colors (`#07F468`, `#FF4405`, `#667085`, and others) |
| `<style>` blocks | **5** files: `CprCustomRequestOrdersTable.vue`, `CprOrderStatusTabs.vue`, `CprCustomRequestFormPreview.vue`, `BlockUserPopup.vue`, `FlexChat.vue` |
| `data-component` | **0** files |
| `outline-none` | **9** files, focus ring not consistently replaced |
| Layout | Flex is already the usual layout. The orders table grid is a real 2D track and can stay |

Leave this until copy and icons are done. Replacing a hex with a theme token is the one change that can make a color look different. `data-component` and `data-action` do not change pixels.

---

## First implementation (when you say start)

1. Add `customRequest.*` strings to the English and Vietnamese locale files. Text matches what is on screen now.
2. Replace hardcoded copy with `t()`.
3. Register every CPR image in `assetMap.json` with the current `/dev/cdn/...` path.
4. Load those keys with `useAssetUrl`. Delete raw `/dev/cdn` strings from the CPR files, including the `cdn` prefixes on the page and in the orders-table config.

Not in that pass: folder moves, hex-to-token, `data-*`, or any spacing/color tweak.

---

## Approval

**Not approved** on copy and icons. **UI can stay the same** once those two are wired to the current English and the current files.
