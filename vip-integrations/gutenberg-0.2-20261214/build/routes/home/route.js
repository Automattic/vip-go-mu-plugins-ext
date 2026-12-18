// \0rolldown/runtime.js
var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod, mod.exports), cb = null), mod.exports);

// \0wp-global:wp.i18n
var require__wp_global_wp = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = window.wp.i18n;
}));

// routes/home/route.ts
var import__wp_global_wp = require__wp_global_wp();
const route = {
	title: () => (0, import__wp_global_wp.__)("Home"),
	async canvas() {
		return {
			isPreview: true,
			renderingMode: "template-locked"
		};
	}
};

export { route };