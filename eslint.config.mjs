import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    plugins: ["unused-imports"],
    rules: {
      // 🔍 Warn about TODO, FIXME, XXX comments
      "no-warning-comments": [
        "warn",
        { terms: ["todo", "fixme", "xxx"], location: "start" }
      ],

      // 🚫 Remove unused imports
      "unused-imports/no-unused-imports": "error",

      // ⚠️ Warn on unused vars, allow _-prefixed
      "unused-imports/no-unused-vars": [
        "warn",
        {
          vars: "all",
          varsIgnorePattern: "^_",
          args: "after-used",
          argsIgnorePattern: "^_"
        }
      ],

      // 🛑 Disable core no-unused-vars (use plugin instead)
      "no-unused-vars": "off",

      // ✅ Additional unused code cleanups
      "no-unused-labels": "error",
      "no-unused-expressions": "warn"
    }
  }
];

export default eslintConfig;
