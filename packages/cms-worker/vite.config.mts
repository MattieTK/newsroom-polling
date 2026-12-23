import { cloudflare } from "@cloudflare/vite-plugin";
import { defineConfig } from "vite";

export default defineConfig({
	// Static assets are the CMS UI build output (`npm run build -w packages/cms-ui`).
	publicDir: "../cms-ui/dist",
	plugins: [cloudflare()],
});
