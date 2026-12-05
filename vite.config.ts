import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Used by the dev server and Storybook. The library build is done by tsdown,
// configured in the "tsdown" field of package.json.
export default defineConfig({
    plugins: [react({ jsxRuntime: "classic" })],
});
