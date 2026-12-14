(function(exports) {

"use strict";
// \0rolldown/runtime.js
	var __create = Object.create;
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __getProtoOf = Object.getPrototypeOf;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod, mod.exports), cb = null), mod.exports);
	var __exportAll = (all, flags) => {
		let target = Object.setPrototypeOf({}, null);
		for (var name in all) {
			__defProp(target, name, {
				get: all[name],
				enumerable: true
			});
		}
		if (!(flags & 1)) {
			__defProp(target, Symbol.toStringTag, { value: "Module" });
		}
		return flags & 2 ? target : Object.preventExtensions(target);
	};
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) {
				if (!__hasOwnProp.call(to, key) && key !== except) {
					desc = __getOwnPropDesc(from, key);
					__defProp(to, key, {
						get: desc && desc.get && !desc.configurable ? desc.get : () => from[key],
						enumerable: !desc || desc.enumerable
					});
				}
			}
		}
		return to;
	};
	var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", {
		value: mod,
		enumerable: true
	}) : target, mod));

// \0wp-global:wp.data
	var require__wp_global_wp$1 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		module.exports = window.wp.data;
	}));

// \0wp-global:wp.deprecated
	var require__wp_global_wp = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		module.exports = window.wp.deprecated;
	}));

// packages/reusable-blocks/build-module/store/actions.mjs
	var import__wp_global_wp = require__wp_global_wp$1();
	var actions_exports = /* @__PURE__ */ __exportAll({
		__experimentalConvertBlockToStatic: () => __experimentalConvertBlockToStatic,
		__experimentalConvertBlocksToReusable: () => __experimentalConvertBlocksToReusable,
		__experimentalDeleteReusableBlock: () => __experimentalDeleteReusableBlock,
		__experimentalSetEditingReusableBlock: () => __experimentalSetEditingReusableBlock
	}, 1);
	var import__wp_global_wp$1 = /* @__PURE__ */ __toESM(require__wp_global_wp(), 1);
	/**
	* Returns a no-op thunk. This package is deprecated and converting reusable
	* blocks is now handled elsewhere, but the action remains for backward
	* compatibility.
	*/
	const __experimentalConvertBlockToStatic = () => () => {
		(0, import__wp_global_wp$1.default)("wp.data.dispatch( 'core/reusable-blocks' ).__experimentalConvertBlockToStatic", { since: "7.1" });
	};
	/**
	* Returns a no-op thunk. This package is deprecated and converting blocks into
	* patterns is now handled elsewhere, but the action remains for backward
	* compatibility.
	*/
	const __experimentalConvertBlocksToReusable = () => async () => {
		(0, import__wp_global_wp$1.default)("wp.data.dispatch( 'core/reusable-blocks' ).__experimentalConvertBlocksToReusable", { since: "7.1" });
	};
	/**
	* Returns a no-op thunk. This package is deprecated and deleting reusable
	* blocks is now handled elsewhere, but the action remains for backward
	* compatibility.
	*/
	const __experimentalDeleteReusableBlock = () => async () => {
		(0, import__wp_global_wp$1.default)("wp.data.dispatch( 'core/reusable-blocks' ).__experimentalDeleteReusableBlock", { since: "7.1" });
	};
	/**
	* Returns a no-op action object. This package is deprecated and tracking the
	* editing state of reusable blocks is no longer handled here, but the action
	* remains for backward compatibility.
	*
	* @param {string}  clientId  The clientID of the reusable block to target.
	* @param {boolean} isEditing Whether the block should be in editing state.
	*
	* @return {Object} Action object.
	*/
	function __experimentalSetEditingReusableBlock(clientId, isEditing) {
		(0, import__wp_global_wp$1.default)("wp.data.dispatch( 'core/reusable-blocks' ).__experimentalSetEditingReusableBlock", { since: "7.1" });
		return {
			type: "SET_EDITING_REUSABLE_BLOCK",
			clientId,
			isEditing
		};
	}

// packages/reusable-blocks/build-module/store/reducer.mjs
/**
	* Deprecated reusable blocks store state kept only so the
	* `core/reusable-blocks` store can still be registered for backward
	* compatibility.
	*/
	const DEFAULT_STATE = { isEditingReusableBlock: {} };
	/**
	* Reducer that preserves the default state without responding to actions.
	*
	* @param {Object} state Current state.
	*
	* @return {Object} Current state.
	*/
	function reducer(state = DEFAULT_STATE) {
		return state;
	}

// packages/reusable-blocks/build-module/store/selectors.mjs
	var selectors_exports = /* @__PURE__ */ __exportAll({ __experimentalIsEditingReusableBlock: () => __experimentalIsEditingReusableBlock }, 1);
	/**
	* Returns false because the deprecated reusable blocks package no longer tracks
	* editing state.
	*
	* @return {boolean} Whether the reusable block is in the editing state.
	*/
	function __experimentalIsEditingReusableBlock() {
		(0, import__wp_global_wp$1.default)("wp.data.select( 'core/reusable-blocks' ).__experimentalIsEditingReusableBlock", { since: "7.1" });
		return false;
	}

// packages/reusable-blocks/build-module/store/index.mjs
/**
	* Store definition for the reusable blocks namespace.
	*
	* @see https://github.com/WordPress/gutenberg/blob/HEAD/packages/data/README.md#createReduxStore
	*
	* @type {Object}
	*/
	const store = (0, import__wp_global_wp.createReduxStore)("core/reusable-blocks", {
		actions: actions_exports,
		reducer,
		selectors: selectors_exports
	});
	(0, import__wp_global_wp.register)(store);

// packages/reusable-blocks/build-module/components/reusable-blocks-menu-items/index.mjs
/**
	* Deprecated no-op ReusableBlocksMenuItems component.
	*
	* @return {null} Nothing.
	*/
	function ReusableBlocksMenuItems() {
		(0, import__wp_global_wp$1.default)("wp.reusableBlocks.ReusableBlocksMenuItems", { since: "7.1" });
		return null;
	}

exports.ReusableBlocksMenuItems = ReusableBlocksMenuItems;
exports.store = store;
Object.defineProperty(exports, '__esModule', { value: true });
(window.wp ||= {}).reusableBlocks = exports;
return exports;
})({});
//# sourceMappingURL=index.js.map