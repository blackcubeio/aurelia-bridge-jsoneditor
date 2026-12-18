# @blackcube/aurelia-bridge-jsoneditor — LLM index

**Role:** the JSONEditor bridge of an Aurelia 2 application: the `blak-jsoneditor` custom attribute makes a JSONEditor
on `[data-jsoneditor=editor]` with the JSON of the hidden input `[data-jsoneditor=value]`, fully expanded, and writes
the text of the editor back to that input at each change (a bubbling `change`), so the form posts it; a disabled input
makes it read only. The markup comes from PHP (`blackcube/bleet`, `Bleet::jsonEditor()`); the styles are the JSONEditor
stylesheet, imported by the application.

## Package card

| | |
|---|---|
| Package | `@blackcube/aurelia-bridge-jsoneditor` |
| Entry | the package root only; ES module only (`dist/index.es.js`); 2 runtime exports (`src/index.ts:4-12`) |
| Configuration | `JsonEditorConfiguration`, registers `BlakJsoneditorCustomAttribute` (`src/index.ts:8-12`) |
| Attribute | `blak-jsoneditor`, default property `options` (`src/attributes/jsoneditor.ts:249`) |
| Bindables | `options: JSONEditorOptions = {}`, merged over `defaultOptions` (`:255`, `:268`, `:8-217`) |
| Locales | en, es, zh-CN, pt-BR, tr, ja, fr-FR, de, ru, ko (`:223`), matched by `jsoneditorLocale()` (`:225-239`) |
| Requires | peers `aurelia` `^2.0.0-rc.2`, `jsoneditor` `^10.4.3` (`package.json:32-35`) |
| Server side | `blackcube/bleet` (`Bleet::jsonEditor()`) renders the markup and the options |
| License | BSD-3-Clause |

## Rules

- The targets are read at `attached` (`src/attributes/jsoneditor.ts:265-266`); without both, nothing (`:267`).
- Options: `{ ...defaultOptions, ...options }`, a shallow merge — a bound `templates` or `modes` replaces the default
  list (`:268`).
- `language`: exact locale (case ignored, `_` read as `-`), else the first locale of the same language, else `en`
  (`:225-239`, `:269`).
- Disabled input → `onEditable` returns false (every node read only), no `onChangeText` (`:270-274`).
- The value is set with `setText()` then `expandAll()` (`:276-277`): the value must be JSON — JSONEditor throws on a
  text it cannot parse, even after its repair (`jsoneditor/src/js/treemode.js:307-317`), in `attached`.
- At each change: input value = the text of the editor, then `change` with `bubbles: true` (`:281-287`).
- `detaching` destroys the editor (`:289-292`).
- Aurelia removes the `blak-jsoneditor` attribute once compiled (unless its template compiler runs in debug): style a
  class of the wrapper, never the attribute.

## Parts

| File | Content | Read when |
|---|---|---|
| `blak-jsoneditor.md` | The markup, the targets, the options, the locales, each behavior with its line. | before writing the markup or the options |
| `integration.md` | Installation, configuration, styles, build, tests. | before plugging the package in |
| `extension.md` | Overridable points, what does not extend. | before extending |
