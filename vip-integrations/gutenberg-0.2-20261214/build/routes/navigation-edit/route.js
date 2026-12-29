import { notFound } from "@wordpress/route";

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

// \0wp-global:wp.htmlEntities
var require__wp_global_wp$1 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = window.wp.htmlEntities;
}));

// \0wp-global:wp.i18n
var require__wp_global_wp = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = window.wp.i18n;
}));

// routes/navigation-edit/route.ts
var import__wp_global_wp = require__wp_global_wp$3();
var import__wp_global_wp$1 = require__wp_global_wp$2();
var import__wp_global_wp$2 = require__wp_global_wp$1();
var import__wp_global_wp$3 = require__wp_global_wp();
const NAVIGATION_POST_TYPE = "wp_navigation";
const route = {
	beforeLoad: async ({ params }) => {
		const navigationId = parseInt(params.id, 10);
		if (Number.isNaN(navigationId)) throw notFound();
		if (!(await (0, import__wp_global_wp.resolveSelect)(import__wp_global_wp$1.store).getCurrentTheme())?.is_block_theme) throw notFound();
		try {
			if (!await (0, import__wp_global_wp.resolveSelect)(import__wp_global_wp$1.store).getEntityRecord("postType", NAVIGATION_POST_TYPE, navigationId)) throw notFound();
		} catch {
			throw notFound();
		}
	},
	title: async ({ params }) => {
		const navigationId = parseInt(params.id);
		const navigation = await (0, import__wp_global_wp.resolveSelect)(import__wp_global_wp$1.store).getEntityRecord("postType", NAVIGATION_POST_TYPE, navigationId);
		if (navigation?.title?.rendered) return (0, import__wp_global_wp$2.decodeEntities)(navigation.title.rendered);
		if (navigation?.title?.raw) return navigation.title.raw;
		return (0, import__wp_global_wp$3.__)("Navigation");
	},
	canvas: async ({ params }) => {
		const postId = parseInt(params.id);
		return {
			postType: NAVIGATION_POST_TYPE,
			postId,
			isPreview: true
		};
	},
	loader: async ({ params }) => {
		const navigationId = parseInt(params.id);
		await (0, import__wp_global_wp.resolveSelect)(import__wp_global_wp$1.store).getEntityRecord("postType", NAVIGATION_POST_TYPE, navigationId);
	}
};

export { route };