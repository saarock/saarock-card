import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import cssInjectedByJsPlugin from "vite-plugin-css-injected-by-js";


// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), cssInjectedByJsPlugin()],
   build: {
    lib: {
      entry: "src/index.ts",   // <-- your index.ts
      name: "SaarockCard",     // global UMD name
      fileName: (format) => `index.${format}.js`, // predictable filenames
    },
    rollupOptions: {
      external: ["react", "react-dom"], // these won't be bundled
      output: {
        globals: {
          react: "React",
          "react-dom": "ReactDOM",
        },
      },
    },
  },
})
