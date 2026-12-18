# `blak-jsoneditor`

A field of JSON edited with JSONEditor, its JSON posted by the form.

## The markup rendered by PHP

`blackcube/bleet`: `Bleet::jsonEditor($model, 'schema')->language('fr')`.

```html
<div blak-jsoneditor.bind='{"language":"fr"}'>
    <input type="hidden" id="elasticschemaform-schema" name="ElasticSchemaForm[schema]" value="{&quot;type&quot;:&quot;object&quot;}" data-jsoneditor="value">
    <div data-jsoneditor="editor"></div>
</div>
```

| Element | Role |
|---|---|
| `[data-jsoneditor=value]` | the hidden input holding the JSON: its `value` fills the editor on attach, and receives the text of the editor at each change, so the form posts it; `disabled` makes the editor read only |
| `[data-jsoneditor=editor]` | becomes the JSONEditor |
| attribute value (`.bind`) | JSONEditor options, merged over the defaults |

## Options

The defaults: `tree` and `text` modes (`tree` first), no search, no navigation bar, a status bar and a main menu bar, no
sort, no transform, `en` language, and one template per property format of the Blackcube JSON Schemas — text,
wysiwyg, route, checkbox, image, file, email, textarea, radios, dropdown, regexp, images, files.

The options bound by PHP are laid over the defaults: `{"language":"fr"}` changes the language only, the modes and the
templates stay.

## Languages

`language` is any locale (`fr`, `fr-FR`, `en-US`), matched to the locales JSONEditor declares (en, es, zh-CN, pt-BR,
tr, ja, fr-FR, de, ru, ko): the exact locale first, then the same language (`fr` and `fr-CA` give `fr-FR`, `en-US`
gives `en`), English otherwise.

## Behavior

- On attach, the editor is made on `[data-jsoneditor=editor]` with the JSON of `[data-jsoneditor=value]` as content,
  fully expanded; without both targets, nothing happens.
- At each change, the hidden input receives the text of the editor and dispatches a `change` event that bubbles.
- A disabled hidden input makes every node read only; nothing is written back.
- The editor is destroyed when the attribute detaches.
