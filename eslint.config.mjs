import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import importPlugin from 'eslint-plugin-import';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import tseslint from 'typescript-eslint';

export default [
    js.configs.recommended,

    ...tseslint.configs.recommendedTypeChecked.map((config) => ({
        ...config,
        files: ['**/*.ts', '**/*.tsx'],
    })),
    ...tseslint.configs.strictTypeChecked.map((config) => ({
        ...config,
        files: ['**/*.ts', '**/*.tsx'],
    })),

    {
        ignores: [
            'coverage/**',
            'dist/**',
            'node_modules/**',
            '**/*.test.ts',
            '**/*.test.tsx',
            '**/__mocks__/**',
            '**/testSupport/**',
            'src/testUtils.tsx',
            'playground-dist/**',
            'docs/**',
        ],
    },

    {
        files: ['**/*.ts', '**/*.tsx'],
        languageOptions: {
            parser: tseslint.parser,
            parserOptions: {
                project: './tsconfig.json',
                tsconfigRootDir: import.meta.dirname,
                sourceType: 'module',
                ecmaVersion: 'latest',
                ecmaFeatures: {
                    jsx: true,
                },
            },
        },
        plugins: {
            '@typescript-eslint': tseslint.plugin,
            react,
            'react-hooks': reactHooks,
            'jsx-a11y': jsxA11y,
            import: importPlugin,
        },
        rules: {
            // General
            'no-console': 'warn',
            'no-debugger': 'warn',

            // TS/ES rules
            '@typescript-eslint/no-unused-vars': [
                'warn',
                { argsIgnorePattern: '^_' },
            ],
            '@typescript-eslint/explicit-function-return-type': 'off',
            '@typescript-eslint/no-deprecated': 'warn',

            // React
            'react/react-in-jsx-scope': 'off',
            'react/prop-types': 'off',

            // Hooks
            'react-hooks/rules-of-hooks': 'error',
            'react-hooks/exhaustive-deps': 'warn',

            // A11y
            'jsx-a11y/anchor-is-valid': 'warn',

            // Import sorting/naming - this is handled by prettier
            'import/order': 'off',
        },
    },

    // Prettier last to override formatting rules
    {
        name: 'prettier',
        plugins: {
            prettier,
        },
        rules: {
            ...prettier.rules,
        },
    },
];
