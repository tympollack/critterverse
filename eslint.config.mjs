import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import { react } from "@digitalcanopy/eslint-config/react";
import { staged } from "@digitalcanopy/eslint-config/staged";

// Ecosystem lint rollout migration (2026-12): shared strict config layered
// over the eslint-config-next composition; staged burndown last so its
// severities win. Ratchet lives in the lint script (--max-warnings N).
const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  ...react,
  staged,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Deno/Supabase backend territory belongs to deno lint, not
    // Node-flavored eslint (documented deno coverage gap).
    "supabase/**",
    "scripts/**",
    "docs/**",
    ".github/**",
  ]),
]);

export default eslintConfig;
