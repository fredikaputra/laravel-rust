import type { ViteUserConfig } from 'vite-plus';

export const fmt: NonNullable<ViteUserConfig['fmt']> = {
    printWidth: 120,
    tabWidth: 4,
    singleQuote: true,
    jsdoc: true,
    singleAttributePerLine: true,
    sortImports: {
        internalPattern: ['@/**', '@css/**'],
    },
    sortPackageJson: {
        sortScripts: true,
    },
    ignorePatterns: [
        '**/*.md',
        'package-lock.json',
        'resources/views/**',
        'public/**',
        'storage/**',
        'target/**',
        'dist/**',
        'coverage/**',
        'vendor/**',
    ],
};
