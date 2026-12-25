// \0rolldown/runtime.js
var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod, mod.exports), cb = null), mod.exports);

// \0wp-global:wp.i18n
var require__wp_global_wp$4 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = window.wp.i18n;
}));

// \0wp-global:wp.data
var require__wp_global_wp$3 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = window.wp.data;
}));

// \0wp-global:wp.blocks
var require__wp_global_wp$2 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = window.wp.blocks;
}));

// \0wp-global:wp.blockLibrary
var require__wp_global_wp$1 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = window.wp.blockLibrary;
}));

// routes/guidelines/bootstrap-block-registry.ts
var import__wp_global_wp$1 = require__wp_global_wp$4();
var import__wp_global_wp$2 = require__wp_global_wp$3();
var import__wp_global_wp$3 = require__wp_global_wp$2();
var import__wp_global_wp$4 = require__wp_global_wp$1();
let bootstrapped = false;
/**
* Bootstraps the block registry with Core blocks only.
* Used on the Guidelines admin page so block icons (and later
* 3rd party/experimental block support) are available without loading
* the full block editor.
*/
function bootstrapBlockRegistry() {
	if (bootstrapped) return;
	bootstrapped = true;
	(0, import__wp_global_wp$2.dispatch)(import__wp_global_wp$3.store).reapplyBlockTypeFilters();
	(0, import__wp_global_wp$4.registerCoreBlocks)();
}

// \0wp-global:wp.coreData
var require__wp_global_wp = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = window.wp.coreData;
}));

// routes/guidelines/entity.ts
var import__wp_global_wp = require__wp_global_wp();
let registered = false;
/**
* Registers the read-only guideline scopes registry as a core-data `root`
* entity so the Settings page can consume it with `useEntityRecords`, the same
* way it consumes post statuses. Idempotent.
*/
function registerGuidelineScopeEntity() {
	if (registered) return;
	registered = true;
	(0, import__wp_global_wp$2.dispatch)(import__wp_global_wp.store).addEntities([{
		label: (0, import__wp_global_wp$1.__)("Guideline Scope"),
		name: "guidelineScope",
		kind: "root",
		baseURL: "/wp/v2/knowledge/guideline-scopes",
		plural: "guidelineScopes",
		key: "slug",
		supportsPagination: false
	}]);
}

// routes/guidelines/route.ts
const route = {
	beforeLoad: () => {
		bootstrapBlockRegistry();
		registerGuidelineScopeEntity();
	},
	title: () => (0, import__wp_global_wp$1.__)("Guidelines")
};

export { route };