# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased]

## [2.0.0] - 2026-12-22

- The major version follows the Blackcube 2.0.0 packages. The API does not change.

## [1.0.0] - 2026-12-18

Initial release, published as `@blackcube/aurelia-bridge-jsoneditor`.

- The `blak-jsoneditor` attribute, registered by `JsonEditorConfiguration`: the JSON field rendered by PHP
  (`blackcube/bleet`, `Bleet::jsonEditor()`) edited with JSONEditor, fully expanded, its JSON written back to the field
  at each change with a `change` that bubbles; a disabled field makes it read only.
- The defaults: `tree` and `text` modes, one template per property format of the Blackcube JSON Schemas; the options
  bound are laid over them.
- The bound language matched to the locales JSONEditor declares: the exact locale, else the same language, else
  English.
- The attribute was `bleet-jsoneditor` in the release candidates; its class is `BlakJsoneditorCustomAttribute`.
- Documentation: `docs/` for developers, `llm-doc/` for LLMs, shipped in the package.
- Tested in Chromium (Vitest, Playwright): the markup of the contract, the real JSONEditor, the real keyboard, no mock.
- Peer dependencies: `aurelia` `^2.0.0-rc.2`, `jsoneditor` `^10.4.3`.
