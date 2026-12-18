import { defineConfig } from 'vitest/config';
import { playwright } from '@vitest/browser-playwright';
import aurelia from '@aurelia/vite-plugin';

/**
 * The tests run IN A BROWSER (Chromium, by Playwright): the markup of the contract enhanced by Aurelia, the real DOM,
 * the real JSONEditor with its stylesheet, typed in with the real keyboard. The Aurelia plugin pairs the attribute of
 * `src` with its decorators, as the build does. In development the plugin imports the `/development` builds of
 * Aurelia: they are optimized before the tests start with JSONEditor, or Vite would discover them during the run and
 * reload the page under the tests. No mock.
 */
export default defineConfig({
    plugins: [aurelia()],
    optimizeDeps: {
        include: [
            'aurelia/development',
            '@aurelia/kernel/development',
            '@aurelia/metadata/development',
            '@aurelia/runtime-html/development',
            'jsoneditor',
        ],
    },
    test: {
        include: ['test/**/*.spec.ts'],
        browser: {
            enabled: true,
            provider: playwright(),
            headless: true,
            instances: [
                { browser: 'chromium' },
            ],
        },
    },
});
