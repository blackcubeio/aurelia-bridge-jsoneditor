import { IContainer, IRegistry } from 'aurelia';
import { BlakJsoneditorCustomAttribute } from './attributes/jsoneditor';

export {
    BlakJsoneditorCustomAttribute
};

export const JsonEditorConfiguration = {
    register(container: IContainer) {
        return container.register(BlakJsoneditorCustomAttribute as unknown as IRegistry);
    }
};
