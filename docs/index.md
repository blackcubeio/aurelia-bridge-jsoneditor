# Documentation — @blackcube/aurelia-bridge-jsoneditor

The JSONEditor bridge of an Aurelia 2 application: the `blak-jsoneditor` attribute, which turns the JSON field
rendered by PHP (`blackcube/bleet`, `Bleet::jsonEditor()`) into a [JSONEditor](https://github.com/josdejong/jsoneditor)
whose JSON the form posts. The bridge holds the behavior only.

## What this package gives you

```
  the page rendered by PHP          Bleet::jsonEditor($model, 'schema')->language('fr')
     <div blak-jsoneditor.bind='{"language":"fr"}'>
         <input type="hidden" name="ElasticSchemaForm[schema]" value="{…}" data-jsoneditor="value">   ← posted by the form
         <div data-jsoneditor="editor"></div>                                                         ← becomes the editor
            │
            │  au.enhance() with JsonEditorConfiguration
            ▼
     new JSONEditor(editor, defaults + options)       the JSON of the field, fully expanded
            │
            │  each change
            ▼
     the text of the editor → the hidden input, a change event that bubbles
```

Three parts, each owned by one side:

- **The markup** — rendered by PHP: the host carries the attribute (and the options, bound), the targets are marked
  `data-jsoneditor`.
- **The editor** — JSONEditor, in `tree` and `text` modes, with one template per property format of the Blackcube
  JSON Schemas; its text written back to the field at each change. A disabled field makes it read only.
- **The styles** — the JSONEditor stylesheet, imported by the application.

## Contents

| File | Topic |
|---|---|
| [installation.md](installation.md) | Install, register `JsonEditorConfiguration`, the stylesheet |
| [blak-jsoneditor.md](blak-jsoneditor.md) | The attribute: the markup, its targets, the options, the languages, the behavior |

## When to use what

| You want to… | Use |
|---|---|
| Edit the JSON of a field rendered by PHP | `Bleet::jsonEditor($model, 'schema')`: `blak-jsoneditor` on the host |
| Another language | `->language('fr')`: `{"language":"fr"}` bound, the other defaults kept |
| Show the JSON without letting it change | a disabled field: the editor is read only |
| React to a change of the JSON | a `change` listener on the form or the field: the hidden input dispatches it |
| Style the editor | `jsoneditor/dist/jsoneditor.css` in the CSS of the application, the wrapper targeted by a class of the markup |

## Conventions

- **Behavior only.** The markup is PHP's, the styles are the application's (the JSONEditor stylesheet); the bridge
  reads its targets and writes the field.
- **The field is the truth.** Its value — JSON — fills the editor on attach, the editor writes its text back at each
  change: the form posts the field, nothing else.
- **Options merge.** The options bound by PHP are laid over the defaults: what they do not give stays.
- **The targets are in the markup.** `[data-jsoneditor=value]` and `[data-jsoneditor=editor]` are found inside the
  host when it attaches; without both, nothing happens.
