import { bindings, defineConfig, exports } from "cf/config";

export default defineConfig({
	worker: {
		name: "newsroom-polls",
		compatibilityDate: "2024-01-01",
		// The Cloudflare Vite plugin dev server needs JS RPC, which is on by default
		// only from compatibility date 2024-04-03. Enable it explicitly.
		compatibilityFlags: ["rpc"],
		entrypoint: "src/index.ts",
		env: {
			// Named binding (rather than ctx.exports) because the CMS Worker
			// binds to the same Durable Object namespace by Worker name.
			POLL_COUNTER: bindings.durableObject({
				worker: "newsroom-polls",
				exportName: "PollVoteCounter",
			}),
		},
		exports: {
			// Created with `new_sqlite_classes` (Wrangler migration tag v1).
			PollVoteCounter: exports.durableObject({
				storage: "sqlite",
			}),
		},
	},
});
