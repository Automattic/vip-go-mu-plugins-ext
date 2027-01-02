import { notFound, redirect } from "@wordpress/route";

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

// \0wp-global:wp.notices
var require__wp_global_wp = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = window.wp.notices;
}));

// routes/post-new/route.ts
var import__wp_global_wp = require__wp_global_wp$3();
var import__wp_global_wp$1 = require__wp_global_wp$2();
var import__wp_global_wp$2 = require__wp_global_wp$1();
var import__wp_global_wp$3 = require__wp_global_wp();
async function createAutoDraft(postType) {
	try {
		return await (0, import__wp_global_wp.dispatch)(import__wp_global_wp$1.store).saveEntityRecord("postType", postType, {
			title: "Auto Draft",
			content: "",
			status: "auto-draft"
		}, { throwOnError: true });
	} catch (error) {
		const { code, message } = error ?? {};
		(0, import__wp_global_wp.dispatch)(import__wp_global_wp$3.store).createErrorNotice(message && code !== "unknown_error" ? message : (0, import__wp_global_wp$2.__)("An error occurred while creating the item."), { type: "snackbar" });
		throw redirect({
			to: "/types/$type/list/$slug",
			params: {
				type: postType,
				slug: "all"
			}
		});
	}
}
/**
* Route configuration for creating a new post.
*/
const route = {
	beforeLoad: async ({ params }) => {
		try {
			if (!await (0, import__wp_global_wp.resolveSelect)(import__wp_global_wp$1.store).getPostType(params.type)) throw notFound();
		} catch {
			throw notFound();
		}
	},
	title: async ({ params }) => {
		const postType = await (0, import__wp_global_wp.resolveSelect)(import__wp_global_wp$1.store).getPostType(params.type);
		return postType?.labels?.add_new_item || postType?.labels?.add_new;
	},
	async canvas(context) {
		const { params } = context;
		const newPost = await createAutoDraft(params.type);
		if (!newPost) throw notFound();
		return {
			postType: params.type,
			postId: String(newPost.id)
		};
	}
};

export { route };