// \0rolldown/runtime.js
var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod, mod.exports), cb = null), mod.exports);

// \0wp-global:wp.data
var require__wp_global_wp$7 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = window.wp.data;
}));

// \0wp-global:wp.i18n
var require__wp_global_wp$6 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = window.wp.i18n;
}));

// \0wp-global:wp.notices
var require__wp_global_wp$5 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = window.wp.notices;
}));

// \0wp-global:wp.element
var require__wp_global_wp$4 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = window.wp.element;
}));

// \0wp-global:wp.blocks
var require__wp_global_wp$3 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = window.wp.blocks;
}));

// \0wp-global:wp.patterns
var require__wp_global_wp$2 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = window.wp.patterns;
}));

// \0wp-global:wp.privateApis
var require__wp_global_wp$1 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = window.wp.privateApis;
}));

// packages/core-actions/build-module/lock-unlock.mjs
var import__wp_global_wp = require__wp_global_wp$7();
var import__wp_global_wp$6 = require__wp_global_wp$6();
var import__wp_global_wp$1 = require__wp_global_wp$5();
var import__wp_global_wp$2 = require__wp_global_wp$4();
var import__wp_global_wp$3 = require__wp_global_wp$3();
var import__wp_global_wp$4 = require__wp_global_wp$2();
var import__wp_global_wp$7 = require__wp_global_wp$1();
const { lock, unlock } = (0, import__wp_global_wp$7.__dangerousOptInToUnstableAPIsOnlyForCoreModules)("I acknowledge private features are not for use in themes or plugins and doing so will break in the next version of WordPress.", "@wordpress/core-actions");

// \0wp-global:wp.htmlEntities
var require__wp_global_wp = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = window.wp.htmlEntities;
}));

// packages/core-actions/build-module/shared/utils.mjs
var import__wp_global_wp$5 = require__wp_global_wp();
function getItemTitle(item, fallback = (0, import__wp_global_wp$6.__)("(no title)")) {
	let title = "";
	if (typeof item.title === "string") title = (0, import__wp_global_wp$5.decodeEntities)(item.title);
	else if (item.title && "rendered" in item.title) title = (0, import__wp_global_wp$5.decodeEntities)(item.title.rendered);
	else if (item.title && "raw" in item.title) title = (0, import__wp_global_wp$5.decodeEntities)(item.title.raw);
	return title || fallback;
}

// \0wp-global:ReactJSXRuntime
var require__wp_global_ReactJSXRuntime = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = window.ReactJSXRuntime;
}));

// packages/core-actions/build-module/wp_template_part/duplicate-template-part/action.mjs
var import__wp_global_ReactJSXRuntime = require__wp_global_ReactJSXRuntime();
const { CreateTemplatePartModalContents } = unlock(import__wp_global_wp$4.privateApis);
/**
* This action is used to duplicate a template part.
*/
const duplicateTemplatePart = {
	isEligible: (item) => item.type === "wp_template_part",
	RenderModal: ({ items, closeModal }) => {
		const [item] = items;
		const blocks = (0, import__wp_global_wp$2.useMemo)(() => {
			return item.blocks ?? (0, import__wp_global_wp$3.parse)(typeof item.content === "string" ? item.content : item.content.raw, { __unstableSkipMigrationLogs: true });
		}, [item.content, item.blocks]);
		const { createSuccessNotice } = (0, import__wp_global_wp.useDispatch)(import__wp_global_wp$1.store);
		function onTemplatePartSuccess(templatePart) {
			createSuccessNotice((0, import__wp_global_wp$6.sprintf)(
				/** translators: %s: The new template part's title e.g. 'Call to action (copy)'. */
				(0, import__wp_global_wp$6._x)("\"%s\" duplicated.", "template part"),
				getItemTitle(templatePart)
			), {
				type: "snackbar",
				id: "edit-site-patterns-success"
			});
			closeModal?.();
		}
		return /* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsx)(CreateTemplatePartModalContents, {
			blocks,
			defaultArea: item.area,
			defaultTitle: (0, import__wp_global_wp$6.sprintf)(
				/** translators: %s: Existing template part title */
				(0, import__wp_global_wp$6._x)("%s (Copy)", "template part"),
				getItemTitle(item)
			),
			onCreate: onTemplatePartSuccess,
			onError: closeModal,
			confirmLabel: (0, import__wp_global_wp$6._x)("Duplicate", "action label"),
			closeModal: closeModal ?? (() => {})
		});
	}
};

// packages/core-actions/build-module/wp_template_part/index.mjs
const actions = { "duplicate-template-part": duplicateTemplatePart };

export { actions as default };
//# sourceMappingURL=wp_template_part.js.map