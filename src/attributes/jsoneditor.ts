import { bindable, customAttribute, ILogger, INode, resolve } from "aurelia";
import JSONEditor, { JSONEditorOptions } from "jsoneditor";

/**
 * Default editor: tree and text modes, and one template per property format of the Blackcube JSON Schemas
 * (the formats read by the Elastic field of blackcube/bridge-form).
 */
const defaultOptions: JSONEditorOptions = {
    mode: "tree",
    modes: ["tree", "text"],
    search: false,
    navigationBar: false,
    statusBar: true,
    mainMenuBar: true,
    enableSort: false,
    enableTransform: false,
    language: "en",
    templates: [
        {
            text: 'text',
            title: 'Insert Text property',
            className: 'jsoneditor-type-object',
            field: 'text',
            value: {
                type: 'string',
                title: 'Field title',
                description: 'Field description',
                minLength: 1,
                maxLength: 255
            }
        },
        {
            text: 'Wysiwyg',
            title: 'Insert Wysiwyg property',
            className: 'jsoneditor-type-object',
            field: "wysiwyg",
            value: {
                type: 'string',
                format: 'wysiwyg',
                options: {
                    theme: "snow",
                    modules: {
                        toolbar: [
                            ["bold", "italic", "underline"],
                            [
                                {
                                    list: "bullet"
                                }
                            ],
                            ["link"]
                        ]
                    },
                    formats: ["bold", "italic", "link", "underline", "list"]
                },
                title: 'Field title',
                description: 'Field description'
            }
        },
        {
            text: 'Route',
            title: 'Insert Route property',
            className: 'jsoneditor-type-object',
            field: "routes",
            value: {
                type: 'string',
                field: "routes",
                title: "Target",
                description: "Internal route"
            }
        },
        {
            text: 'Checkbox',
            title: 'Insert Checkbox property',
            className: 'jsoneditor-type-object',
            field: 'checkbox',
            value: {
                type: 'string',
                format: 'checkbox',
                title: 'Field title',
                description: 'Field description'
            }
        },
        {
            text: 'Image',
            title: 'Insert Image property',
            className: 'jsoneditor-type-object',
            field: "image",
            value: {
                type: 'string',
                format: 'file',
                fileType: 'png,jpg',
                imageWidth: 600,
                imageHeight: 200,
                title: 'Field title',
                description: 'Field description'
            }
        },
        {
            text: 'File',
            title: 'Insert File property',
            className: 'jsoneditor-type-object',
            field: "file",
            value: {
                type: 'string',
                format: 'file',
                fileType: 'pdf',
                title: 'Field title',
                description: 'Field description'
            }
        },
        {
            text: 'Email',
            title: 'Insert Email property',
            className: 'jsoneditor-type-object',
            field: 'email',
            value: {
                type: 'string',
                format: 'email',
                minLength: 1,
                maxLength: 255,
                title: 'Field title',
                description: 'Field description'
            }
        },
        {
            text: 'Textarea',
            title: 'Insert Textarea property',
            className: 'jsoneditor-type-object',
            field: "textarea",
            value: {
                type: 'string',
                format: 'textarea',
                title: 'Field title',
                description: 'Field description'
            }
        },
        {
            text: 'Radios',
            title: 'Insert Radios property',
            className: 'jsoneditor-type-object',
            field: 'radiolist',
            value: {
                type: 'string',
                format: 'radiolist',
                items: [
                    {
                        title: 'Item 1',
                        value: 'item1'
                    }
                ],
                title: 'Field title',
                description: 'Field description'
            }
        },
        {
            text: 'Dropdown',
            title: 'Insert Dropdown property',
            className: 'jsoneditor-type-object',
            field: 'dropdown',
            value: {
                type: 'string',
                multiple: false,
                format: 'dropdownlist',
                items: [
                    {
                        title: 'Item 1',
                        value: 'item1'
                    }
                ],
                title: 'Field title',
                description: 'Field description'
            }
        },
        {
            text: 'Regexp',
            title: 'Insert Regexp property',
            className: 'jsoneditor-type-object',
            field: "regexp",
            value: {
                type: 'string',
                pattern: '^[a-z0-9]+$',
                minLength: 1,
                maxLength: 255,
                title: 'Field title',
                description: 'Field description'
            }
        },
        {
            text: 'Images',
            title: 'Insert Multiple images property',
            className: 'jsoneditor-type-object',
            field: "image",
            value: {
                type: 'string',
                format: 'files',
                fileType: 'png,jpg',
                imageWidth: 600,
                imageHeight: 200,
                title: 'Field title',
                description: 'Field description'
            }
        },
        {
            text: 'Files',
            title: 'Insert Multiple files property',
            className: 'jsoneditor-type-object',
            field: "files",
            value: {
                type: 'string',
                format: 'files',
                fileType: 'pdf',
                title: 'Field title',
                description: 'Field description'
            }
        }
    ]
};

/**
 * Locales declared by JSONEditor (jsoneditor/src/js/i18n.js), the bound language being matched exactly first,
 * then by its language part (`fr` and `fr-CA` give `fr-FR`, `en-US` gives `en`), the default language otherwise.
 */
const jsoneditorLocales = ["en", "es", "zh-CN", "pt-BR", "tr", "ja", "fr-FR", "de", "ru", "ko"];

function jsoneditorLocale(language: string): string {
    const wanted = language.replace("_", "-").toLowerCase();
    const wantedLanguage = wanted.split("-")[0];
    let locale = "en";
    const exact = jsoneditorLocales.find((candidate) => candidate.toLowerCase() === wanted);
    if (exact !== undefined) {
        locale = exact;
    } else {
        const sameLanguage = jsoneditorLocales.find((candidate) => candidate.split("-")[0] === wantedLanguage);
        if (sameLanguage !== undefined) {
            locale = sameLanguage;
        }
    }
    return locale;
}

/**
 * JSONEditor on the markup rendered by Bleet::jsonEditor() (blackcube/bleet): [data-jsoneditor=value] is the hidden
 * input holding the JSON posted with the form, [data-jsoneditor=editor] the element that becomes the editor. A
 * disabled hidden input makes the editor read only.
 * Each change of the JSON is written to the hidden input, which dispatches a bubbling change event.
 * The bound options are merged over the defaults: `{"language":"fr"}` keeps the modes and the templates, `language`
 * being any locale (`fr`, `fr-FR`, `en-US`) matched to the locales JSONEditor declares, English otherwise.
 */
@customAttribute({ name: 'bleet-jsoneditor', defaultProperty: 'options' })
export class BleetJsoneditorCustomAttribute {
    private hiddenField: HTMLInputElement | null = null;
    private editorElement: HTMLElement | null = null;
    private jsonEditor?: JSONEditor;

    @bindable() public options: JSONEditorOptions = {};

    public constructor(
        private readonly logger: ILogger = resolve(ILogger).scopeTo('bleet-jsoneditor'),
        private readonly element: HTMLElement = resolve(INode) as HTMLElement,
    ) {
    }

    public attached(): void {
        this.logger.debug('Attached');
        this.hiddenField = this.element.querySelector('[data-jsoneditor=value]');
        this.editorElement = this.element.querySelector('[data-jsoneditor=editor]');
        if (this.hiddenField !== null && this.editorElement !== null) {
            const editorOptions: JSONEditorOptions = { ...defaultOptions, ...this.options };
            editorOptions.language = jsoneditorLocale(editorOptions.language ?? "en");
            if (this.hiddenField.disabled === true) {
                editorOptions.onEditable = () => false;
            } else {
                editorOptions.onChangeText = this.onChangeText;
            }
            this.jsonEditor = new JSONEditor(this.editorElement, editorOptions);
            this.jsonEditor.setText(this.hiddenField.value);
            this.jsonEditor.expandAll();
        }
    }

    private onChangeText = (jsonString: string) => {
        if (this.hiddenField !== null) {
            this.hiddenField.value = jsonString;
            this.hiddenField.dispatchEvent(new Event('change', { bubbles: true }));
            this.logger.trace(this.hiddenField.value);
        }
    };

    public detaching(): void {
        this.jsonEditor?.destroy();
        this.logger.debug('Detaching');
    }
}
