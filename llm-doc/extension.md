# aurelia-bridge-jsoneditor — Extension

## Extension points

| Where | Member | Use |
|---|---|---|
| options | `blak-jsoneditor.bind='{…}'` | any `JSONEditorOptions`, laid over the defaults (`src/attributes/jsoneditor.ts:268`): language, modes, templates, schema… |
| the change | a `change` listener on the field or the form | the field dispatches it at each change (`:284`) |
| read only | `disabled` on the hidden input | every node read only (`:270-271`) |
| styles | the CSS of the application, on a class of the wrapper | the stylesheet of JSONEditor restyled |

## Not extensible

| Element | Reason |
|---|---|
| the target names | `data-jsoneditor="value"`, `data-jsoneditor="editor"`, fixed (`:265-266`) |
| the depth of the merge | shallow: a bound `templates` replaces the thirteen templates, it does not add to them (`:268`) |
| `onEditable`, `onChangeText` | a disabled field: the bridge sets `onEditable` over the bound one; otherwise it sets `onChangeText` over the bound one (`:270-274`) |
| the locales | those JSONEditor declares (`:223`); another one falls back to English |
| the first state | always fully expanded (`:277`) |
