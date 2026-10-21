import { IContainer, IRegistry } from 'aurelia';
import { BleetJsoneditorCustomAttribute } from './attributes/jsoneditor';

export {
    BleetJsoneditorCustomAttribute
};

export const JsonEditorConfiguration = {
    register(container: IContainer) {
        return container.register(BleetJsoneditorCustomAttribute as unknown as IRegistry);
    }
};
