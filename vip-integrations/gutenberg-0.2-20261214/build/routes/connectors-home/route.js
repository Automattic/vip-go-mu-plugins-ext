// \0rolldown/runtime.js
var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod, mod.exports), cb = null), mod.exports);

// \0wp-global:wp.coreData
var require__wp_global_wp$2 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = window.wp.coreData;
}));

// \0wp-global:wp.data
var require__wp_global_wp$1 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = window.wp.data;
}));

// \0wp-global:wp.i18n
var require__wp_global_wp = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = window.wp.i18n;
}));

// routes/connectors-home/route.ts
var import__wp_global_wp = require__wp_global_wp$2();
var import__wp_global_wp$1 = require__wp_global_wp$1();
var import__wp_global_wp$2 = require__wp_global_wp();
const route = {
	title: () => (0, import__wp_global_wp$2.__)("Connectors"),
	loader: async () => {
		await (0, import__wp_global_wp$1.resolveSelect)(import__wp_global_wp.store).canUser("create", {
			kind: "root",
			name: "plugin"
		});
	}
};

export { route };