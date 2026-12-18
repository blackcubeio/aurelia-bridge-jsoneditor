# @blackcube/aurelia-bridge-jsoneditor

Aurelia 2 bridge for [JSONEditor](https://github.com/josdejong/jsoneditor): the `blak-jsoneditor` attribute that turns
the JSON field rendered by `blackcube/bleet` (`Bleet::jsonEditor()`) into a JSONEditor whose JSON the form posts.

The bridge holds behavior only: the markup comes from PHP, the styles from the JSONEditor stylesheet imported by the
application.

Documentation: [docs/](docs/index.md) for developers, [llm-doc/](llm-doc/index.md) for LLMs — both shipped in the
package.

## Installation

```bash
npm install @blackcube/aurelia-bridge-jsoneditor jsoneditor
```

Peer dependencies: `aurelia` `^2.0.0-rc.2`, `jsoneditor` `^10.4.3`. ESM only.

## Configuration

```typescript
import Aurelia from 'aurelia';
import { JsonEditorConfiguration } from '@blackcube/aurelia-bridge-jsoneditor';

const au = new Aurelia();
au.register(JsonEditorConfiguration);
au.enhance({ host: document.body, component: {} });
```

The application imports `jsoneditor/dist/jsoneditor.css` in its own CSS. See
[docs/installation.md](docs/installation.md).

## `blak-jsoneditor`

```html
<div blak-jsoneditor.bind='{"language":"fr"}'>
    <input type="hidden" name="ElasticSchemaForm[schema]" value="{&quot;type&quot;:&quot;object&quot;}" data-jsoneditor="value">
    <div data-jsoneditor="editor"></div>
</div>
```

`[data-jsoneditor=editor]` becomes the editor, with the JSON of `[data-jsoneditor=value]`, fully expanded; each change
writes the JSON back to that field, which dispatches a bubbling `change`; a disabled field makes it read only. Options
bound by PHP are merged over the defaults (tree and text modes, the templates of the Blackcube JSON Schemas). See
[docs/blak-jsoneditor.md](docs/blak-jsoneditor.md).

## Related packages

| Package | |
|---|---|
| [`blackcube/bleet`](https://packagist.org/packages/blackcube/bleet) ([GitHub](https://github.com/blackcubeio/bleet)) | PHP: renders the JSON field (`Bleet::jsonEditor()`), the markup of `blak-jsoneditor` |
| [`@blackcube/aurelia-kit`](https://www.npmjs.com/package/@blackcube/aurelia-kit) | the kit of the application: `BlakConfiguration`, the `blak-*` attributes, the channels, the toaster |

## Tests

`npm test`: Vitest in Chromium (Playwright), the markup of the contract with the real JSONEditor and the real
keyboard.

## License

BSD-3-Clause, see [LICENSE.md](LICENSE.md).
