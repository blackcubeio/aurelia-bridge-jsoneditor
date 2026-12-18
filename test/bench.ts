import Aurelia, { IPlatform, type IAppRoot } from 'aurelia';
import { JsonEditorConfiguration } from '../src/index';

/**
 * The bench of the bridge: a page of markup enhanced by Aurelia with `JsonEditorConfiguration`, as an application does,
 * and what the tests read on it.
 */

/** A page mounted: its host, its platform; `stop()` deactivates it and removes it. */
export interface IMounted {
    host: HTMLElement;
    platform: IPlatform;
    query<T extends Element = HTMLElement>(selector: string): T;
    stop(): Promise<void>;
}

/**
 * The markup enhanced as an application enhances the page rendered by its server: a fresh Aurelia and
 * `JsonEditorConfiguration`, on a host appended to the body; `component` is what the markup binds to (the page of a SPA).
 */
export function mount(markup: string, component: object = {}): Promise<IMounted> {
    const au = new Aurelia();
    au.register(JsonEditorConfiguration);
    const platform = au.container.get(IPlatform);
    const page = platform.document;
    const host = page.createElement('div');
    host.innerHTML = markup;
    page.body.appendChild(host);

    return Promise.resolve(au.enhance({ host, component })).then((root: IAppRoot) => {
        return {
            host,
            platform,
            query<T extends Element = HTMLElement>(selector: string): T {
                const found = host.querySelector<T>(selector);
                if (found === null) {
                    throw new Error(`Nothing matches ${selector}`);
                }
                return found;
            },
            stop(): Promise<void> {
                return Promise.resolve(root.deactivate()).then(() => {
                    host.remove();
                });
            },
        };
    });
}

/** A delay, to tell that nothing happened. */
export function settle(milliseconds: number = 100): Promise<void> {
    return new Promise<void>((resolve) => {
        setTimeout(resolve, milliseconds);
    });
}
