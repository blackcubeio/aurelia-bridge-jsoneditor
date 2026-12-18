import 'jsoneditor/dist/jsoneditor.css';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { mount, type IMounted } from './bench';

/**
 * `blak-jsoneditor`, IN A BROWSER — the markup of the contract (README) with the stylesheet of JSONEditor, the real
 * JSONEditor, the real keyboard: the editor made on attach with the JSON of the field, fully expanded, each change
 * written back to the field that the form posts; read only when the field is disabled; the options of PHP merged over
 * the defaults.
 */

let mounted: IMounted | null = null;

afterEach(() => {
    let stopped = Promise.resolve();
    if (mounted !== null) {
        stopped = mounted.stop();
        mounted = null;
    }
    return stopped;
});

/** The JSON Schema of the field: nested, to tell an expanded tree from a collapsed one. */
const SCHEMA = { type: 'object', properties: { title: { type: 'string' } } };

/** A value as PHP writes it in an attribute. */
function escaped(value: unknown): string {
    return JSON.stringify(value).replace(/"/g, '&quot;');
}

/** The field rendered by PHP (Bleet::jsonEditor()), with the attribute as written (bound options or not). */
function field(attribute: string = 'blak-jsoneditor', disabled: boolean = false): string {
    return '<div ' + attribute + ' data-test="field">'
        + '<input type="hidden" name="ElasticSchemaForm[schema]" value="' + escaped(SCHEMA) + '" data-jsoneditor="value"'
        + ' data-test="value"' + (disabled === true ? ' disabled' : '') + '>'
        + '<div data-jsoneditor="editor" data-test="editor"></div>'
        + '</div>';
}

/** The field with options bound by PHP. */
function fieldWith(options: object): string {
    return field('blak-jsoneditor.bind="' + escaped(options) + '"');
}

/** The names of the fields the tree shows. */
function fieldsOf(page: IMounted): string[] {
    const names: string[] = [];
    page.host.querySelectorAll('.jsoneditor-tree .jsoneditor-field').forEach((element) => {
        names.push(element.textContent ?? '');
    });
    return names;
}

/** The value cell of the tree that shows this text (the first one is the summary of the root, `{2}`). */
function valueCell(page: IMounted, text: string): HTMLElement {
    let found: HTMLElement | null = null;
    page.host.querySelectorAll<HTMLElement>('.jsoneditor-tree .jsoneditor-value').forEach((element) => {
        if (found === null && element.textContent === text) {
            found = element;
        }
    });
    if (found === null) {
        throw new Error(`No value cell shows ${text}`);
    }
    return found;
}

/** The label of the mode button: the current mode in the language of the editor. */
function modeOf(page: IMounted): string {
    return page.query('button.jsoneditor-modes').textContent ?? '';
}

describe('blak-jsoneditor', () => {
    it('makes the editor on [data-jsoneditor=editor] with the JSON of [data-jsoneditor=value], fully expanded, with the defaults', () => {
        return mount(field()).then((page) => {
            mounted = page;

            expect(fieldsOf(page)).toEqual(['type', 'properties', 'title', 'type']);
            expect(modeOf(page)).toBe('Tree ▾');
            expect(page.host.querySelector('.jsoneditor-search')).toBe(null);
            expect(page.host.querySelector('.jsoneditor-navigation-bar')).toBe(null);
            expect(page.host.querySelector('.jsoneditor-sort')).toBe(null);
            expect(page.host.querySelector('.jsoneditor-transform')).toBe(null);
        });
    });

    it('without both targets, nothing happens', () => {
        const markup = '<div blak-jsoneditor><div data-jsoneditor="editor" data-test="editor"><p>As it is</p></div></div>';

        return mount(markup).then((page) => {
            mounted = page;

            expect(page.host.querySelector('.jsoneditor')).toBe(null);
            expect(page.query('[data-test=editor]').innerHTML).toBe('<p>As it is</p>');
        });
    });

    it('a value typed in the tree is written to the field, which dispatches a change that bubbles', () => {
        return mount(field()).then((page) => {
            mounted = page;
            const value = page.query<HTMLInputElement>('[data-test=value]');
            let changes = 0;
            page.query('[data-test=field]').addEventListener('change', () => {
                changes = changes + 1;
            });

            return userEvent.tripleClick(valueCell(page, 'object')).then(() => {
                return userEvent.keyboard('array{Tab}');
            }).then(() => {
                return vi.waitFor(() => {
                    expect(JSON.parse(value.value)).toEqual({ ...SCHEMA, type: 'array' });
                });
            }).then(() => {
                expect(changes).toBeGreaterThan(0);
            });
        });
    });

    it('a disabled field makes every node read only', () => {
        return mount(field('blak-jsoneditor', true)).then((page) => {
            mounted = page;

            expect(fieldsOf(page)).toEqual(['type', 'properties', 'title', 'type']);
            expect(page.host.querySelectorAll('.jsoneditor-tree [contenteditable=true]').length).toBe(0);
        });
    });

    it('the options of PHP are merged over the defaults: the language changes, the modes and the rest stay', () => {
        return mount(fieldWith({ language: 'fr' })).then((page) => {
            mounted = page;

            expect(modeOf(page)).toBe('Arbre ▾');
            expect(fieldsOf(page)).toEqual(['type', 'properties', 'title', 'type']);
            expect(page.host.querySelector('.jsoneditor-search')).toBe(null);
        });
    });

    it.each([
        { language: 'fr-FR', mode: 'Arbre' },
        { language: 'fr-CA', mode: 'Arbre' },
        { language: 'de', mode: 'Baum' },
        { language: 'en-US', mode: 'Tree' },
        { language: 'xx', mode: 'Tree' },
    ])('the language $language gives the locale whose tree mode is $mode', ({ language, mode }) => {
        return mount(fieldWith({ language })).then((page) => {
            mounted = page;

            expect(modeOf(page)).toBe(mode + ' ▾');
        });
    });

    it('once detached, the editor is destroyed', () => {
        return mount(field()).then((page) => {
            const editor = page.query('[data-test=editor]');

            expect(editor.querySelector('.jsoneditor') !== null).toBe(true);

            return page.stop().then(() => {
                expect(editor.querySelector('.jsoneditor')).toBe(null);
            });
        });
    });
});
