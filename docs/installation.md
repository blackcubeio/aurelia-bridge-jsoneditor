# Installation

## npm

```bash
npm install @blackcube/aurelia-bridge-jsoneditor jsoneditor
```

Peer dependencies: `aurelia` `^2.0.0-rc.2`, `jsoneditor` `^10.4.3`.

The package is ESM only (`dist/index.es.js`).

## Register the configuration

Once, at the start of the application. `JsonEditorConfiguration` registers the `blak-jsoneditor` attribute.

```typescript
import Aurelia from 'aurelia';
import { JsonEditorConfiguration } from '@blackcube/aurelia-bridge-jsoneditor';

const au = new Aurelia();
au.register(JsonEditorConfiguration);
au.enhance({ host: document.body, component: {} });
```

An application of `@blackcube/aurelia-kit` registers it beside `BlakConfiguration`:
`au.register(BlakConfiguration, JsonEditorConfiguration)`.

## Styles

The bridge has no CSS. The application imports the stylesheet of JSONEditor in its own CSS:

```css
@import "jsoneditor/dist/jsoneditor.css";
```

Aurelia removes the `blak-jsoneditor` attribute once compiled: the styles of the application target a class of the
wrapper (added with `addClass()`: `blackcube/dboard` adds `dboard-schema-editor`), never the attribute.
