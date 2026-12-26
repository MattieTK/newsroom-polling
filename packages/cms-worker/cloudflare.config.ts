import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "newsroom-polls-cms",
		compatibilityDate: "2024-01-01",
		// The Cloudflare Vite plugin dev server needs JS RPC, which is on by default
		// only from compatibility date 2024-04-03. Enable it explicitly.
		compatibilityFlags: ["rpc"],
		entrypoint: "src/index.ts",
		// Serve the CMS UI as static assets. The files come from the cms-ui
		// build output (see `publicDir` in vite.config.mts), so build cms-ui first.
		// API routes are handled by the Worker via runWorkerFirst; all other
		// routes fall through to the SPA's index.html.
		assets: {
			notFoundHandling: "single-page-application",
			runWorkerFirst: ["/api/*", "/health"],
		},
		env: {
			// Durable Objects are defined in the embed Worker (newsroom-polls).
			// All poll data is stored in DO SQLite - no D1 needed.
			POLL_COUNTER: bindings.durableObject({
				worker: "newsroom-polls",
				exportName: "PollVoteCounter",
			}),
			ASSETS: bindings.assets(),

			// Cloudflare Access authentication (optional - leave unset for local dev).
			// To configure:
			// 1. Create an Access Application at https://one.dash.cloudflare.com/
			// 2. Copy the Application Audience (AUD) tag
			// 3. Set CF_ACCESS_TEAM to your team domain (e.g., "mycompany" from mycompany.cloudflareaccess.com)
			// CF_ACCESS_AUD: bindings.text("your-application-audience-tag"),
			// CF_ACCESS_TEAM: bindings.text("your-team-domain"),
		},
	},
});
