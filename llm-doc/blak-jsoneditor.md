# aurelia-bridge-jsoneditor — `blak-jsoneditor`

Files: `src/attributes/jsoneditor.ts`, `src/index.ts`.

## Markup

```html
<div blak-jsoneditor.bind='{"language":"fr"}'>                     <!-- Bleet::jsonEditor($model, 'schema')->language('fr') -->
    <input type="hidden" name="ElasticSchemaForm[schema]" value="{&quot;type&quot;:&quot;object&quot;}" data-jsoneditor="value">
    <div data-jsoneditor="editor"></div>
</div>
```

| Element | Role | Ref |
|---|---|---|
| host | carries `blak-jsoneditor`; the targets are searched inside it | `src/attributes/jsoneditor.ts:265-266` |
| `[data-jsoneditor=value]` | the JSON: read on attach, written at each change; `disabled` → read only | `:265`, `:270`, `:276`, `:283-284` |
| `[data-jsoneditor=editor]` | becomes the editor | `:266`, `:275` |

## Bindables

| Bindable | Type, default | Meaning | Ref |
|---|---|---|---|
| `options` | `JSONEditorOptions`, `{}` | laid over the defaults; default property | `:249`, `:255`, `:268` |

## Defaults

| Option | Value | Ref |
|---|---|---|
| `mode`, `modes` | `tree`; `tree`, `text` | `:9-10` |
| `search`, `navigationBar` | `false` | `:11-12` |
| `statusBar`, `mainMenuBar` | `true` | `:13-14` |
| `enableSort`, `enableTransform` | `false` | `:15-16` |
| `language` | `en` | `:17` |
| `templates` | text, wysiwyg, route, checkbox, image, file, email, textarea, radios, dropdown, regexp, images, files — the property formats of the Blackcube JSON Schemas | `:18-216` |

## Behavior

| When | Does | Ref |
|---|---|---|
| `attached` | reads the targets; both present: options merged, locale matched, read only or `onChangeText`, `new JSONEditor(editor, options)`, `setText(value)`, `expandAll()` | `:263-279` |
| locale | exact (case ignored, `_` → `-`), else same language, else `en` | `:225-239` |
| change | input value = the text of the editor; `change` dispatched, bubbling | `:281-287` |
| `detaching` | `destroy()` of the editor | `:289-292` |
