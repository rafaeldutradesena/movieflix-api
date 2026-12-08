import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import { defineConfig } from "eslint/config";

export default defineConfig([
  { files: ["**/*.{js,mjs,cjs,ts,mts,cts}"], plugins: { js }, extends: ["js/recommended"], languageOptions: { globals: globals.node } },
  tseslint.configs.recommended,

  // Ignora regras específicas dos arquivos gerados pelo Prisma
  {
    files: ["src/server.ts"],
    rules: {
      "@typescript-eslint/no-unused-vars": "off",
    },
  },
]);
