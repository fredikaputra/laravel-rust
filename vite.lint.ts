import type { ViteUserConfig } from 'vite-plus';

const sharedPlugins = ['eslint', 'typescript', 'oxc', 'unicorn', 'import', 'promise', 'jsdoc'] as const;
const reactPlugins = [...sharedPlugins, 'react', 'react-perf', 'jsx-a11y'] as const;

export const lint: NonNullable<ViteUserConfig['lint']> = {
    ignorePatterns: ['public/**', 'storage/**', 'target/**', 'dist/**', 'coverage/**', 'vendor/**'],
    options: {
        denyWarnings: true,
        reportUnusedDisableDirectives: 'error',
        respectEslintDisableDirectives: false,
        typeAware: true,
        typeCheck: true,
    },
    plugins: [...reactPlugins],
    env: { es2024: true },
    categories: {
        correctness: 'error',
        suspicious: 'error',
        pedantic: 'error',
        perf: 'error',
        style: 'error',
        restriction: 'error',
        nursery: 'off',
    },
    settings: {
        react: {
            version: '19.3',
            linkComponents: [
                { name: 'Link', attributes: ['href'] },
                { name: 'Button', attributes: ['href'] },
            ],
        },
        'jsx-a11y': {
            components: {
                Link: 'a',
                'Typography.Link': 'a',
                Image: 'img',
                Input: 'input',
            },
        },
    },
    rules: {
        'eslint/func-style': ['error', 'declaration', { allowArrowFunctions: true }],
        'eslint/no-use-before-define': ['error', { functions: false, typedefs: false }],
        'eslint/one-var': ['error', 'never'],
        'import/no-nodejs-modules': 'error',
        'import/no-unassigned-import': ['error', { allow: ['**/*.css'] }],
        'react/jsx-filename-extension': ['error', { extensions: ['.tsx'], allow: 'as-needed' }],
        'react/only-export-components': ['error', { allowConstantExport: true }],
        'typescript/consistent-type-assertions': ['error', { assertionStyle: 'never' }],
        'unicorn/filename-case': ['error', { cases: { kebabCase: true, pascalCase: true } }],
        'eslint/id-length': 'off',
        'eslint/max-lines-per-function': 'off',
        'eslint/no-magic-numbers': 'off',
        'eslint/no-ternary': 'off',
        'eslint/no-throw-literal': 'off',
        'eslint/no-undef': 'off',
        'eslint/no-undefined': 'off',
        'eslint/prefer-promise-reject-errors': 'off',
        'eslint/require-await': 'off',
        'eslint/sort-imports': 'off',
        'eslint/sort-keys': 'off',
        'import/consistent-type-specifier-style': 'off',
        'import/exports-last': 'off',
        'import/no-named-export': 'off',
        'import/prefer-default-export': 'off',
        'jsdoc/require-param-type': 'off',
        'jsdoc/require-returns-type': 'off',
        'oxc/no-async-await': 'off',
        'oxc/no-optional-chaining': 'off',
        'oxc/no-rest-spread-properties': 'off',
        'react/forbid-component-props': 'off',
        'react/jsx-max-depth': 'off',
        'react/jsx-no-literals': 'off',
        'react/no-multi-comp': 'off',
        'react/react-in-jsx-scope': 'off',
        'typescript/prefer-readonly-parameter-types': 'off',
        'unicorn/no-null': 'off',
    },
    overrides: [
        {
            files: ['vite.config.ts', 'resources/js/pages/**/*.{ts,tsx}'],
            rules: { 'import/no-default-export': 'off' },
        },
        {
            files: ['resources/js/**/*.{ts,tsx,mts,cts}'],
            env: { browser: true, es2024: true },
            rules: {
                'import/no-nodejs-modules': 'error',
                'eslint/no-restricted-globals': ['error', 'globalThis'],
            },
        },
        {
            files: ['vite.config.ts', 'vite.fmt.ts', 'vite.lint.ts'],
            plugins: [...sharedPlugins, 'node'],
            env: { node: true, es2024: true },
            rules: {
                'import/no-nodejs-modules': 'off',
                'node/no-process-env': 'error',
                'node/no-top-level-await': 'off',
                'eslint/no-restricted-globals': ['error', 'globalThis'],
                'eslint/no-restricted-imports': [
                    'error',
                    { paths: [{ name: 'node:process', message: 'Avoid importing node:process directly.' }] },
                ],
            },
        },
    ],
};
