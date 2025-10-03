import { FlatCompat } from "@eslint/eslintrc";
import typescriptParser from "@typescript-eslint/parser";
import typescriptPlugin from "@typescript-eslint/eslint-plugin";
import reactPlugin from "eslint-plugin-react";
import importPlugin from "eslint-plugin-import";
import { fileURLToPath } from "url";
import { dirname } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
    baseDirectory: __dirname,
});

const eslintConfig = [
    ...compat.extends("next/core-web-vitals", "next/typescript"),
    {
        ignores: [
            "node_modules/**",
            ".next/**",
            "out/**",
            "build/**",
            "next-env.d.ts",
        ],
    },
    ...compat.extends(
        "next/core-web-vitals",
        "next/typescript",
        "plugin:@next/next/recommended",
    ),
    {
        files: ["**/*.{js,jsx,ts,tsx}"],
        languageOptions: {
            parser: typescriptParser,
            parserOptions: {
                ecmaVersion: 2021,
                ecmaFeatures: {
                    jsx: true,
                },
            },
            globals: {
                browser: true,
                es2021: true,
                amd: true,
                node: true,
            },
        },
        plugins: {
            "@typescript-eslint": typescriptPlugin,
            react: reactPlugin,
            import: importPlugin,
        },
        settings: {
            react: {
                version: "detect",
            },
            "import/resolver": {
                typescript: {
                    alwaysTryTypes: true,
                },
            },
        },
        rules: {
            "react-hooks/exhaustive-deps": "off",
            "import/no-duplicates": "off",
            "import/no-anonymous-default-export": "off",
            "import/no-named-as-default-member": 0,
            "@typescript-eslint/no-empty-object-type": "off",
            "@typescript-eslint/no-require-imports": "off",
            "@typescript-eslint/no-misused-promises": "off",
            "@typescript-eslint/prefer-regexp-exec": "off",
            "@typescript-eslint/no-for-in-array": "off",
            "@typescript-eslint/no-inferrable-types": "off",
            "@typescript-eslint/no-this-alias": "off",
            "@typescript-eslint/ban-types": "off",
            "@typescript-eslint/no-unnecessary-type-assertion": "off",
            "@typescript-eslint/await-thenable": "off",
            "@typescript-eslint/require-await": "off",
            "@typescript-eslint/no-var-requires": "off",
            "@typescript-eslint/restrict-plus-operands": "off",
            "@typescript-eslint/no-floating-promises": "off",
            "@typescript-eslint/unbound-method": "off",
            "@typescript-eslint/no-non-null-assertion": "off",
            "@typescript-eslint/no-unsafe-call": "off",
            "@typescript-eslint/no-unsafe-return": "off",
            "@typescript-eslint/restrict-template-expressions": "off",
            "@typescript-eslint/no-unsafe-assignment": "off",
            "@typescript-eslint/no-unsafe-member-access": "off",
            "@typescript-eslint/ban-ts-comment": "off",
            "@typescript-eslint/explicit-module-boundary-types": "off",
            "@typescript-eslint/no-explicit-any": "off",
            "@typescript-eslint/no-empty-interface": "off",
            "@typescript-eslint/no-unused-vars": [
                "warn",
                {
                    argsIgnorePattern: "^_",
                    varsIgnorePattern: "^_",
                    caughtErrorsIgnorePattern: "^_",
                },
            ],
            "import/no-unresolved": "off",
            "react/display-name": "off",
            "react/no-children-prop": "off",
            "react/prop-types": "off",
            "react/react-in-jsx-scope": "off",
            "prefer-const": "off",
            "prefer-spread": "off",
            "no-unused-vars": "off",
            "prettier/prettier": "off",
            "react/jsx-curly-brace-presence": [
                "error",
                {
                    props: "always",
                    propElementValues: "always",
                },
            ],
            "import/order": [
                "error",
                {
                    pathGroups: [
                        {
                            pattern: "react*",
                            group: "builtin",
                            position: "before",
                        },
                        {
                            pattern: "@react*",
                            group: "external",
                            position: "before",
                        },
                        {
                            pattern: "next*",
                            group: "builtin",
                            position: "before",
                        },
                        {
                            pattern: "@next*",
                            group: "external",
                            position: "before",
                        },
                        {
                            pattern: "*",
                            group: "external",
                            position: "before",
                        },
                        {
                            pattern: "@/styles*",
                            group: "internal",
                            position: "before",
                        },
                        {
                            pattern: "@/constants*",
                            group: "internal",
                            position: "before",
                        },
                        {
                            pattern: "@/event*",
                            group: "internal",
                            position: "before",
                        },
                        {
                            pattern: "@/swagger*",
                            group: "internal",
                            position: "before",
                        },
                        {
                            pattern: "@/utils*",
                            group: "internal",
                            position: "before",
                        },
                        {
                            pattern: "@/hooks/*",
                            group: "internal",
                            position: "before",
                        },
                        {
                            pattern: "@/context/*",
                            group: "internal",
                            position: "before",
                        },
                        {
                            pattern: "@/public/assets*",
                            group: "internal",
                            position: "before",
                        },
                        {
                            pattern: "@/components/common/*",
                            group: "internal",
                            position: "after",
                        },
                        {
                            pattern: "@/components/feature/*",
                            group: "internal",
                            position: "after",
                        },
                        {
                            pattern: "@/components/layout/*",
                            group: "internal",
                            position: "after",
                        },
                        {
                            pattern: "@/components/page/*",
                            group: "internal",
                            position: "after",
                        },
                    ],
                    groups: [
                        "builtin",
                        "external",
                        "internal",
                        "parent",
                        "sibling",
                        "index",
                    ],
                    "newlines-between": "always",
                    alphabetize: {
                        order: "asc",
                        caseInsensitive: true,
                    },
                    pathGroupsExcludedImportTypes: ["react", "@react", "next", "@next"],
                },
            ],
        },
    },
];

export default eslintConfig;
