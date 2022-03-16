import path from "path";
import { fileURLToPath } from "url";
import { defineConfig } from "vite";
import reactRefresh from "@vitejs/plugin-react-refresh";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig(({ command }) => ({
  plugins: [reactRefresh()],
  base: command === "build" ? "/to-do-list/" : "/",
  resolve: {
    alias: {
      "@": path.resolve(projectRoot, "src"),
    },
  },
}));
