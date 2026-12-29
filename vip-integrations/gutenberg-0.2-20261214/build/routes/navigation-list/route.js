import { notFound } from "@wordpress/route";

// \0rolldown/runtime.js
var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod, mod.exports), cb = null), mod.exports);

// \0wp-global:wp.data
var require__wp_global_wp$5 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = window.wp.data;
}));

// \0wp-global:wp.coreData
var require__wp_global_wp$4 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = window.wp.coreData;
}));

// \0wp-global:wp.i18n
var require__wp_global_wp$3 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = window.wp.i18n;
}));

// \0wp-global:wp.element
var require__wp_global_wp$2 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = window.wp.element;
}));

// \0wp-global:wp.preferences
var require__wp_global_wp$1 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = window.wp.preferences;
}));

// packages/views/build-module/use-view.mjs
var import__wp_global_wp$1 = require__wp_global_wp$4();
var import__wp_global_wp = require__wp_global_wp$3();
var import__wp_global_wp$3 = require__wp_global_wp$2();
var import__wp_global_wp$4 = require__wp_global_wp$5();
var import__wp_global_wp$5 = require__wp_global_wp$1();

// \0wp-global:wp.privateApis
var require__wp_global_wp = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = window.wp.privateApis;
}));

// packages/views/build-module/lock-unlock.mjs
var import__wp_global_wp$2 = require__wp_global_wp();
const { lock: lock$1, unlock: unlock$1 } = (0, import__wp_global_wp$2.__dangerousOptInToUnstableAPIsOnlyForCoreModules)("I acknowledge private features are not for use in themes or plugins and doing so will break in the next version of WordPress.", "@wordpress/views");

// routes/lock-unlock/index.ts
const { lock, unlock } = (0, import__wp_global_wp$2.__dangerousOptInToUnstableAPIsOnlyForCoreModules)("I acknowledge private features are not for use in themes or plugins and doing so will break in the next version of WordPress.", "@wordpress/routes");

// routes/navigation-list/view-utils.ts
const NAVIGATION_POST_TYPE$1 = "wp_navigation";
/**
* Resolves the server-provided view configuration for the navigation post
* type, for use in the route loader that runs outside React (where
* `useViewConfig` is unavailable).
*
* @return The entity view configuration.
*/
async function loadNavigationViewConfig() {
	const config = await unlock((0, import__wp_global_wp$4.resolveSelect)(import__wp_global_wp$1.store)).getViewConfig("postType", NAVIGATION_POST_TYPE$1);
	return {
		default_view: config?.default_view,
		default_layouts: config?.default_layouts,
		view_list: config?.view_list
	};
}

// routes/navigation-list/route.ts
const NAVIGATION_POST_TYPE = "wp_navigation";
const PRELOADED_NAVIGATION_MENUS_QUERY = {
	per_page: -1,
	status: ["publish", "draft"],
	order: "desc",
	orderby: "date"
};
const route = {
	async beforeLoad() {
		if (!(await (0, import__wp_global_wp$4.resolveSelect)(import__wp_global_wp$1.store).getCurrentTheme())?.is_block_theme) throw notFound();
	},
	title: () => (0, import__wp_global_wp.__)("Navigation"),
	canvas: async ({ search }) => {
		const firstNavigation = (await (0, import__wp_global_wp$4.resolveSelect)(import__wp_global_wp$1.store).getEntityRecords("postType", NAVIGATION_POST_TYPE, PRELOADED_NAVIGATION_MENUS_QUERY))?.[0];
		if (!firstNavigation) return {
			postType: NAVIGATION_POST_TYPE,
			isPreview: true
		};
		const postId = search.ids ? parseInt(search.ids[0]) : firstNavigation.id;
		return {
			postType: NAVIGATION_POST_TYPE,
			postId,
			isPreview: true
		};
	},
	loader: async () => {
		await Promise.all([
			loadNavigationViewConfig(),
			(0, import__wp_global_wp$4.resolveSelect)(import__wp_global_wp$1.store).getEntityRecords("postType", NAVIGATION_POST_TYPE, PRELOADED_NAVIGATION_MENUS_QUERY),
			(0, import__wp_global_wp$4.resolveSelect)(import__wp_global_wp$1.store).canUser("create", {
				kind: "postType",
				name: NAVIGATION_POST_TYPE
			}),
			(0, import__wp_global_wp$4.resolveSelect)(import__wp_global_wp$1.store).getPostType(NAVIGATION_POST_TYPE),
			(0, import__wp_global_wp$4.resolveSelect)(import__wp_global_wp$1.store).getEntityRecords("root", "user", { per_page: -1 })
		]);
	}
};

export { route };