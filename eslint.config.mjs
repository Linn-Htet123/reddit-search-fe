import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const { default: prettierPlugin } = await import("eslint-plugin-prettier");
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
   baseDirectory: __dirname,
});

const config = [
   ...compat.extends(
      "next/core-web-vitals",
      "next/typescript",
      "plugin:@typescript-eslint/recommended", // TypeScript rules
      "plugin:react/recommended", // React rules
      "plugin:prettier/recommended" // Prettier
   ),

   {
      files: ["**/*.{js,ts,jsx,tsx}"],
      languageOptions: {
         parserOptions: {
            project: "./tsconfig.json", // Important for strict TS linting
         },
      },
      plugins: {
         prettier: prettierPlugin,
      },
      rules: {
         // Team-friendly and strict rules
         "no-console": [
            "error",
            { allow: ["warn", "error"] }, // Allow `console.warn` and `console.error`
         ],
         "no-debugger": "error",
         "no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
         "prefer-const": "error",
         eqeqeq: ["error", "always"],
         "prettier/prettier": "error",
         "@typescript-eslint/no-explicit-any": "warn",
         "@typescript-eslint/explicit-function-return-type": "warn",
         "@typescript-eslint/no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
         "react/react-in-jsx-scope": "off", // Not needed in React 17+
      },
   },
];

export default config;
