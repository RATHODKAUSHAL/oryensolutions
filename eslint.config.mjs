import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Vendored React Bits components (added via the shadcn registry) keep the "latest value in a ref"
  // pattern upstream uses; keep them as published so they can be re-pulled without local patches.
  {
    files: ["components/reactbits/**"],
    rules: { "react-hooks/refs": "off", "react-hooks/purity": "off" },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "lib/generated/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
