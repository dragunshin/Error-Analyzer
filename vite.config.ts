import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    host: "::",
    port: 8080,
    proxy: {
      '/api/ai': {
        target: 'https://factchat-cloud.mindlogic.ai',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/ai/, '/v1/api/openai/chat/completions'),
        secure: false
      }
    }
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
