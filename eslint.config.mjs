// eslint.config.mjs
import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

// Dynamically import plugin
const { default: prettierPlugin } = await import("eslint-plugin-prettier");

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
   baseDirectory: __dirname,
});

const config = [
   // Next.js + TypeScript config
   ...compat.extends("next/core-web-vitals", "next/typescript"),

   // Custom rules and Prettier
   {
      files: ["**/*.{js,ts,jsx,tsx}"],
      plugins: {
         prettier: prettierPlugin,
      },
      rules: {
         "no-console": "warn",
         "no-unused-vars": "warn",
         "prefer-const": "error",
         eqeqeq: ["error", "always"],
         "prettier/prettier": "error",
      },
   },
];

export default config;
