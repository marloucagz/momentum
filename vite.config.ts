import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

const NGROK_HOST =
  process.env.NGROK_HOST || "https://chargeful-terpenic-nola.ngrok-free.dev";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      react: path.resolve(__dirname, "node_modules/react"),
      "react-dom": path.resolve(__dirname, "node_modules/react-dom"),
    },
  },
  build: {
    outDir: "dist-react",
  },
  server: {
    // host: true, // allow access from network
    // port: 5173,
    // strictPort: false,
    // cors: {
    //   origin: "*",
    //   credentials: true,
    // },
    allowedHosts: true,
  },
});
