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

// routes/post-edit/route.ts
var import__wp_global_wp = require__wp_global_wp$3();
var import__wp_global_wp$1 = require__wp_global_wp$2();
var import__wp_global_wp$2 = require__wp_global_wp$1();
var import__wp_global_wp$3 = require__wp_global_wp();
const TEMPLATE_POST_TYPES = ["wp_template", "wp_template_part"];
function getPostId(params) {
	const id = params["*"];
	if (!id) throw notFound();
	try {
		return decodeURIComponent(id);
	} catch {
		return id;
	}
}
/**
* Route configuration for post edit.
*/
const route = {
	beforeLoad: async ({ params }) => {
		const postId = getPostId(params);
		if (!TEMPLATE_POST_TYPES.includes(params.type) && !/^\d+$/.test(postId)) throw notFound();
		try {
			const [postType, post] = await Promise.all([(0, import__wp_global_wp.resolveSelect)(import__wp_global_wp$1.store).getPostType(params.type), (0, import__wp_global_wp.resolveSelect)(import__wp_global_wp$1.store).getEntityRecord("postType", params.type, postId)]);
			if (!postType || !post) throw notFound();
		} catch {
			throw notFound();
		}
	},
	title: async ({ params }) => {
		const postId = getPostId(params);
		const post = await (0, import__wp_global_wp.resolveSelect)(import__wp_global_wp$1.store).getEntityRecord("postType", params.type, postId);
		if (post?.title?.rendered) return (0, import__wp_global_wp$2.decodeEntities)(post.title.rendered);
		if (post?.title?.raw) return post.title.raw;
		return (await (0, import__wp_global_wp.resolveSelect)(import__wp_global_wp$1.store).getPostType(params.type))?.labels?.edit_item || (0, import__wp_global_wp$3.__)("Edit");
	},
	async canvas(context) {
		const { params } = context;
		const postId = getPostId(params);
		return {
			postType: params.type,
			postId
		};
	},
	async loader(context) {
		const { params, search } = context;
		if (search.selectedBlock) (0, import__wp_global_wp.dispatch)(import__wp_global_wp$1.store).editEntityRecord("postType", params.type, getPostId(params), { selection: {
			selectionStart: { clientId: search.selectedBlock },
			selectionEnd: { clientId: search.selectedBlock }
		} }, { undoIgnore: true });
	}
};

export { route };