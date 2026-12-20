// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	compatibilityDate: "2025-05-29",
	typescript: {
		typeCheck: true,
	},
	devtools: { enabled: true },
	css: [
		"animate.css",
		"bootstrap/dist/css/bootstrap.css",
		"bootstrap-icons/font/bootstrap-icons.css",
		// loaded last so our design system wins the cascade over Bootstrap's
		// defaults without needing !important
		"~/assets/styles/main.scss",
	],

	vite: {
		css: {
			preprocessorOptions: {
				scss: {
					// @use statements for global scss variables and mixins
					// custom are defined in ~/assets/style folder with main.scss as auto-imported file
					additionalData: `
						@use "~/assets/styles/_colors.scss" as *; 
						@use "~/assets/styles/_mixins-fadein.scss" as *; 
						@use 'sass:color';`,
				},
			},
		},
	},
	modules: [
		"nuxt-bootstrap-icons",
		"@nuxt/image",
		"@nuxt/ui",
		"@vercel/analytics",
	],
	plugins: ["~/plugins/p5.js"],
});
