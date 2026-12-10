import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";

// O plugin singlefile junta JS, CSS e ícones dentro do index.html do build,
// para o quiz abrir com dois cliques, sem servidor e sem internet.
export default defineConfig({
  base: "./",
  plugins: [react(), viteSingleFile()],
  // Usa a porta da variável PORT quando existir; se a 5173 estiver ocupada, o Vite pula para a próxima
  server: { port: Number(process.env.PORT) || 5173 },
});
