import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig(({ isSsrBuild }) => ({
   plugins: [tailwindcss(), reactRouter(), tsconfigPaths()],
   build: {
      rollupOptions: isSsrBuild
         ? {
              input: "./server/app.ts",
              // Externalize Node.js packages for SSR build
              external: ["prom-client"],
           }
         : {
              // Externalize server-only packages from client bundle
              external: ["@repo/db", "postgres", "drizzle-orm"],
           },
   },
}));
