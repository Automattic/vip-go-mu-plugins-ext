// \0rolldown/runtime.js
var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod, mod.exports), cb = null), mod.exports);

// \0wp-global:wp.data
var require__wp_global_wp$1 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = window.wp.data;
}));

// \0wp-global:wp.coreData
var require__wp_global_wp = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = window.wp.coreData;
}));

// routes/post-new/route.ts
var import__wp_global_wp = require__wp_global_wp$1();
var import__wp_global_wp$1 = require__wp_global_wp();
/**
* Route configuration for creating a new post.
*/
const route = {
	title: async ({ params }) => {
		const postType = await (0, import__wp_global_wp.resolveSelect)(import__wp_global_wp$1.store).getPostType(params.type);
		return postType?.labels?.add_new_item || postType?.labels?.add_new;
	},
	async canvas(context) {
		const { params } = context;
		const newPost = await (0, import__wp_global_wp.dispatch)(import__wp_global_wp$1.store).saveEntityRecord("postType", params.type, {
			title: "Auto Draft",
			content: "",
			status: "auto-draft"
		});
		return {
			postType: params.type,
			postId: String(newPost.id)
		};
	}
};

export { route };