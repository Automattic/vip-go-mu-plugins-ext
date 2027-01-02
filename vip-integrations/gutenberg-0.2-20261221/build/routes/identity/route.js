// \0rolldown/runtime.js
var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod, mod.exports), cb = null), mod.exports);

// \0wp-global:wp.data
var require__wp_global_wp$3 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = window.wp.data;
}));

// \0wp-global:wp.coreData
var require__wp_global_wp$2 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = window.wp.coreData;
}));

// \0wp-global:wp.i18n
var require__wp_global_wp$1 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = window.wp.i18n;
}));

// \0wp-global:wp.privateApis
var require__wp_global_wp = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = window.wp.privateApis;
}));

// routes/lock-unlock/index.ts
var import__wp_global_wp = require__wp_global_wp$3();
var import__wp_global_wp$1 = require__wp_global_wp$2();
var import__wp_global_wp$2 = require__wp_global_wp$1();
var import__wp_global_wp$3 = require__wp_global_wp();
const { lock, unlock } = (0, import__wp_global_wp$3.__dangerousOptInToUnstableAPIsOnlyForCoreModules)("I acknowledge private features are not for use in themes or plugins and doing so will break in the next version of WordPress.", "@wordpress/routes");

// routes/identity/route.ts
/**
* The stage only renders a form, so it requests the `form` of the entity view
* configuration alone. Must match the fields the stage requests so both resolve
* under the same cache key.
*/
const VIEW_CONFIG_FIELDS = "form";
/**
* Route configuration for the site identity.
*/
const route = {
	title: () => (0, import__wp_global_wp$2._x)("Identity", "site identity"),
	async canvas() {
		return {
			isPreview: true,
			renderingMode: "template-locked"
		};
	},
	loader: async () => {
		await Promise.all([(0, import__wp_global_wp.resolveSelect)(import__wp_global_wp$1.store).getEntityRecord("root", "site"), unlock((0, import__wp_global_wp.resolveSelect)(import__wp_global_wp$1.store)).getViewConfig("root", "site", { fields: VIEW_CONFIG_FIELDS })]);
	}
};

export { route };