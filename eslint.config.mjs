import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import simpleImportSort from "eslint-plugin-simple-import-sort";
import eslintPluginImport from "eslint-plugin-import";
import unusedImports from "eslint-plugin-unused-imports";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    name: "project-rules",
    plugins: {
      "simple-import-sort": simpleImportSort,
      import: eslintPluginImport,
      "unused-imports": unusedImports,
    },
    rules: {
      // Sắp xếp import tự động, tránh lộn xộn
      "simple-import-sort/imports": "warn",
      "simple-import-sort/exports": "warn",

      // Chặn import sai thứ tự/không resolvable
      "import/order": ["warn", { "newlines-between": "always" }],
      "import/no-unresolved": "off", // Next + TS đã check

      // Xoá biến import không dùng
      "unused-imports/no-unused-imports": "warn",
      "no-unused-vars": "off",
      "unused-imports/no-unused-vars": [
        "warn",
        { vars: "all", varsIgnorePattern: "^_", args: "after-used", argsIgnorePattern: "^_" },
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
