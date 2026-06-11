import { FlatCompat } from '@eslint/eslintrc';

const compat = new FlatCompat();

export default [
    ...compat.config({
        root: true,
        parserOptions: {
            ecmaVersion: 12,
            sourceType: 'module',
        },
        extends: ['eslint:recommended', 'prettier'],
        env: {
            es2021: true,
            node: true,
        },
        rules: {
            'no-console': 'error',
        },
    }),
];
