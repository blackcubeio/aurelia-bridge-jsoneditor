# aurelia-bridge-jsoneditor — Integration

## Split

- Package: the `blak-jsoneditor` attribute, its defaults and templates, the matching of the locales. No CSS.
- PHP (`blackcube/bleet`): renders the host, the hidden input and the editor element (`Bleet::jsonEditor()`), and the
  options (`->language('fr')`); `blackcube/dboard` adds the class of its wrapper (`addClass()`).
- Application: registers `JsonEditorConfiguration`; imports the stylesheet of JSONEditor.

## Installation

```bash
npm install @blackcube/aurelia-bridge-jsoneditor jsoneditor
```

Peers: `aurelia` `^2.0.0-rc.2`, `jsoneditor` `^10.4.3` (`package.json:32-35`).

## Configuration

```typescript
au.register(JsonEditorConfiguration);         // beside BlakConfiguration in an application of the kit
```

| Element | Note |
|---|---|
| `JsonEditorConfiguration.register()` | registers `BlakJsoneditorCustomAttribute` (`src/index.ts:8-12`) |
| styles | `jsoneditor/dist/jsoneditor.css` in the CSS of the application, the wrapper targeted by its class |

## Build

| Script (`package.json`) | Does |
|---|---|
| `npm run build` | `rimraf ./dist`, `vite build` (library mode, Aurelia plugin; `aurelia`, `@aurelia/*`, `jsoneditor`, `jsoneditor/*` external, `vite.config.mts`), `tsc --emitDeclarationOnly` → `dist/index.es.js`, `dist/types/` |
| `npm test` | Vitest in Chromium (Playwright) |

## Tests

- `test/jsoneditor.spec.ts`, run in a real Chromium (`vitest.config.mts`, `@vitest/browser-playwright`, `playwright`
  pinned to 1.64.0 — the Chromium revision installed): the markup of the contract enhanced with
  `JsonEditorConfiguration` (`test/bench.ts`), the real JSONEditor with its stylesheet, the real keyboard. No mock, no
  server.
- JSONEditor is optimized before the run (`optimizeDeps`), or Vite would discover it during it and reload the page
  under the tests.
- The locales are read on the label of the mode button (`Tree ▾`, `Arbre ▾`, `Baum ▾`).
- On 2026-12-18: 11 passed.
