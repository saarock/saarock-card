import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "jsdom", // Simulate a browser DOM
    globals: true, // Allows using `expect` without importing
  },
  resolve: {
    extensions: [".ts", ".tsx", ".js", ".jsx"],
  },
});
