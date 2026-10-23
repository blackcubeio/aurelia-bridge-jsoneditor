# @blackcube/aurelia-bridge-jsoneditor

Aurelia 2 bridge for [JSONEditor](https://github.com/josdejong/jsoneditor): the `bleet-jsoneditor` attribute that turns
the JSON field rendered by `blackcube/bleet` (`Bleet::jsonEditor()`) into a JSONEditor.

The bridge holds behavior only: the markup comes from PHP, the styles from the JSONEditor CSS imported by the
application.

## Installation

```bash
npm install @blackcube/aurelia-bridge-jsoneditor jsoneditor
```

Peer dependencies: `aurelia` `^2.0.0-rc.2`, `jsoneditor` `^10.4.3`.

## Configuration

```typescript
import Aurelia from 'aurelia';
import { BleetConfiguration } from '@blackcube/aurelia-kit';
import { JsonEditorConfiguration } from '@blackcube/aurelia-bridge-jsoneditor';

const au = new Aurelia();
au.register(BleetConfiguration, JsonEditorConfiguration);
au.enhance({ host: document.body, component: {} });
```

The application imports the JSONEditor stylesheet (`jsoneditor/dist/jsoneditor.css`) in its own CSS. Aurelia removes
the `bleet-jsoneditor` attribute once compiled: the styles of the application target a class of the wrapper
(added with `addClass()`: `blackcube/dboard` adds `dboard-schema-editor`), never the attribute.

## `bleet-jsoneditor`

Markup rendered by PHP (`blackcube/bleet`, `Bleet::jsonEditor($model, 'schema')->language('fr')`):

```html
<div bleet-jsoneditor.bind='{"language":"fr"}'>
    <input type="hidden" id="elasticschemaform-schema" name="ElasticSchemaForm[schema]" value="{&quot;type&quot;:&quot;object&quot;}" data-jsoneditor="value">
    <div data-jsoneditor="editor"></div>
</div>
```

| Element | Role |
|---|---|
| `[data-jsoneditor=value]` | the hidden input holding the JSON: its `value` fills the editor on attach, and receives the editor JSON on each change, so the form posts it; `disabled` makes the editor read only |
| `[data-jsoneditor=editor]` | becomes the JSONEditor |
| attribute value (`.bind`) | JSONEditor options, merged over the defaults |

Defaults: `tree` and `text` modes, no search, no navigation bar, no sort, no transform, `en` language, and one
template per property format of the Blackcube JSON Schemas: text, wysiwyg, route, checkbox, image, file, email,
textarea, radios, dropdown, regexp, images, files.

Behavior:

- On attach, the editor is created on `[data-jsoneditor=editor]` with the value of `[data-jsoneditor=value]` as
  content, fully expanded; without both targets, nothing happens.
- On each change, the hidden input receives the editor text and dispatches a bubbling `change` event.
- A disabled hidden input makes every node read only; nothing is written back.
- Options bound by PHP are merged over the defaults: `{"language":"fr"}` only changes the language. `language` is
  any locale (`fr`, `fr-FR`, `en-US`), matched to the locales JSONEditor declares (exact first, then by language:
  `fr` and `fr-CA` give `fr-FR`, `en-US` gives `en`), English otherwise.
- The editor is destroyed when the attribute detaches.

## License

BSD-3-Clause, see [LICENSE.md](LICENSE.md).
