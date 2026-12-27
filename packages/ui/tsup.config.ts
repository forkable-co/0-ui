import { defineConfig } from "tsup";

// Build @forkable-co/ui to dist as ESM + type declarations. React, react-dom,
// Base UI and the token contract stay external — they're peer/runtime deps the
// consuming app provides, so the published package carries only our own code.
// ui.css is copied verbatim by the build script (it's hand-authored, not bundled).
export default defineConfig({
  entry: ["src/index.ts", "src/icon-set.tsx"],
  format: ["esm"],
  dts: true,
  sourcemap: true,
  clean: true,
  treeshake: true,
  external: [
    "react",
    "react-dom",
    "@base-ui/react",
    "@forkable-co/tokens",
    "lucide-react",
  ],
});
