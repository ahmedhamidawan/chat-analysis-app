import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import pluginVue from "eslint-plugin-vue";

export default [
    {
        ignores: [
            ".nuxt/**",
            ".output/**",
            "dist/**",
            "node_modules/**",
            "*.log*",
            ".DS_Store",
            ".vscode/**",
            ".idea/**",
        ],
    },
    js.configs.recommended,
    ...tseslint.configs.recommended,
    ...pluginVue.configs["flat/essential"],
    {
        files: ["**/*.{js,mjs,cjs,ts,vue}"],
        languageOptions: {
            globals: {
                ...globals.browser,
                ...globals.node,
            },
        },
    },
    {
        files: ["**/*.vue"],
        languageOptions: {
            parserOptions: {
                parser: tseslint.parser,
            },
        },
    },
    {
        files: ["pages/**/*.vue", "layouts/**/*.vue"],
        rules: {
            "vue/multi-word-component-names": "off",
        },
    },
];
