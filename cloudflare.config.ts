import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "vladfedorenko93",
		compatibilityDate: "2026-08-04",
		compatibilityFlags: [
			"global_fetch_strictly_public",
			"nodejs_compat",
		],
		observability: {
			enabled: true,
		},
		env: {
			ASSETS: bindings.assets(),
		},
	},
});
