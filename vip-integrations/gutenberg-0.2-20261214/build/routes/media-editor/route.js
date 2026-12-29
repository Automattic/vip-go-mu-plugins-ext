import { notFound } from "@wordpress/route";

// \0rolldown/runtime.js
var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod, mod.exports), cb = null), mod.exports);

// \0wp-global:wp.coreData
var require__wp_global_wp$5 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = window.wp.coreData;
}));

// \0wp-global:wp.data
var require__wp_global_wp$4 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = window.wp.data;
}));

// \0wp-global:wp.htmlEntities
var require__wp_global_wp$3 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = window.wp.htmlEntities;
}));

// \0wp-global:wp.i18n
var require__wp_global_wp$2 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = window.wp.i18n;
}));

// \0wp-global:wp.editor
var require__wp_global_wp$1 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = window.wp.editor;
}));

// \0wp-global:wp.privateApis
var require__wp_global_wp = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = window.wp.privateApis;
}));

// routes/lock-unlock/index.ts
var import__wp_global_wp = require__wp_global_wp$5();
var import__wp_global_wp$1 = require__wp_global_wp$4();
var import__wp_global_wp$2 = require__wp_global_wp$3();
var import__wp_global_wp$3 = require__wp_global_wp$2();
var import__wp_global_wp$4 = require__wp_global_wp$1();
var import__wp_global_wp$5 = require__wp_global_wp();
const { lock, unlock } = (0, import__wp_global_wp$5.__dangerousOptInToUnstableAPIsOnlyForCoreModules)("I acknowledge private features are not for use in themes or plugins and doing so will break in the next version of WordPress.", "@wordpress/routes");

// routes/media-editor/route.ts
/**
* The stage only renders a form, so it requests the `form` of the entity view
* configuration alone. Must match the fields the stage requests, so both
* resolve under the same cache key.
*/
const VIEW_CONFIG_FIELDS = "form";
function getAttachmentId(id) {
	const attachmentId = parseInt(id, 10);
	if (Number.isNaN(attachmentId) || attachmentId <= 0) throw notFound();
	return attachmentId;
}
function getAttachmentTitle(attachment) {
	const title = typeof attachment.title === "string" ? attachment.title : attachment.title?.rendered || attachment.title?.raw;
	return title ? (0, import__wp_global_wp$2.decodeEntities)(title) : (0, import__wp_global_wp$3.__)("Edit media");
}
/**
* Route configuration for the dedicated media editor screen.
*/
const route = {
	beforeLoad: async ({ params }) => {
		if (!window?.__experimentalMediaEditor) throw notFound();
		const attachmentId = getAttachmentId(params.id);
		try {
			if (!await (0, import__wp_global_wp$1.resolveSelect)(import__wp_global_wp.store).getEntityRecord("postType", "attachment", attachmentId)) throw notFound();
		} catch {
			throw notFound();
		}
	},
	loader: async () => {
		await Promise.all([unlock((0, import__wp_global_wp$1.resolveSelect)(import__wp_global_wp$4.store)).getEntityFields("postType", "attachment").catch(() => {}), unlock((0, import__wp_global_wp$1.resolveSelect)(import__wp_global_wp.store)).getViewConfig("postType", "attachment", { fields: VIEW_CONFIG_FIELDS }).catch(() => {})]);
	},
	title: async ({ params }) => {
		const attachmentId = getAttachmentId(params.id);
		const attachment = await (0, import__wp_global_wp$1.resolveSelect)(import__wp_global_wp.store).getEntityRecord("postType", "attachment", attachmentId);
		return attachment ? getAttachmentTitle(attachment) : (0, import__wp_global_wp$3.__)("Edit media");
	}
};

export { route };