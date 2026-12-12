(function(exports, _wordpress_blocks, _wordpress_data, _wordpress_deprecated, _wordpress_element, _wordpress_block_library, _wordpress_core_data, _wordpress_widgets, _wordpress_preferences, _wordpress_api_fetch, _wordpress_i18n, _wordpress_notices, _wordpress_block_editor, _wordpress_private_apis, _wordpress_compose, _wordpress_hooks, react_jsx_runtime, _wordpress_media_utils, _wordpress_primitives, _wordpress_components, _wordpress_plugins, _wordpress_theme, _wordpress_a11y, react, _wordpress_patterns, _wordpress_keyboard_shortcuts, _wordpress_keycodes, _wordpress_url, _wordpress_dom, _wordpress_viewport, react_dom) {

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

_wordpress_deprecated = __toESM(_wordpress_deprecated, 1);
_wordpress_api_fetch = __toESM(_wordpress_api_fetch, 1);
react = __toESM(react, 1);
react_dom = __toESM(react_dom, 1);

// packages/edit-widgets/build-module/store/reducer.mjs
/**
	* Controls the open state of the widget areas.
	*
	* @param state  Redux state.
	* @param action Redux action.
	*
	* @return Updated state.
	*/
	function widgetAreasOpenState(state = {}, action) {
		const { type } = action;
		switch (type) {
			case "SET_WIDGET_AREAS_OPEN_STATE": return action.widgetAreasOpenState;
			case "SET_IS_WIDGET_AREA_OPEN": {
				const { clientId, isOpen } = action;
				return {
					...state,
					[clientId]: isOpen
				};
			}
			default: return state;
		}
	}
	/**
	* Reducer to set the block inserter panel open or closed.
	*
	* Note: this reducer interacts with the list view panel reducer
	* to make sure that only one of the two panels is open at the same time.
	*
	* @param state  Current state.
	* @param action Dispatched action.
	*/
	function blockInserterPanel(state = false, action) {
		switch (action.type) {
			case "SET_IS_LIST_VIEW_OPENED": return action.isOpen ? false : state;
			case "SET_IS_INSERTER_OPENED": return action.value;
		}
		return state;
	}
	/**
	* Reducer to set the list view panel open or closed.
	*
	* Note: this reducer interacts with the inserter panel reducer
	* to make sure that only one of the two panels is open at the same time.
	*
	* @param state  Current state.
	* @param action Dispatched action.
	*/
	function listViewPanel(state = false, action) {
		switch (action.type) {
			case "SET_IS_INSERTER_OPENED": return action.value ? false : state;
			case "SET_IS_LIST_VIEW_OPENED": return action.isOpen;
		}
		return state;
	}
	/**
	* This reducer does nothing aside initializing a ref to the list view toggle.
	* We will have a unique ref per "editor" instance.
	*
	* @param state
	* @return Reference to the list view toggle button.
	*/
	function listViewToggleRef(state = { current: null }) {
		return state;
	}
	/**
	* This reducer does nothing aside initializing a ref to the inserter sidebar toggle.
	* We will have a unique ref per "editor" instance.
	*
	* @param state
	* @return Reference to the inserter sidebar toggle button.
	*/
	function inserterSidebarToggleRef(state = { current: null }) {
		return state;
	}
	/**
	* Widget saving lock.
	*
	* When widget saving is locked, the widget cannot be updated.
	*
	* @param state  Current state.
	* @param action Dispatched action.
	*
	* @return Updated state.
	*/
	function widgetSavingLock(state = {}, action) {
		switch (action.type) {
			case "LOCK_WIDGET_SAVING": return {
				...state,
				[action.lockName]: true
			};
			case "UNLOCK_WIDGET_SAVING": {
				const { [action.lockName]: removedLockName, ...restState } = state;
				return restState;
			}
		}
		return state;
	}
	var reducer_default$1 = (0, _wordpress_data.combineReducers)({
		blockInserterPanel,
		inserterSidebarToggleRef,
		listViewPanel,
		listViewToggleRef,
		widgetAreasOpenState,
		widgetSavingLock
	});

// packages/interface/build-module/store/deprecated.mjs
	function normalizeComplementaryAreaScope(scope) {
		if (["core/edit-post", "core/edit-site"].includes(scope)) {
			(0, _wordpress_deprecated.default)(`${scope} interface scope`, {
				alternative: "core interface scope",
				hint: "core/edit-post and core/edit-site are merging.",
				version: "6.6"
			});
			return "core";
		}
		return scope;
	}
	function normalizeComplementaryAreaName(scope, name) {
		if (scope === "core" && name === "edit-site/template") {
			(0, _wordpress_deprecated.default)(`edit-site/template sidebar`, {
				alternative: "edit-post/document",
				version: "6.6"
			});
			return "edit-post/document";
		}
		if (scope === "core" && name === "edit-site/block-inspector") {
			(0, _wordpress_deprecated.default)(`edit-site/block-inspector sidebar`, {
				alternative: "edit-post/block",
				version: "6.6"
			});
			return "edit-post/block";
		}
		return name;
	}

// packages/interface/build-module/store/actions.mjs
	var actions_exports$1 = /* @__PURE__ */ __exportAll({
		closeModal: () => closeModal,
		disableComplementaryArea: () => disableComplementaryArea,
		enableComplementaryArea: () => enableComplementaryArea,
		openModal: () => openModal,
		pinItem: () => pinItem,
		setDefaultComplementaryArea: () => setDefaultComplementaryArea,
		setFeatureDefaults: () => setFeatureDefaults,
		setFeatureValue: () => setFeatureValue,
		toggleFeature: () => toggleFeature,
		unpinItem: () => unpinItem
	}, 1);
	/**
	* Set a default complementary area.
	*
	* @param scope Complementary area scope.
	* @param area  Area identifier.
	*
	* @return Action object.
	*/
	const setDefaultComplementaryArea = (scope, area) => {
		scope = normalizeComplementaryAreaScope(scope);
		area = normalizeComplementaryAreaName(scope, area);
		return {
			type: "SET_DEFAULT_COMPLEMENTARY_AREA",
			scope,
			area
		};
	};
	/**
	* Enable the complementary area.
	*
	* @param scope Complementary area scope.
	* @param area  Area identifier.
	*/
	const enableComplementaryArea = (scope, area) => ({ registry, dispatch }) => {
		if (!area) return;
		scope = normalizeComplementaryAreaScope(scope);
		area = normalizeComplementaryAreaName(scope, area);
		if (!registry.select(_wordpress_preferences.store).get(scope, "isComplementaryAreaVisible")) registry.dispatch(_wordpress_preferences.store).set(scope, "isComplementaryAreaVisible", true);
		dispatch({
			type: "ENABLE_COMPLEMENTARY_AREA",
			scope,
			area
		});
	};
	/**
	* Disable the complementary area.
	*
	* @param scope Complementary area scope.
	*/
	const disableComplementaryArea = (scope) => ({ registry }) => {
		scope = normalizeComplementaryAreaScope(scope);
		if (registry.select(_wordpress_preferences.store).get(scope, "isComplementaryAreaVisible")) registry.dispatch(_wordpress_preferences.store).set(scope, "isComplementaryAreaVisible", false);
	};
	/**
	* Pins an item.
	*
	* @param scope Item scope.
	* @param item  Item identifier.
	*
	* @return Action object.
	*/
	const pinItem = (scope, item) => ({ registry }) => {
		if (!item) return;
		scope = normalizeComplementaryAreaScope(scope);
		item = normalizeComplementaryAreaName(scope, item);
		const pinnedItems = registry.select(_wordpress_preferences.store).get(scope, "pinnedItems");
		if (pinnedItems?.[item] === true) return;
		registry.dispatch(_wordpress_preferences.store).set(scope, "pinnedItems", {
			...pinnedItems,
			[item]: true
		});
	};
	/**
	* Unpins an item.
	*
	* @param scope Item scope.
	* @param item  Item identifier.
	*/
	const unpinItem = (scope, item) => ({ registry }) => {
		if (!item) return;
		scope = normalizeComplementaryAreaScope(scope);
		item = normalizeComplementaryAreaName(scope, item);
		const pinnedItems = registry.select(_wordpress_preferences.store).get(scope, "pinnedItems");
		registry.dispatch(_wordpress_preferences.store).set(scope, "pinnedItems", {
			...pinnedItems,
			[item]: false
		});
	};
	/**
	* Returns an action object used in signalling that a feature should be toggled.
	*
	* @param scope       The feature scope (e.g. core/edit-post).
	* @param featureName The feature name.
	*/
	function toggleFeature(scope, featureName) {
		return function({ registry }) {
			(0, _wordpress_deprecated.default)(`dispatch( 'core/interface' ).toggleFeature`, {
				since: "6.0",
				alternative: `dispatch( 'core/preferences' ).toggle`
			});
			registry.dispatch(_wordpress_preferences.store).toggle(scope, featureName);
		};
	}
	/**
	* Returns an action object used in signalling that a feature should be set to
	* a true or false value
	*
	* @param scope       The feature scope (e.g. core/edit-post).
	* @param featureName The feature name.
	* @param value       The value to set.
	*
	* @return Action object.
	*/
	function setFeatureValue(scope, featureName, value) {
		return function({ registry }) {
			(0, _wordpress_deprecated.default)(`dispatch( 'core/interface' ).setFeatureValue`, {
				since: "6.0",
				alternative: `dispatch( 'core/preferences' ).set`
			});
			registry.dispatch(_wordpress_preferences.store).set(scope, featureName, !!value);
		};
	}
	/**
	* Returns an action object used in signalling that defaults should be set for features.
	*
	* @param scope    The feature scope (e.g. core/edit-post).
	* @param defaults A key/value map of feature names to values.
	*
	* @return Action object.
	*/
	function setFeatureDefaults(scope, defaults) {
		return function({ registry }) {
			(0, _wordpress_deprecated.default)(`dispatch( 'core/interface' ).setFeatureDefaults`, {
				since: "6.0",
				alternative: `dispatch( 'core/preferences' ).setDefaults`
			});
			registry.dispatch(_wordpress_preferences.store).setDefaults(scope, defaults);
		};
	}
	/**
	* Returns an action object used in signalling that the user opened a modal.
	*
	* @param name A string that uniquely identifies the modal.
	*
	* @return Action object.
	*/
	function openModal(name) {
		return {
			type: "OPEN_MODAL",
			name
		};
	}
	/**
	* Returns an action object signalling that the user closed a modal.
	*
	* @return Action object.
	*/
	function closeModal() {
		return { type: "CLOSE_MODAL" };
	}

// packages/interface/build-module/store/selectors.mjs
	var selectors_exports$1 = /* @__PURE__ */ __exportAll({
		getActiveComplementaryArea: () => getActiveComplementaryArea,
		isComplementaryAreaLoading: () => isComplementaryAreaLoading,
		isFeatureActive: () => isFeatureActive,
		isItemPinned: () => isItemPinned,
		isModalActive: () => isModalActive
	}, 1);
	/**
	* Returns the complementary area that is active in a given scope.
	*
	* @param state Global application state.
	* @param scope Item scope.
	*
	* @return The complementary area that is active in the given scope.
	*/
	const getActiveComplementaryArea = (0, _wordpress_data.createRegistrySelector)((select) => (state, scope) => {
		scope = normalizeComplementaryAreaScope(scope);
		const isComplementaryAreaVisible = select(_wordpress_preferences.store).get(scope, "isComplementaryAreaVisible");
		if (isComplementaryAreaVisible === void 0) return;
		if (isComplementaryAreaVisible === false) return null;
		return state?.complementaryAreas?.[scope];
	});
	const isComplementaryAreaLoading = (0, _wordpress_data.createRegistrySelector)((select) => (state, scope) => {
		scope = normalizeComplementaryAreaScope(scope);
		const isVisible = select(_wordpress_preferences.store).get(scope, "isComplementaryAreaVisible");
		const identifier = state?.complementaryAreas?.[scope];
		return isVisible && identifier === void 0;
	});
	/**
	* Returns a boolean indicating if an item is pinned or not.
	*
	* @param state Global application state.
	* @param scope Scope.
	* @param item  Item to check.
	*
	* @return True if the item is pinned and false otherwise.
	*/
	const isItemPinned = (0, _wordpress_data.createRegistrySelector)((select) => (state, scope, item) => {
		scope = normalizeComplementaryAreaScope(scope);
		item = normalizeComplementaryAreaName(scope, item);
		return select(_wordpress_preferences.store).get(scope, "pinnedItems")?.[item] ?? true;
	});
	/**
	* Returns a boolean indicating whether a feature is active for a particular
	* scope.
	*
	* @param state       The store state.
	* @param scope       The scope of the feature (e.g. core/edit-post).
	* @param featureName The name of the feature.
	*
	* @return Is the feature enabled?
	*/
	const isFeatureActive = (0, _wordpress_data.createRegistrySelector)((select) => (state, scope, featureName) => {
		(0, _wordpress_deprecated.default)(`select( 'core/interface' ).isFeatureActive( scope, featureName )`, {
			since: "6.0",
			alternative: `select( 'core/preferences' ).get( scope, featureName )`
		});
		return !!select(_wordpress_preferences.store).get(scope, featureName);
	});
	/**
	* Returns true if a modal is active, or false otherwise.
	*
	* @param state     Global application state.
	* @param modalName A string that uniquely identifies the modal.
	*
	* @return Whether the modal is active.
	*/
	function isModalActive(state, modalName) {
		return state.activeModal === modalName;
	}

// packages/interface/build-module/store/reducer.mjs
	function complementaryAreas(state = {}, action) {
		switch (action.type) {
			case "SET_DEFAULT_COMPLEMENTARY_AREA": {
				const { scope, area } = action;
				if (state[scope]) return state;
				return {
					...state,
					[scope]: area
				};
			}
			case "ENABLE_COMPLEMENTARY_AREA": {
				const { scope, area } = action;
				return {
					...state,
					[scope]: area
				};
			}
		}
		return state;
	}
	/**
	* Reducer for storing the name of the open modal, or null if no modal is open.
	*
	* @param state  Previous state.
	* @param action Action object containing the `name` of the modal
	*
	* @return Updated state
	*/
	function activeModal(state = null, action) {
		switch (action.type) {
			case "OPEN_MODAL": return action.name;
			case "CLOSE_MODAL": return null;
		}
		return state;
	}
	var reducer_default = (0, _wordpress_data.combineReducers)({
		complementaryAreas,
		activeModal
	});

// packages/interface/build-module/store/constants.mjs
/**
	* The identifier for the data store.
	*/
	const STORE_NAME$1 = "core/interface";

// packages/interface/build-module/store/index.mjs
/**
	* Store definition for the interface namespace.
	*
	* @see https://github.com/WordPress/gutenberg/blob/HEAD/packages/data/README.md#createReduxStore
	*/
	const store$18 = (0, _wordpress_data.createReduxStore)(STORE_NAME$1, {
		reducer: reducer_default,
		actions: actions_exports$1,
		selectors: selectors_exports$1
	});
	(0, _wordpress_data.register)(store$18);

// node_modules/.store/clsx@2.1.1-XOLP1vUL9vEGfpiXm37fAw/node_modules/clsx/dist/clsx.mjs
	function r(e) {
		var t, f, n = "";
		if ("string" == typeof e || "number" == typeof e) n += e;
		else if ("object" == typeof e) if (Array.isArray(e)) {
			var o = e.length;
			for (t = 0; t < o; t++) e[t] && (f = r(e[t])) && (n && (n += " "), n += f);
		} else for (f in e) e[f] && (n && (n += " "), n += f);
		return n;
	}
	function clsx() {
		for (var e, t, f = 0, n = "", o = arguments.length; f < o; f++) (e = arguments[f]) && (t = r(e)) && (n && (n += " "), n += t);
		return n;
	}

// packages/icons/build-module/library/caution.mjs
	var caution_default = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_primitives.SVG, {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 24 24",
		style: { fill: "none" },
		stroke: "currentColor",
		strokeWidth: "1.5",
		children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_primitives.Path, {
			d: "M12 8L12 13M12 14.5L12 16M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",
			strokeLinejoin: "round"
		})
	});

// packages/icons/build-module/library/check.mjs
	var check_default = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_primitives.SVG, {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 24 24",
		style: { fill: "none" },
		stroke: "currentColor",
		strokeWidth: "1.5",
		children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_primitives.Path, { d: "M7 12L10 15L17 8" })
	});

// packages/icons/build-module/library/chevron-down.mjs
	var chevron_down_default = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_primitives.SVG, {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 24 24",
		style: { fill: "none" },
		stroke: "currentColor",
		strokeWidth: "1.5",
		children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_primitives.Path, { d: "M7 11L12 15L17 11" })
	});

// packages/icons/build-module/library/close-small.mjs
	var close_small_default = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_primitives.SVG, {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 24 24",
		style: { fill: "none" },
		stroke: "currentColor",
		strokeWidth: "1.5",
		children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_primitives.Path, { d: "M7.75 16.25L16.25 7.75M16.25 16.25L7.75 7.75" })
	});

// packages/icons/build-module/library/drawer-left.mjs
	var drawer_left_default = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_primitives.SVG, {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 24 24",
		style: { fill: "none" },
		stroke: "currentColor",
		strokeWidth: "1.5",
		children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_primitives.Path, { d: "M9.75 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25H9.75M9.75 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V18C19.25 18.6904 18.6904 19.25 18 19.25H9.75M9.75 4.75V19.25" })
	});

// packages/icons/build-module/library/drawer-right.mjs
	var drawer_right_default = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_primitives.SVG, {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 24 24",
		style: { fill: "none" },
		stroke: "currentColor",
		strokeWidth: "1.5",
		children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_primitives.Path, { d: "M14.25 19.25L18 19.25C18.6904 19.25 19.25 18.6904 19.25 18L19.25 6C19.25 5.30964 18.6904 4.75 18 4.75L14.25 4.75M14.25 19.25L6 19.25C5.30964 19.25 4.75 18.6904 4.75 18L4.75 6C4.75 5.30964 5.30965 4.75 6 4.75L14.25 4.75M14.25 19.25L14.25 4.75" })
	});

// packages/icons/build-module/library/error.mjs
	var error_default = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_primitives.SVG, {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 24 24",
		style: { fill: "none" },
		stroke: "currentColor",
		strokeWidth: "1.5",
		children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_primitives.Path, { d: "M12 9L12 14M12 15.5V17M11.1284 5.04947L3.83827 18.0097C3.46331 18.6763 3.94502 19.5 4.70985 19.5H19.2902C20.055 19.5 20.5367 18.6763 20.1617 18.0097L12.8716 5.04947C12.4893 4.36982 11.5107 4.36982 11.1284 5.04947Z" })
	});

// packages/icons/build-module/library/info.mjs
	var info_default = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_primitives.SVG, {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 24 24",
		style: { fill: "none" },
		stroke: "currentColor",
		strokeWidth: "1.5",
		children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_primitives.Path, {
			d: "M12 16V11M12 9.5V8M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",
			strokeLinejoin: "round"
		})
	});

// packages/icons/build-module/library/layout.mjs
	var layout_default = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_primitives.SVG, {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 24 24",
		style: { fill: "none" },
		stroke: "currentColor",
		strokeWidth: "1.5",
		children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_primitives.Path, { d: "M9.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V9.75M9.75 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V9.75M9.75 19.25V9.75M19.25 9.75V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V9.75M19.25 9.75H9.75M9.75 9.75H4.75" })
	});

// packages/icons/build-module/library/list-view.mjs
	var list_view_default = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_primitives.SVG, {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 24 24",
		style: { fill: "none" },
		stroke: "currentColor",
		strokeWidth: "1.5",
		children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_primitives.Path, {
			d: "M10 17.5H21M6.5 12H17.5M3 6.5H14",
			strokeLinejoin: "round"
		})
	});

// packages/icons/build-module/library/more-vertical.mjs
	var more_vertical_default = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_wordpress_primitives.SVG, {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 24 24",
		style: { fill: "none" },
		stroke: "currentColor",
		strokeWidth: "1.5",
		children: [
			/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_primitives.Path, {
				d: "M11.75 18.25L12.25 18.25L12.25 17.75L11.75 17.75L11.75 18.25Z",
				fill: "currentColor",
				stroke: "none"
			}),
			/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_primitives.Path, {
				d: "M11.75 12.25L12.25 12.25L12.25 11.75L11.75 11.75L11.75 12.25Z",
				fill: "currentColor",
				stroke: "none"
			}),
			/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_primitives.Path, {
				d: "M11.75 6.25L12.25 6.25L12.25 5.75L11.75 5.75L11.75 6.25Z",
				fill: "currentColor",
				stroke: "none"
			}),
			/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_primitives.Path, { d: "M11.75 18.25L12.25 18.25L12.25 17.75L11.75 17.75L11.75 18.25Z" }),
			/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_primitives.Path, { d: "M11.75 12.25L12.25 12.25L12.25 11.75L11.75 11.75L11.75 12.25Z" }),
			/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_primitives.Path, { d: "M11.75 6.25L12.25 6.25L12.25 5.75L11.75 5.75L11.75 6.25Z" })
		]
	});

// packages/icons/build-module/library/plus.mjs
	var plus_default = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_primitives.SVG, {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 24 24",
		style: { fill: "none" },
		stroke: "currentColor",
		strokeWidth: "1.5",
		children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_primitives.Path, {
			d: "M12 18V6M18 12H6",
			strokeLinecap: "square"
		})
	});

// packages/icons/build-module/library/published.mjs
	var published_default = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_wordpress_primitives.SVG, {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 24 24",
		style: { fill: "none" },
		stroke: "currentColor",
		strokeWidth: "1.5",
		children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_primitives.Path, {
			d: "M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",
			strokeLinejoin: "round"
		}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_primitives.Path, { d: "M9 12L11 14L15 10" })]
	});

// packages/icons/build-module/library/redo.mjs
	var redo_default$1 = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_primitives.SVG, {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 24 24",
		style: { fill: "none" },
		stroke: "currentColor",
		strokeWidth: "1.5",
		children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_primitives.Path, { d: "M15 15L18.5 11L15 7M18.5 11H8C5 11 4.75 13.8 4.75 17" })
	});

// packages/icons/build-module/library/star-empty.mjs
	var star_empty_default = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_primitives.SVG, {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 24 24",
		style: { fill: "none" },
		stroke: "currentColor",
		strokeWidth: "1.5",
		children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_primitives.Path, { d: "M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z" })
	});

// packages/icons/build-module/library/star-filled.mjs
	var star_filled_default = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_primitives.SVG, {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 24 24",
		style: { fill: "none" },
		stroke: "currentColor",
		strokeWidth: "1.5",
		children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_primitives.Path, {
			d: "M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z",
			fill: "currentColor"
		})
	});

// packages/icons/build-module/library/undo.mjs
	var undo_default$1 = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_primitives.SVG, {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 24 24",
		style: { fill: "none" },
		stroke: "currentColor",
		strokeWidth: "1.5",
		children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_primitives.Path, { d: "M8.25 15L4.75 11L8.25 7M4.75 11H15.25C18.25 11 18.5 13.8 18.5 17" })
	});

// packages/interface/build-module/components/complementary-area-toggle/index.mjs
/**
	* Whether the role supports checked state.
	*
	* @see https://www.w3.org/TR/wai-aria-1.1/#aria-checked
	* @param role Role.
	* @return Whether the role supports checked state.
	*/
	function roleSupportsCheckedState(role) {
		return [
			"checkbox",
			"option",
			"radio",
			"switch",
			"menuitemcheckbox",
			"menuitemradio",
			"treeitem"
		].includes(role);
	}
	function ComplementaryAreaToggle({ as = _wordpress_components.Button, scope, identifier: identifierProp, icon: iconProp, selectedIcon, name, shortcut, ...props }) {
		const ComponentToUse = as;
		const context = (0, _wordpress_plugins.usePluginContext)();
		const icon = iconProp || context.icon;
		const identifier = identifierProp || `${context.name}/${name}`;
		const isSelected = (0, _wordpress_data.useSelect)((select) => select(store$18).getActiveComplementaryArea(scope) === identifier, [identifier, scope]);
		const { enableComplementaryArea, disableComplementaryArea } = (0, _wordpress_data.useDispatch)(store$18);
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ComponentToUse, {
			icon: selectedIcon && isSelected ? selectedIcon : icon,
			"aria-controls": identifier.replace("/", ":"),
			"aria-checked": roleSupportsCheckedState(props.role) ? isSelected : void 0,
			onClick: () => {
				if (isSelected) disableComplementaryArea(scope);
				else enableComplementaryArea(scope, identifier);
			},
			shortcut,
			...props
		});
	}

// packages/interface/build-module/components/complementary-area-header/index.mjs
	const ComplementaryAreaHeader = ({ children, className, toggleButtonProps }) => {
		const toggleButton = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ComplementaryAreaToggle, {
			icon: close_small_default,
			...toggleButtonProps
		});
		return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			className: clsx("components-panel__header", "interface-complementary-area-header", className),
			tabIndex: -1,
			children: [children, toggleButton]
		});
	};

// packages/interface/build-module/components/action-item/index.mjs
	function ActionItemSlot({ name, as: Component = _wordpress_components.MenuGroup, fillProps = {}, children, ...props }) {
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_components.Slot, {
			name,
			fillProps,
			children: (fills) => {
				const items = _wordpress_element.Children.toArray(fills);
				if (!items.length) return null;
				if (typeof children === "function") return children(items);
				return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Component, {
					...props,
					children: items
				});
			}
		});
	}
	function ActionItem({ name, as, onClick, ...props }) {
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_components.Fill, {
			name,
			children: ({ as: slotAs = _wordpress_components.MenuItem, onClick: slotOnClick }) => {
				const Component = as ?? slotAs;
				const handlers = [onClick, slotOnClick].filter(Boolean);
				return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Component, {
					onClick: handlers.length ? (...args) => handlers.forEach((handler) => handler(...args)) : void 0,
					...props
				});
			}
		});
	}
	ActionItem.Slot = ActionItemSlot;

// packages/interface/build-module/components/complementary-area-more-menu-item/index.mjs
	const menuItems = (0, _wordpress_compose.observableMap)();
	function useHasComplementaryAreaMenuItem(scope, target) {
		return !!(0, _wordpress_compose.useObservableValue)(menuItems, `${scope}/${target}`);
	}
	function DefaultComplementaryAreaMoreMenuItem({ scope, target, ...props }) {
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ComplementaryAreaToggle, {
			as: (toggleProps) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ActionItem, {
				name: `${scope}/plugin-more-menu`,
				...toggleProps
			}),
			role: "menuitemcheckbox",
			name: target,
			scope,
			...props
		});
	}

// packages/interface/build-module/components/pinned-items/index.mjs
	function PinnedItems({ scope, ...props }) {
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_components.Fill, {
			name: `PinnedItems/${scope}`,
			...props
		});
	}
	function PinnedItemsSlot({ scope, className, ...props }) {
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_components.Slot, {
			name: `PinnedItems/${scope}`,
			...props,
			children: (fills) => fills?.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: clsx(className, "interface-pinned-items"),
				children: fills
			})
		});
	}
	PinnedItems.Slot = PinnedItemsSlot;

// packages/interface/build-module/components/complementary-area/index.mjs
	const ANIMATION_DURATION$1 = .3;
	function ComplementaryAreaSlot({ scope, ...props }) {
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_components.Slot, {
			name: `ComplementaryArea/${scope}`,
			...props
		});
	}
	const variants = {
		open: { width: "auto" },
		closed: (transition) => ({
			width: 0,
			transition
		})
	};
	/**
	* Renders the complementary area container, replacing the default `div` with
	* the element given via the `render` prop.
	*
	* `className` and `style` are composed rather than overwritten, since the
	* container is also the scroll container for the sidebar.
	*
	* @param [render] Replacement element.
	* @param props    Props for the container.
	*/
	function renderContainer(render, props) {
		if ((0, _wordpress_element.isValidElement)(render)) return (0, _wordpress_element.cloneElement)(render, {
			...props,
			className: clsx(render.props.className, props.className),
			style: {
				...render.props.style,
				...props.style
			}
		});
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { ...props });
	}
	function ComplementaryAreaFill({ activeArea, isActive, scope, children, className, id, render }) {
		const disableMotion = (0, _wordpress_compose.useReducedMotion)();
		const isMobileViewport = (0, _wordpress_compose.useViewportMatch)("medium", "<");
		const previousActiveArea = (0, _wordpress_compose.usePrevious)(activeArea);
		const transition = {
			type: "tween",
			duration: disableMotion || isMobileViewport || !!previousActiveArea && !!activeArea && activeArea !== previousActiveArea ? 0 : ANIMATION_DURATION$1,
			ease: [
				.6,
				0,
				.4,
				1
			]
		};
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_components.Fill, {
			name: `ComplementaryArea/${scope}`,
			children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_components.__unstableAnimatePresence, {
				initial: false,
				custom: transition,
				children: isActive && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_components.__unstableMotion.div, {
					variants,
					initial: "closed",
					animate: "open",
					exit: "closed",
					transition,
					className: "interface-complementary-area__fill",
					children: renderContainer(render, {
						id,
						className,
						children
					})
				})
			})
		});
	}
	function useAdjustComplementaryListener(scope, identifier, activeArea, isActive, isSmall) {
		const previousIsSmallRef = (0, _wordpress_element.useRef)(false);
		const shouldOpenWhenNotSmallRef = (0, _wordpress_element.useRef)(false);
		const { enableComplementaryArea, disableComplementaryArea } = (0, _wordpress_data.useDispatch)(store$18);
		(0, _wordpress_element.useEffect)(() => {
			if (isActive && isSmall && !previousIsSmallRef.current) {
				disableComplementaryArea(scope);
				shouldOpenWhenNotSmallRef.current = true;
			} else if (shouldOpenWhenNotSmallRef.current && !isSmall && previousIsSmallRef.current) {
				shouldOpenWhenNotSmallRef.current = false;
				enableComplementaryArea(scope, identifier);
			} else if (shouldOpenWhenNotSmallRef.current && activeArea && activeArea !== identifier) shouldOpenWhenNotSmallRef.current = false;
			if (isSmall !== previousIsSmallRef.current) previousIsSmallRef.current = isSmall;
		}, [
			isActive,
			isSmall,
			scope,
			identifier,
			activeArea,
			disableComplementaryArea,
			enableComplementaryArea
		]);
	}
	function ComplementaryArea({ children, className, closeLabel = (0, _wordpress_i18n.__)("Close plugin"), identifier: identifierProp, header, headerClassName, icon: iconProp, isPinnable = true, panelClassName, render, scope, name, title, toggleShortcut, isActiveByDefault }) {
		const context = (0, _wordpress_plugins.usePluginContext)();
		const icon = iconProp || context.icon;
		const identifier = identifierProp || `${context.name}/${name}`;
		const [isReady, setIsReady] = (0, _wordpress_element.useState)(false);
		const { isLoading, isActive, isPinned, activeArea, isSmall, isLarge, showIconLabels } = (0, _wordpress_data.useSelect)((select) => {
			const { getActiveComplementaryArea, isComplementaryAreaLoading, isItemPinned } = select(store$18);
			const { get } = select(_wordpress_preferences.store);
			const _activeArea = getActiveComplementaryArea(scope);
			return {
				isLoading: isComplementaryAreaLoading(scope),
				isActive: _activeArea === identifier,
				isPinned: isItemPinned(scope, identifier),
				activeArea: _activeArea,
				isSmall: select(_wordpress_viewport.store).isViewportMatch("< medium"),
				isLarge: select(_wordpress_viewport.store).isViewportMatch("large"),
				showIconLabels: get("core", "showIconLabels")
			};
		}, [identifier, scope]);
		const hasMenuItem = useHasComplementaryAreaMenuItem(scope, name);
		const isMobileViewport = (0, _wordpress_compose.useViewportMatch)("medium", "<");
		useAdjustComplementaryListener(scope, identifier, activeArea, isActive, isSmall);
		const { enableComplementaryArea, disableComplementaryArea, pinItem, unpinItem } = (0, _wordpress_data.useDispatch)(store$18);
		(0, _wordpress_element.useEffect)(() => {
			if (isActiveByDefault && activeArea === void 0 && !isSmall) enableComplementaryArea(scope, identifier);
			else if (activeArea === void 0 && isSmall) disableComplementaryArea(scope);
			setIsReady(true);
		}, [
			activeArea,
			isActiveByDefault,
			scope,
			identifier,
			isSmall,
			enableComplementaryArea,
			disableComplementaryArea
		]);
		if (!isReady) return;
		return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
			isPinnable && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PinnedItems, {
				scope,
				children: isPinned && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ComplementaryAreaToggle, {
					scope,
					identifier,
					isPressed: isActive && (!showIconLabels || isLarge),
					"aria-expanded": isActive,
					"aria-disabled": isLoading,
					label: title,
					icon: showIconLabels ? check_default : icon,
					showTooltip: !showIconLabels,
					variant: showIconLabels ? "tertiary" : void 0,
					size: "compact",
					shortcut: toggleShortcut
				})
			}),
			name && isPinnable && !hasMenuItem && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DefaultComplementaryAreaMoreMenuItem, {
				target: name,
				scope,
				icon,
				identifier,
				children: title
			}),
			/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(ComplementaryAreaFill, {
				activeArea,
				isActive,
				className: clsx("interface-complementary-area", className),
				scope,
				id: identifier.replace("/", ":"),
				render,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ComplementaryAreaHeader, {
					className: headerClassName,
					toggleButtonProps: {
						label: closeLabel,
						size: "compact",
						shortcut: toggleShortcut,
						scope,
						identifier
					},
					children: header || /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", {
						className: "interface-complementary-area-header__title",
						children: title
					}), isPinnable && !isMobileViewport && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_components.Button, {
						className: "interface-complementary-area__pin-unpin-item",
						icon: isPinned ? star_filled_default : star_empty_default,
						label: isPinned ? (0, _wordpress_i18n.__)("Unpin from toolbar") : (0, _wordpress_i18n.__)("Pin to toolbar"),
						onClick: () => (isPinned ? unpinItem : pinItem)(scope, identifier),
						isPressed: isPinned,
						size: "compact"
					})] })
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_components.Panel, {
					className: panelClassName,
					children
				})]
			})
		] });
	}
	ComplementaryArea.Slot = ComplementaryAreaSlot;

// node_modules/.store/@base-ui/utils@0.5.0--7My7Lubseca8je9LSEweA/node_modules/@base-ui/utils/useRefWithInit.mjs
	const UNINITIALIZED = {};
	/**
	* A React.useRef() that is initialized with a function. Note that it accepts an optional
	* initialization argument, so the initialization function doesn't need to be an inline closure.
	*
	* @usage
	*   const ref = useRefWithInit(sortColumns, columns)
	*/
	function useRefWithInit(init, initArg) {
		const ref = react.useRef(UNINITIALIZED);
		if (ref.current === UNINITIALIZED) ref.current = init(initArg);
		return ref;
	}

// node_modules/.store/@base-ui/utils@0.5.0--7My7Lubseca8je9LSEweA/node_modules/@base-ui/utils/useMergedRefs.mjs
/**
	* Merges refs into a single memoized callback ref or `null`.
	* This makes sure multiple refs are updated together and have the same value.
	*
	* This function accepts up to four refs. If you need to merge more, or have an unspecified number of refs to merge,
	* use `useMergedRefsN` instead.
	*/
	function useMergedRefs(a, b, c, d) {
		const forkRef = useRefWithInit(createForkRef).current;
		if (didChange(forkRef, a, b, c, d)) update(forkRef, [
			a,
			b,
			c,
			d
		]);
		return forkRef.callback;
	}
	/**
	* Merges an array of refs into a single memoized callback ref or `null`.
	*
	* If you need to merge a fixed number (up to four) of refs, use `useMergedRefs` instead for better performance.
	*/
	function useMergedRefsN(refs) {
		const forkRef = useRefWithInit(createForkRef).current;
		if (didChangeN(forkRef, refs)) update(forkRef, refs);
		return forkRef.callback;
	}
	function createForkRef() {
		return {
			callback: null,
			cleanup: null,
			refs: []
		};
	}
	function didChange(forkRef, a, b, c, d) {
		return forkRef.refs[0] !== a || forkRef.refs[1] !== b || forkRef.refs[2] !== c || forkRef.refs[3] !== d;
	}
	function didChangeN(forkRef, newRefs) {
		return forkRef.refs.length !== newRefs.length || forkRef.refs.some((ref, index) => ref !== newRefs[index]);
	}
	function update(forkRef, refs) {
		forkRef.refs = refs;
		if (refs.every((ref) => ref == null)) {
			forkRef.callback = null;
			return;
		}
		forkRef.callback = (instance) => {
			if (forkRef.cleanup) {
				forkRef.cleanup();
				forkRef.cleanup = null;
			}
			if (instance != null) {
				const cleanupCallbacks = Array(refs.length).fill(null);
				for (let i = 0; i < refs.length; i += 1) {
					const ref = refs[i];
					if (ref == null) continue;
					switch (typeof ref) {
						case "function": {
							const refCleanup = ref(instance);
							if (typeof refCleanup === "function") cleanupCallbacks[i] = refCleanup;
							break;
						}
						case "object": ref.current = instance;
					}
				}
				forkRef.cleanup = () => {
					for (let i = 0; i < refs.length; i += 1) {
						const ref = refs[i];
						if (ref == null) continue;
						switch (typeof ref) {
							case "function": {
								const cleanupCallback = cleanupCallbacks[i];
								if (typeof cleanupCallback === "function") cleanupCallback();
								else ref(null);
								break;
							}
							case "object": ref.current = null;
						}
					}
				};
			}
		};
	}

// node_modules/.store/@base-ui/utils@0.5.0--7My7Lubseca8je9LSEweA/node_modules/@base-ui/utils/reactVersion.mjs
	const majorVersion = parseInt(react.version, 10);
	function isReactVersionAtLeast(reactVersionToCheck) {
		return majorVersion >= reactVersionToCheck;
	}

// node_modules/.store/@base-ui/utils@0.5.0--7My7Lubseca8je9LSEweA/node_modules/@base-ui/utils/getReactElementRef.mjs
/**
	* Extracts the `ref` from a React element, handling different React versions.
	*/
	function getReactElementRef(element) {
		if (!/*#__PURE__*/ react.isValidElement(element)) return null;
		const reactElement = element;
		const propsWithRef = reactElement.props;
		return (isReactVersionAtLeast(19) ? propsWithRef?.ref : reactElement.ref) ?? null;
	}

// node_modules/.store/@base-ui/utils@0.5.0--7My7Lubseca8je9LSEweA/node_modules/@base-ui/utils/mergeObjects.mjs
	function mergeObjects(a, b) {
		if (a && !b) return a;
		if (!a && b) return b;
		if (a || b) return {
			...a,
			...b
		};
	}

// node_modules/.store/@base-ui/utils@0.5.0--7My7Lubseca8je9LSEweA/node_modules/@base-ui/utils/createLogOnce.mjs
	let loggedMessages;
	loggedMessages = /* @__PURE__ */ new Set();
	/** Creates a dev-only logger that writes each unique message to `console[severity]` once. */
	function createLogOnce(severity, prefix) {
		return function logOnce(...messages) {
			{
				const message = messages.join(" ");
				const output = prefix ? `${prefix}: ${message}` : message;
				const key = `${severity}:${output}`;
				if (!loggedMessages.has(key)) {
					loggedMessages.add(key);
					if (severity === "warn") console.warn(output);
					else console.error(output);
				}
			}
		};
	}

// node_modules/.store/@base-ui/utils@0.5.0--7My7Lubseca8je9LSEweA/node_modules/@base-ui/utils/warn.mjs
	const warn = createLogOnce("warn", "Base UI");

// node_modules/.store/@base-ui/utils@0.5.0--7My7Lubseca8je9LSEweA/node_modules/@base-ui/utils/empty.mjs
	function NOOP() {}
	const EMPTY_ARRAY$1 = Object.freeze([]);
	const EMPTY_OBJECT = Object.freeze({});

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/internals/getStateAttributesProps.mjs
	function getStateAttributesProps(state, customMapping) {
		const props = {};
		for (const key in state) {
			const value = state[key];
			if (customMapping?.hasOwnProperty(key)) {
				const customProps = customMapping[key](value);
				if (customProps != null) Object.assign(props, customProps);
				continue;
			}
			if (value === true) props[`data-${key.toLowerCase()}`] = "";
			else if (value) props[`data-${key.toLowerCase()}`] = value.toString();
		}
		return props;
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/utils/resolveClassName.mjs
/**
	* If the provided className is a string, it will be returned as is.
	* Otherwise, the function will call the className function with the state as the first argument.
	*
	* @param className
	* @param state
	*/
	function resolveClassName(className, state) {
		return typeof className === "function" ? className(state) : className;
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/utils/resolveStyle.mjs
/**
	* If the provided style is an object, it will be returned as is.
	* Otherwise, the function will call the style function with the state as the first argument.
	*
	* @param style
	* @param state
	*/
	function resolveStyle(style, state) {
		return typeof style === "function" ? style(state) : style;
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/merge-props/mergeProps.mjs
	const EMPTY_PROPS = {};
	/**
	* Merges multiple sets of React props. It follows the Object.assign pattern where the rightmost object's fields overwrite
	* the conflicting ones from others. This doesn't apply to event handlers, `className` and `style` props.
	*
	* Event handlers are merged and called in right-to-left order (rightmost handler executes first, leftmost last).
	* For React synthetic events, the rightmost handler can prevent prior (left-positioned) handlers from executing
	* by calling `event.preventBaseUIHandler()`. For non-synthetic events (custom events with primitive/object values),
	* all handlers always execute without prevention capability.
	*
	* The `className` prop is merged by concatenating classes in right-to-left order (rightmost class appears first in the string).
	* The `style` prop is merged with rightmost styles overwriting the prior ones.
	*
	* Props can either be provided as objects or as functions that take the previous props as an argument.
	* The function will receive the merged props up to that point (going from left to right):
	* so in the case of `(obj1, obj2, fn, obj3)`, `fn` will receive the merged props of `obj1` and `obj2`.
	* The function is responsible for chaining event handlers if needed (that is, we don't run the merge logic).
	*
	* Event handlers returned by the functions are not automatically prevented when `preventBaseUIHandler` is called.
	* They must check `event.baseUIHandlerPrevented` themselves and bail out if it's true.
	*
	* @important **`ref` is not merged.**
	* @param a Props object to merge.
	* @param b Props object to merge. The function will overwrite conflicting props from `a`.
	* @param c Props object to merge. The function will overwrite conflicting props from previous parameters.
	* @param d Props object to merge. The function will overwrite conflicting props from previous parameters.
	* @param e Props object to merge. The function will overwrite conflicting props from previous parameters.
	* @returns The merged props.
	* @public
	*/
	function mergeProps(a, b, c, d, e) {
		if (!c && !d && !e && !a) return createInitialMergedProps(b);
		let merged = createInitialMergedProps(a);
		if (b) merged = mergeInto(merged, b);
		if (c) merged = mergeInto(merged, c);
		if (d) merged = mergeInto(merged, d);
		if (e) merged = mergeInto(merged, e);
		return merged;
	}
	/**
	* Merges an arbitrary number of React props using the same logic as {@link mergeProps}.
	* This function accepts an array of props instead of individual arguments.
	*
	* This has slightly lower performance than {@link mergeProps} due to accepting an array
	* instead of a fixed number of arguments. Prefer {@link mergeProps} when merging 5 or
	* fewer prop sets for better performance.
	*
	* @param props Array of props to merge.
	* @returns The merged props.
	* @see mergeProps
	* @public
	*/
	function mergePropsN(props) {
		if (props.length === 0) return EMPTY_PROPS;
		if (props.length === 1) return createInitialMergedProps(props[0]);
		let merged = createInitialMergedProps(props[0]);
		for (let i = 1; i < props.length; i += 1) merged = mergeInto(merged, props[i]);
		return merged;
	}
	function createInitialMergedProps(inputProps) {
		if (isPropsGetter(inputProps)) return { ...inputProps(EMPTY_PROPS) };
		return copyInitialProps(inputProps);
	}
	function mergeInto(merged, inputProps) {
		if (isPropsGetter(inputProps)) return inputProps(merged);
		return mutablyMergeInto(merged, inputProps);
	}
	function copyInitialProps(inputProps) {
		const copiedProps = { ...inputProps };
		for (const propName in copiedProps) {
			const propValue = copiedProps[propName];
			if (isEventHandler(propName, propValue)) copiedProps[propName] = wrapEventHandler(propValue);
		}
		return copiedProps;
	}
	/**
	* Merges two sets of props. In case of conflicts, the external props take precedence.
	*/
	function mutablyMergeInto(mergedProps, externalProps) {
		if (!externalProps) return mergedProps;
		for (const propName in externalProps) {
			const externalPropValue = externalProps[propName];
			switch (propName) {
				case "style":
					mergedProps[propName] = mergeObjects(mergedProps.style, externalPropValue);
					break;
				case "className":
					mergedProps[propName] = mergeClassNames(mergedProps.className, externalPropValue);
					break;
				default: if (isEventHandler(propName, externalPropValue)) mergedProps[propName] = mergeEventHandlers(mergedProps[propName], externalPropValue);
				else mergedProps[propName] = externalPropValue;
			}
		}
		return mergedProps;
	}
	function isEventHandler(key, value) {
		const code0 = key.charCodeAt(0);
		const code1 = key.charCodeAt(1);
		const code2 = key.charCodeAt(2);
		return code0 === 111 && code1 === 110 && code2 >= 65 && code2 <= 90 && (typeof value === "function" || typeof value === "undefined");
	}
	function isPropsGetter(inputProps) {
		return typeof inputProps === "function";
	}
	function mergeEventHandlers(ourHandler, theirHandler) {
		if (!theirHandler) return ourHandler;
		if (!ourHandler) return wrapEventHandler(theirHandler);
		return (...args) => {
			const event = args[0];
			if (isSyntheticEvent(event)) {
				const baseUIEvent = event;
				makeEventPreventable(baseUIEvent);
				const result = theirHandler(...args);
				if (!baseUIEvent.baseUIHandlerPrevented) ourHandler?.(...args);
				return result;
			}
			const result = theirHandler(...args);
			ourHandler?.(...args);
			return result;
		};
	}
	function wrapEventHandler(handler) {
		if (!handler) return handler;
		return (...args) => {
			const event = args[0];
			if (isSyntheticEvent(event)) makeEventPreventable(event);
			return handler(...args);
		};
	}
	function makeEventPreventable(event) {
		event.preventBaseUIHandler = () => {
			event.baseUIHandlerPrevented = true;
		};
		return event;
	}
	function mergeClassNames(ourClassName, theirClassName) {
		if (theirClassName) {
			if (ourClassName) return theirClassName + " " + ourClassName;
			return theirClassName;
		}
		return ourClassName;
	}
	function isSyntheticEvent(event) {
		return event != null && typeof event === "object" && "nativeEvent" in event;
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/internals/useRenderElement.mjs
/**
	* Renders a Base UI element.
	*
	* @param element The default HTML element to render. Can be overridden by the `render` prop.
	* @param componentProps An object containing the `render` and `className` props to be used for element customization. Other props are ignored.
	* @param params Additional parameters for rendering the element.
	*/
	function useRenderElement(element, componentProps, params = {}) {
		let renderProp = componentProps.render;
		if (params.enabled !== false) renderProp = unwrapLazyRenderProp(renderProp);
		const outProps = useRenderElementProps(componentProps, params, renderProp);
		if (params.enabled === false) return null;
		const state = params.state ?? EMPTY_OBJECT;
		return evaluateRenderProp(element, renderProp, outProps, state);
	}
	/**
	* Computes render element final props.
	*/
	function useRenderElementProps(componentProps, params, renderProp) {
		const { className: classNameProp, style: styleProp } = componentProps;
		const { state = EMPTY_OBJECT, ref, props, stateAttributesMapping, enabled = true } = params;
		const className = enabled ? resolveClassName(classNameProp, state) : void 0;
		const style = enabled ? resolveStyle(styleProp, state) : void 0;
		const stateProps = enabled ? getStateAttributesProps(state, stateAttributesMapping) : EMPTY_OBJECT;
		const resolvedProps = enabled && props ? resolveRenderFunctionProps(props) : void 0;
		const outProps = enabled ? mergeObjects(stateProps, resolvedProps) ?? {} : EMPTY_OBJECT;
		if (typeof document !== "undefined") {
			if (!enabled) useMergedRefs(null, null);
			else if (Array.isArray(ref)) outProps.ref = useMergedRefsN([
				outProps.ref,
				getReactElementRef(renderProp),
				...ref
			]);
			else outProps.ref = useMergedRefs(outProps.ref, getReactElementRef(renderProp), ref);
		}
		if (!enabled) return EMPTY_OBJECT;
		if (className !== void 0) outProps.className = mergeClassNames(outProps.className, className);
		if (style !== void 0) outProps.style = mergeObjects(outProps.style, style);
		return outProps;
	}
	function resolveRenderFunctionProps(props) {
		if (Array.isArray(props)) return mergePropsN(props);
		return mergeProps(void 0, props);
	}
	const REACT_LAZY_TYPE = Symbol.for("react.lazy");
	const COMPONENT_IDENTIFIER_PATTERN = /^[A-Z][A-Za-z0-9$]*$/;
	const LOWERCASE_CHARACTER_PATTERN = /[a-z]/;
	function unwrapLazyRenderProp(render) {
		if (render?.$$typeof !== REACT_LAZY_TYPE) return render;
		const unwrapped = react.Children.toArray(render)[0];
		return /*#__PURE__*/ react.isValidElement(unwrapped) ? unwrapped : render;
	}
	function evaluateRenderProp(element, render, props, state) {
		if (render) {
			if (typeof render === "function") {
				warnIfRenderPropLooksLikeComponent(render);
				return render(props, state);
			}
			const mergedProps = mergeProps(props, render.props);
			mergedProps.ref = props.ref;
			if (!/*#__PURE__*/ react.isValidElement(render)) throw new Error([
				"Base UI: The `render` prop was provided an invalid React element as `React.isValidElement(render)` is `false`.",
				"A valid React element must be provided to the `render` prop because it is cloned with props to replace the default element.",
				"https://base-ui.com/r/invalid-render-prop"
			].join("\n"));
			return /*#__PURE__*/ react.cloneElement(render, mergedProps);
		}
		return renderTag(element, props);
	}
	function warnIfRenderPropLooksLikeComponent(renderFn) {
		const functionName = renderFn.name;
		if (functionName.length === 0) return;
		if (!COMPONENT_IDENTIFIER_PATTERN.test(functionName)) return;
		if (!LOWERCASE_CHARACTER_PATTERN.test(functionName)) return;
		warn(`The \`render\` prop received a function named \`${functionName}\` that starts with an uppercase letter.`, "This usually means a React component was passed directly as `render={Component}`.", "Base UI calls `render` as a plain function, which can break the Rules of Hooks during reconciliation.", "If this is an intentional render callback, rename it to start with a lowercase letter.", "Use `render={<Component />}` or `render={(props) => <Component {...props} />}` instead.", "https://base-ui.com/r/invalid-render-prop");
	}
	function renderTag(Tag, props) {
		if (Tag === "button") return /*#__PURE__*/ (0, react.createElement)("button", {
			type: "button",
			...props,
			key: props.key
		});
		if (Tag === "img") return /*#__PURE__*/ (0, react.createElement)("img", {
			alt: "",
			...props,
			key: props.key
		});
		return /*#__PURE__*/ react.createElement(Tag, props);
	}

// node_modules/.store/@base-ui/utils@0.5.0--7My7Lubseca8je9LSEweA/node_modules/@base-ui/utils/safeReact.mjs
/**
	* A clone of the React namespace for reading APIs that may be missing in older
	* supported React versions. Bundlers can rewrite direct `React.someNewApi`
	* reads into named imports, which breaks React 17. Reading from this cloned
	* object keeps those lookups optional.
	*
	* @see https://github.com/mui/material-ui/issues/41190#issuecomment-2040873379
	*/
	const SafeReact = { ...react };

// node_modules/.store/@base-ui/utils@0.5.0--7My7Lubseca8je9LSEweA/node_modules/@base-ui/utils/useStableCallback.mjs
	const useInsertionEffect = SafeReact.useInsertionEffect;
	const useSafeInsertionEffect = useInsertionEffect && useInsertionEffect !== SafeReact.useLayoutEffect ? useInsertionEffect : (fn) => fn();
	/**
	* Stabilizes the function passed so it's always the same between renders.
	*
	* The function becomes non-reactive to any values it captures.
	* It can safely be passed as a dependency of `React.useMemo` and `React.useEffect` without re-triggering them if its captured values change.
	*
	* The function must only be called inside effects and event handlers, never during render (which throws an error).
	*
	* This hook is a more permissive version of React 19.2's `React.useEffectEvent` in that it can be passed through contexts and called in event handler props, not just effects.
	*/
	function useStableCallback(callback) {
		const stable = useRefWithInit(createStableCallback).current;
		stable.next = callback;
		useSafeInsertionEffect(stable.effect);
		return stable.trampoline;
	}
	function createStableCallback() {
		const stable = {
			next: void 0,
			callback: assertNotCalled,
			trampoline: (...args) => stable.callback?.(...args),
			effect: () => {
				stable.callback = stable.next;
			}
		};
		return stable;
	}
	function assertNotCalled() {
		throw new Error("Base UI: Cannot call an event handler while rendering.");
	}

// node_modules/.store/@base-ui/utils@0.5.0--7My7Lubseca8je9LSEweA/node_modules/@base-ui/utils/useIsoLayoutEffect.mjs
	const noop = () => {};
	const useIsoLayoutEffect = typeof document !== "undefined" ? react.useLayoutEffect : noop;

// node_modules/.store/@base-ui/utils@0.5.0--7My7Lubseca8je9LSEweA/node_modules/@base-ui/utils/useOnMount.mjs
/**
	* A React.useEffect equivalent that runs once, when the component is mounted.
	*/
	function useOnMount(fn) {
		react.useEffect(fn, EMPTY_ARRAY$1);
	}

// node_modules/.store/@base-ui/utils@0.5.0--7My7Lubseca8je9LSEweA/node_modules/@base-ui/utils/useAnimationFrame.mjs
/** Unlike `setTimeout`, rAF doesn't guarantee a positive integer return value, so we can't have
	* a monomorphic `uint` type with `0` meaning empty.
	* See warning note at:
	* https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame#return_value */
	const EMPTY$1 = null;
	let LAST_RAF = globalThis.requestAnimationFrame;
	var Scheduler = class {
		callbacks = [];
		callbacksCount = 0;
		nextId = 1;
		startId = 1;
		isScheduled = false;
		tick = (timestamp) => {
			this.isScheduled = false;
			const currentCallbacks = this.callbacks;
			const currentCallbacksCount = this.callbacksCount;
			this.callbacks = [];
			this.callbacksCount = 0;
			this.startId = this.nextId;
			if (currentCallbacksCount > 0) for (let i = 0; i < currentCallbacks.length; i += 1) currentCallbacks[i]?.(timestamp);
		};
		request(fn) {
			const id = this.nextId;
			this.nextId += 1;
			this.callbacks.push(fn);
			this.callbacksCount += 1;
			const didRAFChange = LAST_RAF !== requestAnimationFrame && (LAST_RAF = requestAnimationFrame, true);
			if (!this.isScheduled || didRAFChange) {
				requestAnimationFrame(this.tick);
				this.isScheduled = true;
			}
			return id;
		}
		cancel(id) {
			const index = id - this.startId;
			if (index < 0 || index >= this.callbacks.length) return;
			if (this.callbacks[index] === null) return;
			this.callbacks[index] = null;
			this.callbacksCount -= 1;
		}
	};
	let scheduler = new Scheduler();
	var AnimationFrame = class AnimationFrame {
		static create() {
			return new AnimationFrame();
		}
		static request(fn) {
			return scheduler.request(fn);
		}
		static cancel(id) {
			return scheduler.cancel(id);
		}
		currentId = EMPTY$1;
		/**
		* Executes `fn` after `delay`, clearing any previously scheduled call.
		*/
		request(fn) {
			this.cancel();
			this.currentId = scheduler.request(() => {
				this.currentId = EMPTY$1;
				fn();
			});
		}
		cancel = () => {
			if (this.currentId !== EMPTY$1) {
				scheduler.cancel(this.currentId);
				this.currentId = EMPTY$1;
			}
		};
		disposeEffect = () => {
			return this.cancel;
		};
	};
	/**
	* A `requestAnimationFrame` with automatic cleanup and guard.
	*/
	function useAnimationFrame() {
		const timeout = useRefWithInit(AnimationFrame.create).current;
		useOnMount(timeout.disposeEffect);
		return timeout;
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/utils/resolveRef.mjs
/**
	* If the provided argument is a ref object, returns its `current` value.
	* Otherwise, returns the argument itself.
	*/
	function resolveRef(maybeRef) {
		if (maybeRef == null) return maybeRef;
		return "current" in maybeRef ? maybeRef.current : maybeRef;
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/utils/getFiniteAnimations.mjs
/**
	* Excludes infinite animations, whose finished promises never resolve while they run.
	*/
	function getFiniteAnimations(element, options) {
		return element.getAnimations(options).filter((animation) => {
			const timing = animation.effect?.getTiming();
			return timing?.duration !== 1e400 && timing?.iterations !== 1e400;
		});
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/internals/TransitionStatusDataAttributes.mjs
/**
	* Present when the component begins animating in.
	*/
	const startingStyle$1 = "data-starting-style";
	/**
	* Present when the component is animating out.
	*/
	const endingStyle$1 = "data-ending-style";

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/internals/useAnimationsFinished.mjs
	let pendingCallbacks = null;
	/**
	* Runs the callback in a synchronous flush before the browser paints, so that the
	* browser doesn't paint an intermediate frame: https://github.com/mui/base-ui/issues/979
	* Callbacks that become ready within the same microtask checkpoint (e.g. multiple elements
	* whose animations finish together) are batched into a single commit:
	* https://github.com/mui/base-ui/issues/5481
	*/
	function flushBeforePaint(fn) {
		if (!pendingCallbacks) {
			const callbacks = [];
			pendingCallbacks = callbacks;
			queueMicrotask(() => {
				pendingCallbacks = null;
				react_dom.flushSync(() => {
					for (const callback of callbacks) callback();
				});
			});
		}
		pendingCallbacks.push(fn);
	}
	/**
	* Executes a function once all animations have finished on the provided element.
	* If an animation is canceled, waits for any replacement animations before executing.
	* @param elementOrRef - The element to watch for animations.
	* @param waitForStartingStyleRemoved - Whether to wait for [data-starting-style] to be removed before checking for animations.
	* @param batch - Whether completions ready in the same microtask may be coalesced into a single
	* commit. A batched callback runs before earlier callbacks' React updates have committed, so only
	* opt in when the callback doesn't read state that another completion can change.
	* @returns A function that takes a callback to execute once all animations have finished, and an optional AbortSignal to abort the callback
	*/
	function useAnimationsFinished(elementOrRef, waitForStartingStyleRemoved = false, batch = false) {
		const frame = useAnimationFrame();
		return useStableCallback((fnToExecute, signal = null) => {
			frame.cancel();
			const element = resolveRef(elementOrRef);
			if (element == null) return;
			const resolvedElement = element;
			const done = () => {
				if (!batch) {
					react_dom.flushSync(fnToExecute);
					return;
				}
				flushBeforePaint(() => {
					if (!signal?.aborted) fnToExecute();
				});
			};
			if (typeof resolvedElement.getAnimations !== "function" || globalThis.BASE_UI_ANIMATIONS_DISABLED) {
				fnToExecute();
				return;
			}
			function exec() {
				Promise.all(getFiniteAnimations(resolvedElement).map((animation) => animation.finished.then(NOOP))).then(() => {
					if (!signal?.aborted) done();
				}, () => {
					if (signal?.aborted) return;
					if (getFiniteAnimations(resolvedElement).some((animation) => animation.pending || animation.playState !== "finished")) {
						exec();
						return;
					}
					done();
				});
			}
			if (waitForStartingStyleRemoved) {
				const startingStyleAttribute = startingStyle$1;
				if (!resolvedElement.hasAttribute(startingStyleAttribute)) {
					frame.request(exec);
					return;
				}
				const attributeObserver = new MutationObserver(() => {
					if (!resolvedElement.hasAttribute(startingStyleAttribute)) {
						attributeObserver.disconnect();
						exec();
					}
				});
				attributeObserver.observe(resolvedElement, {
					attributes: true,
					attributeFilter: [startingStyleAttribute]
				});
				signal?.addEventListener("abort", () => attributeObserver.disconnect(), { once: true });
				return;
			}
			frame.request(exec);
		});
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/internals/useOpenChangeComplete.mjs
/**
	* Calls the provided function when the CSS open/close animation or transition completes.
	*/
	function useOpenChangeComplete(parameters) {
		const { enabled = true, open, ref, batch = false, onComplete: onCompleteParam } = parameters;
		const onComplete = useStableCallback(onCompleteParam);
		const runOnceAnimationsFinish = useAnimationsFinished(ref, open, batch);
		react.useEffect(() => {
			if (!enabled) return;
			const abortController = new AbortController();
			runOnceAnimationsFinish(onComplete, abortController.signal);
			return () => {
				abortController.abort();
			};
		}, [
			enabled,
			open,
			onComplete,
			runOnceAnimationsFinish
		]);
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/internals/stateAttributesMapping.mjs
	const STARTING_HOOK = { [startingStyle$1]: "" };
	const ENDING_HOOK = { [endingStyle$1]: "" };
	const transitionStatusMapping = { transitionStatus(value) {
		if (value === "starting") return STARTING_HOOK;
		if (value === "ending") return ENDING_HOOK;
		return null;
	} };

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/internals/useTransitionStatus.mjs
/**
	* Provides a status string for CSS animations.
	* @param open - a boolean that determines if the element is open.
	* @param enableIdleState - a boolean that enables the `'idle'` state between `'starting'` and `'ending'`
	* @param deferEndingState - a boolean that delays the `'ending'` state by a frame
	* @param animateInitialOpen - a boolean that makes an element which mounts already open still go
	*   through `'starting'`. Off by default so content that was open on the first render (a
	*   `defaultOpen` popup on page load, SSR'd markup) doesn't animate in.
	*/
	function useTransitionStatus(open, enableIdleState = false, deferEndingState = false, animateInitialOpen = false) {
		const [transitionStatus, setTransitionStatus] = react.useState(open && enableIdleState ? "idle" : void 0);
		const [mounted, setMounted] = react.useState(open && !animateInitialOpen);
		if (open && !mounted) {
			setMounted(true);
			setTransitionStatus("starting");
		}
		if (!open && mounted && transitionStatus !== "ending" && !deferEndingState) setTransitionStatus("ending");
		if (!open && !mounted && transitionStatus === "ending") setTransitionStatus(void 0);
		useIsoLayoutEffect(() => {
			if (!open && mounted && transitionStatus !== "ending" && deferEndingState) {
				const frame = AnimationFrame.request(() => {
					setTransitionStatus("ending");
				});
				return () => {
					AnimationFrame.cancel(frame);
				};
			}
		}, [
			open,
			mounted,
			transitionStatus,
			deferEndingState
		]);
		useIsoLayoutEffect(() => {
			if (!open || enableIdleState || transitionStatus === void 0) return;
			const frame = AnimationFrame.request(() => {
				setTransitionStatus(void 0);
			});
			return () => {
				AnimationFrame.cancel(frame);
			};
		}, [
			enableIdleState,
			open,
			transitionStatus
		]);
		useIsoLayoutEffect(() => {
			if (!open || !enableIdleState) return;
			if (open && mounted && transitionStatus !== "idle") setTransitionStatus("starting");
			const frame = AnimationFrame.request(() => {
				setTransitionStatus("idle");
			});
			return () => {
				AnimationFrame.cancel(frame);
			};
		}, [
			enableIdleState,
			open,
			mounted,
			transitionStatus
		]);
		return {
			mounted,
			setMounted,
			transitionStatus
		};
	}

// node_modules/.store/@base-ui/utils@0.5.0--7My7Lubseca8je9LSEweA/node_modules/@base-ui/utils/useTimeout.mjs
	const EMPTY = 0;
	var Timeout = class Timeout {
		static create() {
			return new Timeout();
		}
		currentId = EMPTY;
		/**
		* Executes `fn` after `delay`, clearing any previously scheduled call.
		*/
		start(delay, fn) {
			this.clear();
			this.currentId = setTimeout(() => {
				this.currentId = EMPTY;
				fn();
			}, delay);
		}
		isStarted() {
			return this.currentId !== EMPTY;
		}
		clear = () => {
			if (this.currentId !== EMPTY) {
				clearTimeout(this.currentId);
				this.currentId = EMPTY;
			}
		};
		disposeEffect = () => {
			return this.clear;
		};
	};
	/**
	* A `setTimeout` with automatic cleanup and guard.
	*/
	function useTimeout() {
		const timeout = useRefWithInit(Timeout.create).current;
		useOnMount(timeout.disposeEffect);
		return timeout;
	}

// node_modules/.store/@base-ui/utils@0.5.0--7My7Lubseca8je9LSEweA/node_modules/@base-ui/utils/error.mjs
	const error = createLogOnce("error", "Base UI");

// node_modules/.store/@base-ui/utils@0.5.0--7My7Lubseca8je9LSEweA/node_modules/@base-ui/utils/useControlled.mjs
	function useControlled({ controlled, default: defaultProp, name, state = "value" }) {
		const { current: isControlled } = react.useRef(controlled !== void 0);
		const [valueState, setValue] = react.useState(() => defaultProp);
		const value = isControlled && controlled !== void 0 ? controlled : valueState;
		{
			react.useEffect(() => {
				if (isControlled !== (controlled !== void 0)) error([
					`A component is changing the ${isControlled ? "" : "un"}controlled ${state} state of ${name} to be ${isControlled ? "un" : ""}controlled.`,
					"Elements should not switch from uncontrolled to controlled (or vice versa).",
					`Decide between using a controlled or uncontrolled ${name} element for the lifetime of the component.`,
					"The nature of the state is determined during the first render. It's considered controlled if the value is not `undefined`.",
					"More info: https://fb.me/react-controlled-components"
				].join("\n"));
			}, [
				state,
				name,
				controlled
			]);
			const { current: defaultValue } = react.useRef(defaultProp);
			react.useEffect(() => {
				if (!isControlled && serializeToDevModeString(defaultValue) !== serializeToDevModeString(defaultProp)) error([`A component is changing the default ${state} state of an uncontrolled ${name} after being initialized. To suppress this warning opt to use a controlled ${name}.`].join("\n"));
			}, [defaultProp]);
		}
		return [value, react.useCallback((newValue) => {
			if (!isControlled) setValue(newValue);
		}, [])];
	}
	function serializeToDevModeString(input) {
		let nextId = 0;
		const seen = /* @__PURE__ */ new WeakMap();
		try {
			return JSON.stringify(input, function replacer(key, value) {
				if (key === "_owner" && this != null && typeof this === "object" && "$$typeof" in this) return;
				if (typeof value === "bigint") return `__bigint__:${value}`;
				if (value !== null && typeof value === "object") {
					const id = seen.get(value);
					if (id !== void 0) return `__object__:${id}`;
					seen.set(value, nextId);
					nextId += 1;
				}
				return value;
			}) ?? `__top__:${typeof input}`;
		} catch {
			return "__unserializable__";
		}
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/internals/composite/list/CompositeListContext.mjs
	const CompositeListContext = /*#__PURE__*/ react.createContext({
		register: () => {},
		unregister: () => {},
		subscribeMapChange: () => () => {},
		nextIndexRef: { current: 0 }
	});
	CompositeListContext.displayName = "CompositeListContext";
	function useCompositeListContext() {
		return react.useContext(CompositeListContext);
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/internals/composite/list/CompositeList.mjs
/**
	* Provides context for a list of items in a composite component.
	*/
	function CompositeList(props) {
		const { children, elementsRef, labelsRef, onMapChange: onMapChangeProp } = props;
		const onMapChange = useStableCallback(onMapChangeProp);
		const [, setMapTick] = react.useState(0);
		const listeners = useRefWithInit(createListeners).current;
		const map = useRefWithInit(createMap).current;
		const nextIndexRef = react.useRef(0);
		const isDirtyRef = react.useRef(true);
		const itemsRef = react.useRef(null);
		const mutationObserverRef = react.useRef(null);
		const scheduleMapUpdate = useStableCallback(() => {
			if (isDirtyRef.current) return;
			isDirtyRef.current = true;
			setMapTick((tick) => tick + 1);
		});
		const register = useStableCallback((node, registration) => {
			map.set(node, registration);
			scheduleMapUpdate();
		});
		const unregister = useStableCallback((node) => {
			map.delete(node);
			scheduleMapUpdate();
		});
		const syncRefs = useStableCallback((items) => {
			const nextMap = /* @__PURE__ */ new Map();
			elementsRef.current.length = 0;
			if (labelsRef) labelsRef.current.length = 0;
			items.forEach((item) => {
				nextMap.set(item.element, {
					...item.registration.metadata ?? {},
					index: item.index
				});
				elementsRef.current[item.index] = item.element;
				if (labelsRef) labelsRef.current[item.index] = item.registration.label !== void 0 ? item.registration.label : item.registration.textRef?.current?.textContent ?? item.element.textContent;
			});
			nextIndexRef.current = elementsRef.current.length;
			return nextMap;
		});
		function observe(sortedNodes) {
			mutationObserverRef.current?.disconnect();
			mutationObserverRef.current = null;
			if (typeof MutationObserver !== "function" || sortedNodes.length < 2) return;
			const mutationObserver = new MutationObserver((entries) => {
				if (!hasMovedNode(entries)) return;
				let previousConnectedNode = null;
				for (const node of sortedNodes) {
					if (!node.isConnected) continue;
					if (previousConnectedNode && sortByDocumentPosition(previousConnectedNode, node) > 0) {
						mutationObserver.disconnect();
						scheduleMapUpdate();
						return;
					}
					previousConnectedNode = node;
				}
			});
			mutationObserverRef.current = mutationObserver;
			const roots = /* @__PURE__ */ new Set();
			for (let i = 1; i < sortedNodes.length; i += 1) {
				const root = getCommonAncestor(sortedNodes[i - 1], sortedNodes[i]);
				if (root) roots.add(root);
			}
			roots.forEach((root) => mutationObserver.observe(root, { childList: true }));
		}
		const flush = useStableCallback(() => {
			const [items, automaticNodes] = getCompositeListSnapshot(map);
			const nextMap = syncRefs(items);
			const previousItems = itemsRef.current;
			const changed = !previousItems || previousItems.length !== items.length || items.some((item, index) => {
				const previousItem = previousItems[index];
				return item.index !== previousItem.index || item.element !== previousItem.element || item.registration.index !== previousItem.registration.index || item.registration.metadata !== previousItem.registration.metadata;
			});
			observe(automaticNodes);
			itemsRef.current = items;
			isDirtyRef.current = false;
			if (!changed) return;
			listeners.forEach((listener) => listener(nextMap));
			onMapChange(nextMap);
		});
		useIsoLayoutEffect(() => {
			if (!isDirtyRef.current && itemsRef.current) syncRefs(itemsRef.current);
			return () => {
				elementsRef.current = [];
				if (labelsRef) labelsRef.current = [];
			};
		}, [
			elementsRef,
			labelsRef,
			syncRefs
		]);
		useIsoLayoutEffect(() => {
			if (isDirtyRef.current) flush();
		});
		useIsoLayoutEffect(() => {
			return () => {
				mutationObserverRef.current?.disconnect();
				isDirtyRef.current = true;
			};
		}, []);
		const subscribeMapChange = useStableCallback((fn) => {
			listeners.add(fn);
			return () => {
				listeners.delete(fn);
			};
		});
		const contextValue = react.useMemo(() => ({
			register,
			unregister,
			subscribeMapChange,
			nextIndexRef
		}), [
			register,
			unregister,
			subscribeMapChange,
			nextIndexRef
		]);
		return /*#__PURE__*/ (0, react_jsx_runtime.jsx)(CompositeListContext.Provider, {
			value: contextValue,
			children
		});
	}
	function createMap() {
		return /* @__PURE__ */ new Map();
	}
	function createListeners() {
		return /* @__PURE__ */ new Set();
	}
	function getCompositeListSnapshot(map) {
		const reservedIndices = /* @__PURE__ */ new Set();
		const items = [];
		const automaticItems = [];
		map.forEach((registration, node) => {
			if (!node.isConnected) return;
			const index = registration.index;
			const item = {
				index: index ?? -1,
				element: node,
				registration
			};
			if (index === null) automaticItems.push(item);
			else if (index >= 0) {
				reservedIndices.add(index);
				items.push(item);
			}
		});
		let nextAutomaticIndex = 0;
		automaticItems.sort((a, b) => sortByDocumentPosition(a.element, b.element));
		automaticItems.forEach((item) => {
			while (reservedIndices.has(nextAutomaticIndex)) nextAutomaticIndex += 1;
			item.index = nextAutomaticIndex;
			items.push(item);
			nextAutomaticIndex += 1;
		});
		if (reservedIndices.size > 0) items.sort((a, b) => a.index - b.index);
		return [items, automaticItems.map((item) => item.element)];
	}
	function getCommonAncestor(firstNode, lastNode) {
		let ancestor = firstNode.parentElement;
		while (ancestor && !ancestor.contains(lastNode)) ancestor = ancestor.parentElement;
		return ancestor;
	}
	function hasMovedNode(entries) {
		for (const entry of entries) for (let i = 0; i < entry.removedNodes.length; i += 1) if (entry.removedNodes[i].isConnected) return true;
		return false;
	}
	function sortByDocumentPosition(a, b) {
		if (a.nextElementSibling === b) return -1;
		if (b.nextElementSibling === a) return 1;
		return a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
	}

// node_modules/.store/@base-ui/utils@0.5.0--7My7Lubseca8je9LSEweA/node_modules/@base-ui/utils/useForcedRerendering.mjs
/**
	* Returns a function that forces a rerender.
	*/
	function useForcedRerendering() {
		const [, setState] = react.useState({});
		return react.useCallback(() => {
			setState({});
		}, []);
	}

// node_modules/.store/@base-ui/utils@0.5.0--7My7Lubseca8je9LSEweA/node_modules/@base-ui/utils/useId.mjs
	let globalId = 0;
	function useGlobalId(idOverride, prefix = "mui") {
		const defaultId = react.useRef(void 0);
		const forceRerender = useForcedRerendering();
		const id = idOverride ?? defaultId.current;
		react.useEffect(() => {
			if (defaultId.current == null) {
				globalId += 1;
				defaultId.current = `${prefix}-${globalId}`;
				if (idOverride == null) forceRerender();
			}
		}, [
			idOverride,
			prefix,
			forceRerender
		]);
		return id;
	}
	const maybeReactUseId = SafeReact.useId;
	/**
	*
	* @example <div id={useId()} />
	* @param {string | undefined} idOverride overrides the generated id when provided
	* @param {string | undefined} prefix prefixes the generated id when provided
	* @returns {string | undefined}
	*/
	function useId$2(idOverride, prefix) {
		if (maybeReactUseId !== void 0) {
			const reactId = maybeReactUseId();
			return idOverride ?? (prefix ? `${prefix}-${reactId}` : reactId);
		}
		return useGlobalId(idOverride, prefix);
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/internals/useBaseUiId.mjs
/**
	* Wraps `useId` and prefixes generated `id`s with `base-ui-`
	* @param {string | undefined} idOverride overrides the generated id when provided
	* @returns {string | undefined}
	*/
	function useBaseUiId(idOverride) {
		return useId$2(idOverride, "base-ui");
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/internals/createBaseUIEventDetails.mjs
/**
	* Maps a change `reason` string to the corresponding native event type.
	*/
	/**
	* Details of custom change events emitted by Base UI components.
	*/
	/**
	* Details of custom generic events emitted by Base UI components.
	*/
	/** Highlight navigation uses mouse events for hover and pointer events for leaving an item. */
	/**
	* Creates a Base UI event details object with the given reason and utilities
	* for preventing Base UI's internal event handling.
	*/
	function createChangeEventDetails(reason, event, trigger, customProperties) {
		let canceled = false;
		let allowPropagation = false;
		const custom = customProperties ?? EMPTY_OBJECT;
		return {
			reason,
			event: event ?? new Event("base-ui"),
			cancel() {
				canceled = true;
			},
			allowPropagation() {
				allowPropagation = true;
			},
			get isCanceled() {
				return canceled;
			},
			get isPropagationAllowed() {
				return allowPropagation;
			},
			trigger,
			...custom
		};
	}
	function createGenericEventDetails(reason, event, customProperties) {
		const custom = customProperties ?? EMPTY_OBJECT;
		return {
			reason,
			event: event ?? new Event("base-ui"),
			...custom
		};
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/internals/reason-parts.mjs
	const none = "none";
	const triggerPress = "trigger-press";
	const triggerHover = "trigger-hover";
	const triggerFocus = "trigger-focus";
	const outsidePress = "outside-press";
	const itemPress = "item-press";
	const focusOut = "focus-out";
	const escapeKey = "escape-key";
	const listNavigation = "list-navigation";
	const keyboard = "keyboard";
	const pointer = "pointer";
	const cancelOpen = "cancel-open";
	const siblingOpen = "sibling-open";
	const imperativeAction = "imperative-action";

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/collapsible/root/useCollapsibleRoot.mjs
	function useCollapsibleRoot(parameters) {
		const { open: openParam, defaultOpen = false, onOpenChange, disabled } = parameters;
		const [open, setOpen] = useControlled({
			controlled: openParam,
			default: defaultOpen,
			name: "Collapsible",
			state: "open"
		});
		const { mounted, setMounted, transitionStatus } = useTransitionStatus(open, true, true);
		const defaultPanelId = useBaseUiId();
		const [registeredPanelId, setPanelIdState] = react.useState();
		const panelId = registeredPanelId === null ? void 0 : registeredPanelId ?? defaultPanelId;
		const handleTrigger = useStableCallback((event) => {
			const nextOpen = !open;
			const eventDetails = createChangeEventDetails(triggerPress, event.nativeEvent);
			onOpenChange(nextOpen, eventDetails);
			if (eventDetails.isCanceled) return;
			setOpen(nextOpen);
		});
		return react.useMemo(() => ({
			defaultPanelId,
			disabled,
			handleTrigger,
			mounted,
			open,
			panelId,
			setMounted,
			setOpen,
			setPanelIdState,
			transitionStatus
		}), [
			defaultPanelId,
			disabled,
			handleTrigger,
			mounted,
			open,
			panelId,
			setMounted,
			setOpen,
			setPanelIdState,
			transitionStatus
		]);
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/collapsible/root/CollapsibleRootContext.mjs
	const CollapsibleRootContext = /*#__PURE__*/ react.createContext(void 0);
	CollapsibleRootContext.displayName = "CollapsibleRootContext";
	function useCollapsibleRootContext() {
		const context = react.useContext(CollapsibleRootContext);
		if (context === void 0) throw new Error("Base UI: CollapsibleRootContext is missing. Collapsible parts must be placed within <Collapsible.Root>.");
		return context;
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/internals/composite/list/useCompositeListItem.mjs
/**
	* Used to register a list item and its index (DOM position) in the `CompositeList`.
	*/
	function useCompositeListItem(params = {}) {
		const { guess, label, metadata, textRef, index: externalIndex } = params;
		const { register, unregister, subscribeMapChange, nextIndexRef } = useCompositeListContext();
		const indexRef = react.useRef(-1);
		const [internalIndex, setInternalIndex] = react.useState(externalIndex == null && guess ? () => {
			if (indexRef.current === -1) {
				const newIndex = nextIndexRef.current;
				nextIndexRef.current += 1;
				indexRef.current = newIndex;
			}
			return indexRef.current;
		} : -1);
		const index = externalIndex ?? internalIndex;
		const componentRef = react.useRef(null);
		const ref = react.useCallback((node) => {
			const previousNode = componentRef.current;
			if (previousNode) unregister(previousNode);
			componentRef.current = node;
			if (node) register(node, {
				metadata: metadata ?? null,
				index: externalIndex ?? null,
				label,
				textRef
			});
		}, [
			externalIndex,
			register,
			unregister,
			metadata,
			label,
			textRef
		]);
		useIsoLayoutEffect(() => {
			if (externalIndex != null) return;
			return subscribeMapChange((map) => {
				const i = componentRef.current ? map.get(componentRef.current)?.index : null;
				if (i != null) setInternalIndex(i);
			});
		}, [externalIndex, subscribeMapChange]);
		return {
			ref,
			index
		};
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/collapsible/panel/CollapsiblePanelDataAttributes.mjs
/**
	* Present when the collapsible panel is open.
	*/
	const open$1 = "data-open";
	/**
	* Present when the collapsible panel is closed.
	*/
	const closed$1 = "data-closed";
	/**
	* Present when the panel begins animating in.
	*/
	const startingStyle = startingStyle$1;
	/**
	* Present when the panel is animating out.
	*/
	const endingStyle = endingStyle$1;

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/collapsible/trigger/CollapsibleTriggerDataAttributes.mjs
/**
	* Present when the collapsible panel is open.
	*/
	const panelOpen = "data-panel-open";

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/utils/collapsibleOpenStateMapping.mjs
	const PANEL_OPEN_HOOK = { [open$1]: "" };
	const PANEL_CLOSED_HOOK = { [closed$1]: "" };
	const triggerOpenStateMapping = { open(value) {
		if (value) return { [panelOpen]: "" };
		return null;
	} };
	const collapsibleOpenStateMapping = { open(value) {
		if (value) return PANEL_OPEN_HOOK;
		return PANEL_CLOSED_HOOK;
	} };

// node_modules/.store/@floating-ui/utils@0.2.12-gOxTzMf36nCrbeHpEew-rw/node_modules/@floating-ui/utils/dist/floating-ui.utils.dom.mjs
	function hasWindow() {
		return typeof window !== "undefined";
	}
	function getNodeName(node) {
		if (isNode(node)) return (node.nodeName || "").toLowerCase();
		return "#document";
	}
	function getWindow(node) {
		var _node$ownerDocument;
		return (node == null || (_node$ownerDocument = node.ownerDocument) == null ? void 0 : _node$ownerDocument.defaultView) || window;
	}
	function getDocumentElement(node) {
		var _ref;
		return (_ref = (isNode(node) ? node.ownerDocument : node.document) || window.document) == null ? void 0 : _ref.documentElement;
	}
	function isNode(value) {
		if (!hasWindow()) return false;
		return value instanceof Node || value instanceof getWindow(value).Node;
	}
	function isElement(value) {
		if (!hasWindow()) return false;
		return value instanceof Element || value instanceof getWindow(value).Element;
	}
	function isHTMLElement(value) {
		if (!hasWindow()) return false;
		return value instanceof HTMLElement || value instanceof getWindow(value).HTMLElement;
	}
	function isShadowRoot(value) {
		if (!hasWindow() || typeof ShadowRoot === "undefined") return false;
		return value instanceof ShadowRoot || value instanceof getWindow(value).ShadowRoot;
	}
	function isOverflowElement(element) {
		const { overflow, overflowX, overflowY, display } = getComputedStyle$1(element);
		return /auto|scroll|overlay|hidden|clip/.test(overflow + overflowY + overflowX) && display !== "inline" && display !== "contents";
	}
	function isTableElement(element) {
		return /^(table|td|th)$/.test(getNodeName(element));
	}
	function isTopLayer(element) {
		try {
			if (element.matches(":popover-open")) return true;
		} catch (_e) {}
		try {
			return element.matches(":modal");
		} catch (_e) {
			return false;
		}
	}
	const willChangeRe = /transform|translate|scale|rotate|perspective|filter/;
	const containRe = /paint|layout|strict|content/;
	const isNotNone = (value) => !!value && value !== "none";
	let isWebKitValue;
	function isContainingBlock(elementOrCss) {
		const css = isElement(elementOrCss) ? getComputedStyle$1(elementOrCss) : elementOrCss;
		return isNotNone(css.transform) || isNotNone(css.translate) || isNotNone(css.scale) || isNotNone(css.rotate) || isNotNone(css.perspective) || !isWebKit() && (isNotNone(css.backdropFilter) || isNotNone(css.filter)) || willChangeRe.test(css.willChange || "") || containRe.test(css.contain || "");
	}
	function getContainingBlock(element) {
		let currentNode = getParentNode(element);
		while (isHTMLElement(currentNode) && !isLastTraversableNode(currentNode)) {
			if (isContainingBlock(currentNode)) return currentNode;
			else if (isTopLayer(currentNode)) return null;
			currentNode = getParentNode(currentNode);
		}
		return null;
	}
	function isWebKit() {
		if (isWebKitValue == null) isWebKitValue = typeof CSS !== "undefined" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none");
		return isWebKitValue;
	}
	function isLastTraversableNode(node) {
		return /^(html|body|#document)$/.test(getNodeName(node));
	}
	function getComputedStyle$1(element) {
		return getWindow(element).getComputedStyle(element);
	}
	function getNodeScroll(element) {
		if (isElement(element)) return {
			scrollLeft: element.scrollLeft,
			scrollTop: element.scrollTop
		};
		return {
			scrollLeft: element.scrollX,
			scrollTop: element.scrollY
		};
	}
	function getParentNode(node) {
		if (getNodeName(node) === "html") return node;
		const result = node.assignedSlot || node.parentNode || isShadowRoot(node) && node.host || getDocumentElement(node);
		return isShadowRoot(result) ? result.host : result;
	}
	function getNearestOverflowAncestor(node) {
		const parentNode = getParentNode(node);
		if (isLastTraversableNode(parentNode)) return (node.ownerDocument || node).body;
		if (isHTMLElement(parentNode) && isOverflowElement(parentNode)) return parentNode;
		return getNearestOverflowAncestor(parentNode);
	}
	function getOverflowAncestors(node, list, traverseIframes) {
		var _node$ownerDocument2;
		if (list === void 0) list = [];
		if (traverseIframes === void 0) traverseIframes = true;
		const scrollableAncestor = getNearestOverflowAncestor(node);
		const isBody = scrollableAncestor === ((_node$ownerDocument2 = node.ownerDocument) == null ? void 0 : _node$ownerDocument2.body);
		const win = getWindow(scrollableAncestor);
		if (isBody) {
			const frameElement = getFrameElement(win);
			return list.concat(win, win.visualViewport || [], isOverflowElement(scrollableAncestor) ? scrollableAncestor : [], frameElement && traverseIframes ? getOverflowAncestors(frameElement) : []);
		} else return list.concat(scrollableAncestor, getOverflowAncestors(scrollableAncestor, [], traverseIframes));
	}
	function getFrameElement(win) {
		return win.parent && Object.getPrototypeOf(win.parent) ? win.frameElement : null;
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/internals/composite/root/CompositeRootContext.mjs
	const CompositeRootContext = /*#__PURE__*/ react.createContext(void 0);
	CompositeRootContext.displayName = "CompositeRootContext";
	function useCompositeRootContext(optional = false) {
		const context = react.useContext(CompositeRootContext);
		if (context === void 0 && !optional) throw new Error("Base UI: CompositeRootContext is missing. Composite parts must be placed within <Composite.Root>.");
		return context;
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/utils/useFocusableWhenDisabled.mjs
	function useFocusableWhenDisabled(parameters) {
		const { focusableWhenDisabled, disabled, composite = false, tabIndex: tabIndexProp = 0, isNativeButton } = parameters;
		const isFocusableComposite = composite && focusableWhenDisabled !== false;
		const isNonFocusableComposite = composite && focusableWhenDisabled === false;
		return { props: react.useMemo(() => {
			const additionalProps = { onKeyDown(event) {
				if (disabled && focusableWhenDisabled && event.key !== "Tab") event.preventDefault();
			} };
			if (!composite) {
				additionalProps.tabIndex = tabIndexProp;
				if (!isNativeButton && disabled) additionalProps.tabIndex = focusableWhenDisabled ? tabIndexProp : -1;
			}
			if (isNativeButton && (focusableWhenDisabled || isFocusableComposite) || !isNativeButton && disabled) additionalProps["aria-disabled"] = disabled;
			if (isNativeButton && (!focusableWhenDisabled || isNonFocusableComposite)) additionalProps.disabled = disabled;
			return additionalProps;
		}, [
			composite,
			disabled,
			focusableWhenDisabled,
			isFocusableComposite,
			isNonFocusableComposite,
			isNativeButton,
			tabIndexProp
		]) };
	}

// node_modules/.store/@base-ui/utils@0.5.0--7My7Lubseca8je9LSEweA/node_modules/@base-ui/utils/owner.mjs
	function ownerDocument(node) {
		return node?.ownerDocument || document;
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/utils/dispatchClickWithModifiers.mjs
/**
	* Dispatches a constructed click on the target so it carries the source event's
	* modifier state, which `click()` always reports as unpressed. Like `click()`,
	* the untrusted click still runs native activation behavior (form submission,
	* link navigation).
	* `detail` defaults to 0 and `pointerType` to `''` (the native convention for
	* keyboard-generated clicks). When the click represents a mouse gesture, pass
	* `detail: 1` and `pointerType: 'mouse'` so consumers don't classify it as a
	* keyboard activation.
	*/
	function dispatchClickWithModifiers(target, sourceEvent, { detail = 0, pointerType = "" } = {}) {
		target.dispatchEvent(new (getWindow(target)).PointerEvent("click", {
			bubbles: true,
			cancelable: true,
			composed: true,
			detail,
			pointerType,
			shiftKey: sourceEvent.shiftKey,
			ctrlKey: sourceEvent.ctrlKey,
			altKey: sourceEvent.altKey,
			metaKey: sourceEvent.metaKey
		}));
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/internals/use-button/useButton.mjs
	function useButton(parameters = {}) {
		const { disabled = false, focusableWhenDisabled, tabIndex = 0, native: isNativeButton = true, composite: compositeProp } = parameters;
		const elementRef = react.useRef(null);
		const compositeRootContext = useCompositeRootContext(true);
		const isCompositeItem = compositeProp ?? compositeRootContext !== void 0;
		const { props: focusableWhenDisabledProps } = useFocusableWhenDisabled({
			focusableWhenDisabled,
			disabled,
			composite: isCompositeItem,
			tabIndex,
			isNativeButton
		});
		react.useEffect(() => {
			if (!elementRef.current) return;
			const isButtonTag = isButtonElement(elementRef.current);
			if (isNativeButton) {
				if (!isButtonTag) {
					const ownerStackMessage = SafeReact.captureOwnerStack?.() || "";
					error(`A component that acts as a button expected a native <button> because the \`nativeButton\` prop is true. Rendering a non-<button> removes native button semantics, which can impact forms and accessibility. Use a real <button> in the \`render\` prop, or set \`nativeButton\` to \`false\`.${ownerStackMessage}`);
				}
			} else if (isButtonTag) {
				const ownerStackMessage = SafeReact.captureOwnerStack?.() || "";
				error(`A component that acts as a button expected a non-<button> because the \`nativeButton\` prop is false. Rendering a <button> keeps native behavior while Base UI applies non-native attributes and handlers, which can add unintended extra attributes (such as \`role\` or \`aria-disabled\`). Use a non-<button> in the \`render\` prop, or set \`nativeButton\` to \`true\`.${ownerStackMessage}`);
			}
		}, [isNativeButton]);
		const updateDisabled = react.useCallback(() => {
			const element = elementRef.current;
			if (!isButtonElement(element)) return;
			if (isCompositeItem && disabled && focusableWhenDisabledProps.disabled === void 0 && element.disabled) element.disabled = false;
		}, [
			disabled,
			focusableWhenDisabledProps.disabled,
			isCompositeItem
		]);
		useIsoLayoutEffect(updateDisabled, [updateDisabled]);
		return {
			getButtonProps: react.useCallback((externalProps = {}) => {
				const { onClick: externalOnClick, onMouseDown: externalOnMouseDown, onKeyUp: externalOnKeyUp, onKeyDown: externalOnKeyDown, onPointerDown: externalOnPointerDown, ...otherExternalProps } = externalProps;
				return mergeProps({
					onClick(event) {
						if (disabled) {
							event.preventDefault();
							return;
						}
						externalOnClick?.(event);
					},
					onMouseDown(event) {
						if (!disabled) externalOnMouseDown?.(event);
					},
					onKeyDown(event) {
						if (disabled) return;
						makeEventPreventable(event);
						externalOnKeyDown?.(event);
						if (event.baseUIHandlerPrevented) return;
						const isCurrentTarget = event.target === event.currentTarget;
						const currentTarget = event.currentTarget;
						const isButton = isButtonElement(currentTarget);
						const isLink = !isNativeButton && isValidLinkElement(currentTarget);
						const shouldClick = isCurrentTarget && (isNativeButton ? isButton : !isLink);
						const isEnterKey = event.key === "Enter";
						const isSpaceKey = event.key === " ";
						const role = currentTarget.getAttribute("role");
						const isTextNavigationRole = role?.startsWith("menuitem") || role === "option" || role === "gridcell";
						if (isCurrentTarget && isCompositeItem && isSpaceKey) {
							if (event.defaultPrevented && isTextNavigationRole) return;
							event.preventDefault();
							if (!isNativeButton || isButton) {
								event.preventBaseUIHandler();
								dispatchClickWithModifiers(currentTarget, event);
							}
							return;
						}
						if (!shouldClick || isNativeButton || !isSpaceKey && !isEnterKey) {
							if (isCurrentTarget && isLink && isSpaceKey) event.preventDefault();
							return;
						}
						if (event.defaultPrevented) return;
						event.preventDefault();
						if (isEnterKey) {
							event.preventBaseUIHandler();
							dispatchClickWithModifiers(currentTarget, event);
						}
					},
					onKeyUp(event) {
						if (disabled) return;
						makeEventPreventable(event);
						externalOnKeyUp?.(event);
						if (event.target === event.currentTarget && isNativeButton && isCompositeItem && isButtonElement(event.currentTarget) && event.key === " ") {
							event.preventDefault();
							return;
						}
						if (event.baseUIHandlerPrevented) return;
						if (event.target === event.currentTarget && !isNativeButton && !isCompositeItem && !event.defaultPrevented && event.key === " ") {
							event.preventBaseUIHandler();
							dispatchClickWithModifiers(event.currentTarget, event);
						}
					},
					onPointerDown(event) {
						if (disabled) {
							event.preventDefault();
							return;
						}
						externalOnPointerDown?.(event);
					}
				}, isNativeButton ? { type: "button" } : { role: "button" }, focusableWhenDisabledProps, otherExternalProps);
			}, [
				disabled,
				focusableWhenDisabledProps,
				isCompositeItem,
				isNativeButton
			]),
			buttonRef: useStableCallback((element) => {
				elementRef.current = element;
				updateDisabled();
			})
		};
	}
	function isButtonElement(elem) {
		return isHTMLElement(elem) && elem.tagName === "BUTTON";
	}
	function isValidLinkElement(elem) {
		return isHTMLElement(elem) && elem.tagName === "A" && Boolean(elem.href);
	}

// node_modules/.store/@base-ui/utils@0.5.0--7My7Lubseca8je9LSEweA/node_modules/@base-ui/utils/addEventListener.mjs
/**
	* Adds an event listener and returns a cleanup function to remove it.
	*/
	function addEventListener(target, type, listener, options) {
		target.addEventListener(type, listener, options);
		return () => {
			target.removeEventListener(type, listener, options);
		};
	}

// node_modules/.store/@base-ui/utils@0.5.0--7My7Lubseca8je9LSEweA/node_modules/@base-ui/utils/useValueAsRef.mjs
/**
	* Untracks the provided value by turning it into a ref to remove its reactivity.
	*
	* Used to access the passed value inside `React.useEffect` without causing the effect to re-run when the value changes.
	*/
	function useValueAsRef(value) {
		const latest = useRefWithInit(createLatestRef, value).current;
		latest.next = value;
		useIsoLayoutEffect(latest.effect);
		return latest;
	}
	function createLatestRef(value) {
		const latest = {
			current: value,
			next: value,
			effect: () => {
				latest.current = latest.next;
			}
		};
		return latest;
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/collapsible/panel/useCollapsiblePanel.mjs
	const EMPTY_DIMENSIONS = {
		height: void 0,
		width: void 0
	};
	function useCollapsiblePanel(parameters) {
		const { externalRef, hiddenUntilFound, id: idParam, keepMounted, mounted, onOpenChange, open, setMounted, setOpen, transitionStatus } = parameters;
		const panelRef = react.useRef(null);
		const animationTypeRef = react.useRef(null);
		const [dimensions, setDimensionsUnwrapped] = react.useState(EMPTY_DIMENSIONS);
		const lastMeasuredDimensionsRef = react.useRef(EMPTY_DIMENSIONS);
		const shouldSkipNextOpenRef = react.useRef(false);
		const shouldPreventMountAnimationRef = react.useRef(open);
		const shouldPreventActivityResumeAnimationRef = react.useRef(false);
		const [forcePanelIdle, setForcePanelIdle] = react.useState(false);
		const pendingTemporaryStyleRestoreRef = react.useRef(null);
		const mergedPanelRef = useMergedRefs(externalRef, panelRef);
		const latestOpenRef = useValueAsRef(open);
		const runOnceCloseAnimationsFinish = useAnimationsFinished(panelRef);
		const hidden = !open && !mounted;
		const panelTransitionStatus = forcePanelIdle ? "idle" : transitionStatus;
		const shouldPreventOpenAnimation = open && (shouldPreventMountAnimationRef.current || shouldPreventActivityResumeAnimationRef.current);
		const renderedDimensions = !open && mounted && animationTypeRef.current === "css-animation" && dimensions.height === void 0 && dimensions.width === void 0 ? lastMeasuredDimensionsRef.current : dimensions;
		const shouldPersistHiddenTransitionStyles = hiddenUntilFound && hidden && animationTypeRef.current !== "css-animation";
		const setDimensions = useStableCallback((nextDimensions, shouldCacheMeasurement = true) => {
			if (shouldCacheMeasurement) lastMeasuredDimensionsRef.current = nextDimensions;
			setDimensionsUnwrapped(nextDimensions);
		});
		const restorePendingTemporaryStyle = useStableCallback(() => {
			pendingTemporaryStyleRestoreRef.current?.();
			pendingTemporaryStyleRestoreRef.current = null;
		});
		const setPendingTemporaryStyleRestore = useStableCallback((restore) => {
			restorePendingTemporaryStyle();
			pendingTemporaryStyleRestoreRef.current = () => {
				pendingTemporaryStyleRestoreRef.current = null;
				restore();
			};
		});
		const markActivityResumeAnimationSuppressed = useStableCallback(() => {
			if (open && mounted && animationTypeRef.current === "css-animation") shouldPreventActivityResumeAnimationRef.current = true;
		});
		useIsoLayoutEffect(() => {
			if (!forcePanelIdle || transitionStatus === "starting") return;
			setForcePanelIdle(false);
		}, [forcePanelIdle, transitionStatus]);
		react.useEffect(() => {
			return () => {
				markActivityResumeAnimationSuppressed();
				restorePendingTemporaryStyle();
			};
		}, [markActivityResumeAnimationSuppressed, restorePendingTemporaryStyle]);
		useIsoLayoutEffect(() => {
			if (!open) {
				shouldPreventMountAnimationRef.current = false;
				shouldPreventActivityResumeAnimationRef.current = false;
			}
			const panel = panelRef.current;
			if (!panel) return;
			if (!open && pendingTemporaryStyleRestoreRef.current) restorePendingTemporaryStyle();
			const animationType = getAnimationType(panel, shouldPreventOpenAnimation);
			animationTypeRef.current = animationType;
			if (open && transitionStatus === "idle" && shouldPreventMountAnimationRef.current && animationType === "css-animation") {
				lastMeasuredDimensionsRef.current = getDimensions$1(panel);
				return;
			}
			if (open && transitionStatus === "starting") {
				const skipNextOpen = shouldSkipNextOpenRef.current;
				shouldSkipNextOpenRef.current = false;
				if (animationType === "none") {
					setDimensions(getDimensions$1(panel));
					setForcePanelIdle(true);
					return;
				}
				if (animationType === "css-transition") {
					const restoreLayoutStyles = resetLayoutStyles(panel);
					setDimensions(getDimensions$1(panel));
					if (!skipNextOpen) return restoreLayoutStyles;
					const restoreTransitionDuration = setTemporaryStyle(panel, "transition-duration", "0s");
					setPendingTemporaryStyleRestore(restoreTransitionDuration);
					setForcePanelIdle(true);
					return restoreLayoutStyles;
				}
				setDimensions(getDimensions$1(panel));
				const restoreAnimationName = setTemporaryStyle(panel, "animation-name", "none");
				if (!skipNextOpen) {
					restoreAnimationName();
					return;
				}
				const restoreAnimationDuration = setTemporaryStyle(panel, "animation-duration", "0s");
				restoreAnimationName();
				setPendingTemporaryStyleRestore(restoreAnimationDuration);
				setForcePanelIdle(true);
				return;
			}
			if (!open && mounted && (transitionStatus === "idle" || transitionStatus === "starting")) {
				if (animationType === "none") {
					setDimensions(EMPTY_DIMENSIONS, false);
					setMounted(false);
					return;
				}
				setDimensions(getDimensions$1(panel));
				return;
			}
			if (transitionStatus !== "ending") return;
			if (animationType === "none") {
				setMounted(false);
				return;
			}
			const nextDimensions = getDimensions$1(panel);
			if (!(nextDimensions.height > 0 || nextDimensions.width > 0)) {
				setMounted(false);
				return;
			}
			setDimensions(nextDimensions);
			if (animationType === "css-animation") setTemporaryStyle(panel, "animation-name", "none")();
		}, [
			mounted,
			open,
			restorePendingTemporaryStyle,
			setDimensions,
			setMounted,
			setPendingTemporaryStyleRestore,
			shouldPreventOpenAnimation,
			transitionStatus
		]);
		useOpenChangeComplete({
			enabled: open && mounted && panelTransitionStatus === "idle",
			open: true,
			ref: panelRef,
			onComplete() {
				if (!open) return;
				setDimensions(EMPTY_DIMENSIONS, false);
			}
		});
		react.useEffect(() => {
			if (open || !mounted || panelTransitionStatus !== "ending") return;
			if (!panelRef.current) {
				setMounted(false);
				setDimensions(EMPTY_DIMENSIONS, false);
				return;
			}
			const abortController = new AbortController();
			let endingStyleFrame = -1;
			function handleComplete() {
				if (latestOpenRef.current) return;
				setMounted(false);
				setDimensions(EMPTY_DIMENSIONS, false);
			}
			endingStyleFrame = AnimationFrame.request(() => {
				runOnceCloseAnimationsFinish(handleComplete, abortController.signal);
			});
			return () => {
				AnimationFrame.cancel(endingStyleFrame);
				abortController.abort();
			};
		}, [
			latestOpenRef,
			mounted,
			open,
			panelTransitionStatus,
			runOnceCloseAnimationsFinish,
			setDimensions,
			setMounted
		]);
		useIsoLayoutEffect(() => {
			const panel = panelRef.current;
			if (!panel || !hiddenUntilFound || !hidden) return;
			panel.setAttribute("hidden", "until-found");
		}, [hidden, hiddenUntilFound]);
		react.useEffect(function registerBeforeMatchListener() {
			const panel = panelRef.current;
			if (!panel) return;
			const revealDecisionTimeout = Timeout.create();
			let revertRevealFrame = -1;
			const scheduleRevealRevert = (revertSkippedMotion, restoreStartingStyle) => {
				revealDecisionTimeout.start(0, () => {
					if (latestOpenRef.current) return;
					revertRevealFrame = AnimationFrame.request(() => {
						if (latestOpenRef.current) return;
						if (revertSkippedMotion) shouldSkipNextOpenRef.current = false;
						if (restoreStartingStyle) panel.setAttribute(startingStyle, "");
						panel.setAttribute("hidden", "until-found");
					});
				});
			};
			const handleBeforeMatch = (event) => {
				const eventDetails = createChangeEventDetails(none, event);
				onOpenChange(true, eventDetails);
				if (eventDetails.isCanceled) {
					scheduleRevealRevert(false, false);
					return;
				}
				shouldSkipNextOpenRef.current = true;
				const hadStartingStyle = panel.hasAttribute(startingStyle);
				panel.removeAttribute(startingStyle);
				setOpen(true);
				scheduleRevealRevert(true, hadStartingStyle);
			};
			const cleanupBeforeMatchListener = addEventListener(panel, "beforematch", handleBeforeMatch);
			return () => {
				revealDecisionTimeout.clear();
				AnimationFrame.cancel(revertRevealFrame);
				cleanupBeforeMatchListener();
			};
		}, [
			latestOpenRef,
			onOpenChange,
			setOpen
		]);
		const shouldRender = keepMounted || hiddenUntilFound || mounted || open;
		return {
			height: renderedDimensions.height,
			props: {
				...shouldPersistHiddenTransitionStyles ? { [startingStyle]: "" } : void 0,
				hidden,
				id: idParam
			},
			ref: mergedPanelRef,
			shouldPreventOpenAnimation,
			shouldRender,
			transitionStatus: panelTransitionStatus,
			width: renderedDimensions.width
		};
	}
	function getDimensions$1(element) {
		return {
			height: element.scrollHeight,
			width: element.scrollWidth
		};
	}
	function getAnimationType(element, hasSuppressedMountAnimation) {
		const panelStyles = getWindow(element).getComputedStyle(element);
		const hasAnimation = (panelStyles.animationName.split(",").map((name) => name.trim()).some((name) => name !== "" && name !== "none") || hasSuppressedMountAnimation) && hasNonZeroDuration(panelStyles.animationDuration);
		const hasTransition = hasNonZeroDuration(panelStyles.transitionDuration);
		if (hasAnimation && hasTransition) {
			warn("CSS transitions and CSS animations both detected on Collapsible or Accordion panel.", "Only one of either animation type should be used.");
			return "css-transition";
		}
		if (hasTransition) return "css-transition";
		if (hasAnimation) return "css-animation";
		return "none";
	}
	function hasNonZeroDuration(value) {
		return value.split(",").map((part) => part.trim()).some((part) => part !== "" && Number.parseFloat(part) > 0);
	}
	/**
	* Temporarily overrides an inline style property and returns a cleanup that
	* restores the previous inline value and priority.
	* @param element - The element whose inline style should be updated.
	* @param property - The CSS property name to override.
	* @param value - The temporary value to assign.
	* @returns A cleanup function that restores the original inline style state.
	*/
	function setTemporaryStyle(element, property, value) {
		const previousValue = element.style.getPropertyValue(property);
		const previousPriority = element.style.getPropertyPriority(property);
		element.style.setProperty(property, value);
		return () => {
			if (previousValue === "") {
				element.style.removeProperty(property);
				return;
			}
			element.style.setProperty(property, previousValue, previousPriority);
		};
	}
	/**
	* Temporarily resets inline alignment styles that can distort scroll-based
	* size measurements, then restores them on the next animation frame.
	* @param element - The panel element being measured.
	* @returns A cleanup function that cancels the scheduled restore and reapplies
	* the original inline layout styles immediately.
	*/
	function resetLayoutStyles(element) {
		const originalLayoutStyles = {
			"justify-content": element.style.justifyContent,
			"align-items": element.style.alignItems,
			"align-content": element.style.alignContent,
			"justify-items": element.style.justifyItems
		};
		Object.keys(originalLayoutStyles).forEach((key) => {
			element.style.setProperty(key, "initial", "important");
		});
		function restoreLayoutStyles() {
			Object.entries(originalLayoutStyles).forEach(([key, value]) => {
				if (value === "") {
					element.style.removeProperty(key);
					return;
				}
				element.style.setProperty(key, value);
			});
		}
		const frame = AnimationFrame.request(restoreLayoutStyles);
		return () => {
			AnimationFrame.cancel(frame);
			restoreLayoutStyles();
		};
	}

// node_modules/.store/@base-ui/utils@0.5.0--7My7Lubseca8je9LSEweA/node_modules/@base-ui/utils/platform/shared.mjs
/**
	* Reads `navigator.userAgent` / `navigator.platform` (legacy but universally
	* supported) into a normalized shape. In development, prefers the modern
	* `navigator.userAgentData` API on Chromium to avoid DevTools warnings about
	* the deprecated reads; that branch is dead-code-eliminated in production
	* builds to keep the bundle small.
	*
	* Returns empty/zero values when `navigator` is undefined (SSR), so every
	* derived flag safely evaluates to `false`.
	*/
	function readRawData() {
		if (typeof navigator === "undefined") return {
			userAgent: "",
			platform: "",
			maxTouchPoints: 0
		};
		{
			const uaData = navigator.userAgentData;
			if (uaData && Array.isArray(uaData.brands)) return {
				userAgent: uaData.brands.map(({ brand, version }) => `${brand}/${version}`).join(" "),
				platform: uaData.platform ?? navigator.platform ?? "",
				maxTouchPoints: navigator.maxTouchPoints ?? 0
			};
		}
		return {
			userAgent: navigator.userAgent,
			platform: navigator.platform ?? "",
			maxTouchPoints: navigator.maxTouchPoints ?? 0
		};
	}
	const { userAgent, platform: platform$1, maxTouchPoints } = readRawData();
	const lowerUserAgent = userAgent.toLowerCase();
	const lowerPlatform = platform$1.toLowerCase();

// node_modules/.store/@base-ui/utils@0.5.0--7My7Lubseca8je9LSEweA/node_modules/@base-ui/utils/platform/os.mjs
/** iPhone, iPad (including iPadOS 13+ reporting as macOS), iPod. */
	const ios = /^i(os$|p)/.test(lowerPlatform) || lowerPlatform === "macintel" && maxTouchPoints > 1;
	/** Android phones, tablets, and embedded Android browsers. */
	const ANDROID_STRING = "android";
	const android = lowerPlatform === ANDROID_STRING || lowerUserAgent.includes(ANDROID_STRING);
	/** macOS desktop. Excludes iPadOS, which reports as `MacIntel`. */
	const mac = !ios && lowerPlatform.startsWith("mac");
	/** Windows desktop. */
	const windows = lowerPlatform.startsWith("win");
	/** Linux desktop (including Chrome OS). */
	const linux = !android && /^(linux|chrome os)/.test(lowerPlatform);
	/** Any Apple OS (`mac || ios`). */
	const apple = mac || ios;

// node_modules/.store/@base-ui/utils@0.5.0--7My7Lubseca8je9LSEweA/node_modules/@base-ui/utils/platform/engine.mjs
/** WebKit: Safari, all iOS browsers, GNOME Web. Excludes Blink. */
	const webkit = typeof CSS !== "undefined" && !!CSS.supports?.("-webkit-backdrop-filter:none");
	/** Gecko: Firefox. */
	const gecko = !webkit && lowerUserAgent.includes("firefox");
	/** Blink: Chrome, Edge, Opera, Brave, and other Chromium-based browsers. */
	const blink = !webkit && lowerUserAgent.includes("chrom");

// node_modules/.store/@base-ui/utils@0.5.0--7My7Lubseca8je9LSEweA/node_modules/@base-ui/utils/platform/screen-reader.mjs
/**
	* The user *may* be using VoiceOver — actual activation is not detectable.
	* True on any Apple platform (macOS, iOS, iPadOS).
	*/
	const voiceOver = apple;

// node_modules/.store/@base-ui/utils@0.5.0--7My7Lubseca8je9LSEweA/node_modules/@base-ui/utils/platform/env.mjs
/** Running in jsdom or HappyDOM (used by unit tests). */
	const jsdom = /jsdom|happydom/.test(lowerUserAgent);

// node_modules/.store/@base-ui/utils@0.5.0--7My7Lubseca8je9LSEweA/node_modules/@base-ui/utils/useScrollLock.mjs
	let originalHtmlStyles = {};
	let originalBodyStyles = {};
	let originalHtmlScrollBehavior = "";
	function getViewportScroller(html, body) {
		return isOverflowElement(html) ? html : body;
	}
	function isPageScrollLocked(win, html, body) {
		return /hidden|clip/.test(win.getComputedStyle(getViewportScroller(html, body)).overflowY);
	}
	function hasInsetScrollbars(referenceElement) {
		if (typeof document === "undefined") return false;
		const doc = ownerDocument(referenceElement);
		return getWindow(doc).innerWidth - doc.documentElement.clientWidth > 0;
	}
	function supportsStableScrollbarGutter(referenceElement) {
		if (!(typeof CSS !== "undefined" && CSS.supports && CSS.supports("scrollbar-gutter", "stable")) || typeof document === "undefined") return false;
		const doc = ownerDocument(referenceElement);
		const html = doc.documentElement;
		const scrollContainer = getViewportScroller(html, doc.body);
		const originalScrollContainerOverflowY = scrollContainer.style.overflowY;
		const originalHtmlStyleGutter = html.style.scrollbarGutter;
		html.style.scrollbarGutter = "stable";
		scrollContainer.style.overflowY = "scroll";
		const before = scrollContainer.offsetWidth;
		scrollContainer.style.overflowY = "hidden";
		const after = scrollContainer.offsetWidth;
		scrollContainer.style.overflowY = originalScrollContainerOverflowY;
		html.style.scrollbarGutter = originalHtmlStyleGutter;
		return before === after;
	}
	function preventScrollOverlayScrollbars(referenceElement) {
		const doc = ownerDocument(referenceElement);
		const elementToLock = getViewportScroller(doc.documentElement, doc.body);
		const originalElementToLockStyles = {
			overflowY: elementToLock.style.overflowY,
			overflowX: elementToLock.style.overflowX
		};
		Object.assign(elementToLock.style, {
			overflowY: "hidden",
			overflowX: "hidden"
		});
		return () => {
			Object.assign(elementToLock.style, originalElementToLockStyles);
		};
	}
	function preventScrollInsetScrollbars(referenceElement) {
		const doc = ownerDocument(referenceElement);
		const html = doc.documentElement;
		const body = doc.body;
		const win = getWindow(html);
		let scrollTop = 0;
		let scrollLeft = 0;
		let updateGutterOnly = false;
		const resizeFrame = AnimationFrame.create();
		if (webkit && (win.visualViewport?.scale ?? 1) !== 1) return () => {};
		function lockScroll() {
			const htmlStyles = win.getComputedStyle(html);
			const bodyStyles = win.getComputedStyle(body);
			const scrollbarGutterValue = (htmlStyles.scrollbarGutter || "").includes("both-edges") ? "stable both-edges" : "stable";
			scrollTop = html.scrollTop;
			scrollLeft = html.scrollLeft;
			originalHtmlStyles = {
				scrollbarGutter: html.style.scrollbarGutter,
				overflowY: html.style.overflowY,
				overflowX: html.style.overflowX
			};
			originalHtmlScrollBehavior = html.style.scrollBehavior;
			originalBodyStyles = {
				position: body.style.position,
				height: body.style.height,
				width: body.style.width,
				boxSizing: body.style.boxSizing,
				overflowY: body.style.overflowY,
				overflowX: body.style.overflowX,
				scrollBehavior: body.style.scrollBehavior
			};
			const isScrollableY = html.scrollHeight > html.clientHeight;
			const isScrollableX = html.scrollWidth > html.clientWidth;
			const hasConstantOverflowY = htmlStyles.overflowY === "scroll" || bodyStyles.overflowY === "scroll";
			const hasConstantOverflowX = htmlStyles.overflowX === "scroll" || bodyStyles.overflowX === "scroll";
			const scrollbarWidth = Math.max(0, win.innerWidth - body.clientWidth);
			const scrollbarHeight = Math.max(0, win.innerHeight - body.clientHeight);
			const marginY = parseFloat(bodyStyles.marginTop) + parseFloat(bodyStyles.marginBottom);
			const marginX = parseFloat(bodyStyles.marginLeft) + parseFloat(bodyStyles.marginRight);
			const elementToLock = getViewportScroller(html, body);
			updateGutterOnly = supportsStableScrollbarGutter(referenceElement);
			if (updateGutterOnly) {
				html.style.scrollbarGutter = scrollbarGutterValue;
				elementToLock.style.overflowY = "hidden";
				elementToLock.style.overflowX = "hidden";
				return;
			}
			Object.assign(html.style, {
				scrollbarGutter: scrollbarGutterValue,
				overflowY: "hidden",
				overflowX: "hidden"
			});
			if (isScrollableY || hasConstantOverflowY) html.style.overflowY = "scroll";
			if (isScrollableX || hasConstantOverflowX) html.style.overflowX = "scroll";
			Object.assign(body.style, {
				position: "relative",
				height: marginY || scrollbarHeight ? `calc(100dvh - ${marginY + scrollbarHeight}px)` : "100dvh",
				width: marginX || scrollbarWidth ? `calc(100vw - ${marginX + scrollbarWidth}px)` : "100vw",
				boxSizing: "border-box",
				overflowY: "hidden",
				overflowX: "hidden",
				scrollBehavior: "unset"
			});
			body.scrollTop = scrollTop;
			body.scrollLeft = scrollLeft;
			html.setAttribute("data-base-ui-scroll-locked", "");
			html.style.scrollBehavior = "unset";
		}
		function cleanup() {
			Object.assign(html.style, originalHtmlStyles);
			Object.assign(body.style, originalBodyStyles);
			if (!updateGutterOnly) {
				html.scrollTop = scrollTop;
				html.scrollLeft = scrollLeft;
				html.removeAttribute("data-base-ui-scroll-locked");
				html.style.scrollBehavior = originalHtmlScrollBehavior;
			}
		}
		function handleResize() {
			cleanup();
			resizeFrame.request(lockScroll);
		}
		lockScroll();
		const unsubscribeResize = addEventListener(win, "resize", handleResize);
		return () => {
			resizeFrame.cancel();
			cleanup();
			if (typeof win.removeEventListener === "function") unsubscribeResize();
		};
	}
	var ScrollLocker = class {
		lockCount = 0;
		restore = null;
		timeoutLock = Timeout.create();
		timeoutUnlock = Timeout.create();
		acquire(referenceElement) {
			this.lockCount += 1;
			if (this.lockCount === 1 && this.restore === null) this.timeoutLock.start(0, () => this.lock(referenceElement));
			return this.release;
		}
		release = () => {
			this.lockCount -= 1;
			if (this.lockCount === 0 && this.restore) this.timeoutUnlock.start(0, this.unlock);
		};
		unlock = () => {
			if (this.lockCount === 0 && this.restore) {
				this.restore?.();
				this.restore = null;
			}
		};
		lock(referenceElement) {
			if (this.lockCount === 0 || this.restore !== null) return;
			const doc = ownerDocument(referenceElement);
			const html = doc.documentElement;
			const body = doc.body;
			const win = getWindow(html);
			if (isPageScrollLocked(win, html, body)) {
				const observer = new win.MutationObserver(() => {
					if (isPageScrollLocked(win, html, body)) return;
					observer.disconnect();
					this.restore = null;
					this.lock(referenceElement);
				});
				const options = { attributes: true };
				observer.observe(html, options);
				observer.observe(body, options);
				this.restore = () => observer.disconnect();
				return;
			}
			const hasOverlayScrollbars = ios || !hasInsetScrollbars(referenceElement);
			this.restore = hasOverlayScrollbars ? preventScrollOverlayScrollbars(referenceElement) : preventScrollInsetScrollbars(referenceElement);
		}
	};
	const SCROLL_LOCKER = new ScrollLocker();
	/**
	* Locks the scroll of the document when enabled.
	*
	* @param enabled - Whether to enable the scroll lock.
	* @param referenceElement - Element to use as a reference for lock calculations.
	*/
	function useScrollLock(enabled = true, referenceElement = null) {
		useIsoLayoutEffect(() => {
			if (!enabled) return;
			return SCROLL_LOCKER.acquire(referenceElement);
		}, [enabled, referenceElement]);
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/floating-ui-react/utils/event.mjs
	function stopEvent(event) {
		event.preventDefault();
		event.stopPropagation();
	}
	function isReactEvent(event) {
		return "nativeEvent" in event;
	}
	function isVirtualClick(event) {
		if (event.pointerType === "" && event.isTrusted) return true;
		if (android && event.pointerType) return event.type === "click" && event.buttons === 1;
		return event.detail === 0 && !event.pointerType;
	}
	function isVirtualPointerEvent(event) {
		if (jsdom) return false;
		return !android && event.width === 0 && event.height === 0 || event.type === "pointerdown" && event.width === 1 && event.height === 1 && event.pressure === 0 && event.detail === 0 && event.pointerType === "mouse" && (android || event.buttons === 0) || event.width < 1 && event.height < 1 && event.pressure === 0 && event.detail === 0 && event.pointerType === "touch";
	}
	function isMouseLikePointerType(pointerType, strict) {
		const values = ["mouse", "pen"];
		if (!strict) values.push("", void 0);
		return values.includes(pointerType);
	}
	function isClickLikeEvent(event) {
		const type = event.type;
		return type === "click" || type === "mousedown" || type === "keydown" || type === "keyup";
	}

// node_modules/.store/@base-ui/utils@0.5.0--7My7Lubseca8je9LSEweA/node_modules/@base-ui/utils/shadowDom.mjs
	function activeElement(doc) {
		let element = doc.activeElement;
		while (element?.shadowRoot?.activeElement != null) element = element.shadowRoot.activeElement;
		return element;
	}
	function contains(parent, child) {
		if (!parent || !child) return false;
		const rootNode = child.getRootNode?.();
		if (parent.contains(child)) return true;
		if (rootNode && isShadowRoot(rootNode)) {
			let next = child;
			while (next) {
				if (parent === next) return true;
				next = next.parentNode || next.host;
			}
		}
		return false;
	}
	/**
	* Finds the closest matching element in the composed tree, crossing slots and shadow roots.
	* `:scope` is not supported.
	*/
	function closest(node, selector) {
		let current = node;
		while (current) {
			if (isElement(current) && current.matches(selector)) return current;
			current = current.assignedSlot ?? current.parentNode ?? (isShadowRoot(current) ? current.host : null);
		}
		return null;
	}
	function getTarget(event) {
		if ("composedPath" in event) return event.composedPath()[0] ?? event.target;
		return event.target;
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/floating-ui-react/utils/constants.mjs
	const FOCUSABLE_ATTRIBUTE = "data-base-ui-focusable";
	const TYPEABLE_SELECTOR = "input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])";
	const ARROW_LEFT$1 = "ArrowLeft";
	const ARROW_RIGHT$1 = "ArrowRight";
	const ARROW_UP$1 = "ArrowUp";
	const ARROW_DOWN$1 = "ArrowDown";

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/utils/CommonPopupDataAttributes.mjs
/**
	* Present when the popup is open.
	*/
	const open = "data-open";
	/**
	* Present when the popup is closed.
	*/
	const closed = "data-closed";
	/**
	* Present when the anchor is hidden.
	*/
	const anchorHidden = "data-anchor-hidden";

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/utils/CommonTriggerDataAttributes.mjs
/**
	* Present when the popup is open.
	*/
	const popupOpen$1 = "data-popup-open";
	/**
	* Present when a pressable trigger is pressed.
	*/
	const pressed = "data-pressed";

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/utils/popupStateMapping.mjs
	const TRIGGER_HOOK = { [popupOpen$1]: "" };
	const PRESSABLE_TRIGGER_HOOK = {
		[popupOpen$1]: "",
		[pressed]: ""
	};
	const POPUP_OPEN_HOOK = { [open]: "" };
	const POPUP_CLOSED_HOOK = { [closed]: "" };
	const ANCHOR_HIDDEN_HOOK = { [anchorHidden]: "" };
	const pressableTriggerOpenStateMapping = { open(value) {
		if (value) return PRESSABLE_TRIGGER_HOOK;
		return null;
	} };
	const popupStateMapping = {
		open(value) {
			if (value) return POPUP_OPEN_HOOK;
			return POPUP_CLOSED_HOOK;
		},
		anchorHidden(value) {
			if (value) return ANCHOR_HIDDEN_HOOK;
			return null;
		}
	};
	const popupTransitionStateMapping = {
		...popupStateMapping,
		...transitionStatusMapping
	};

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/tooltip/trigger/TooltipTriggerDataAttributes.mjs
/**
	* Present when the corresponding tooltip is open.
	*/
	const popupOpen = popupOpen$1;
	/**
	* Present when the trigger is disabled, either by the `disabled` prop or by a parent `<Tooltip.Root>` component.
	*/
	const triggerDisabled = "data-trigger-disabled";

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/floating-ui-react/utils/element.mjs
	function isTargetInsideEnabledTrigger(target, triggerElements) {
		if (!isElement(target)) return false;
		const targetElement = target;
		if (triggerElements.hasElement(targetElement)) return !targetElement.hasAttribute(triggerDisabled);
		for (const [, trigger] of triggerElements.entries()) if (contains(trigger, targetElement)) return !trigger.hasAttribute(triggerDisabled);
		return false;
	}
	function isEventTargetWithin(event, node) {
		if (node == null) return false;
		if ("composedPath" in event) return event.composedPath().includes(node);
		const eventAgain = event;
		return eventAgain.target != null && node.contains(eventAgain.target);
	}
	function isRootElement(element) {
		return element.matches("html,body");
	}
	function isTypeableElement(element) {
		return isHTMLElement(element) && element.matches("input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])");
	}
	function isInteractiveElement(element) {
		return closest(element, `button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${TYPEABLE_SELECTOR}`) != null;
	}
	function isTypeableCombobox(element) {
		if (!element) return false;
		return element.getAttribute("role") === "combobox" && isTypeableElement(element);
	}
	function matchesFocusVisible(element) {
		if (!element || jsdom) return true;
		try {
			return element.matches(":focus-visible");
		} catch (_e) {
			return true;
		}
	}
	function getFloatingFocusElement(floatingElement) {
		if (!floatingElement) return null;
		return floatingElement.hasAttribute("data-base-ui-focusable") ? floatingElement : floatingElement.querySelector(`[${"data-base-ui-focusable"}]`) || floatingElement;
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/floating-ui-react/hooks/useHoverShared.mjs
	function resolveValue(value, pointerType) {
		if (pointerType != null && !isMouseLikePointerType(pointerType)) return 0;
		if (typeof value === "function") return value();
		return value;
	}
	function getDelay(value, prop, pointerType) {
		const result = resolveValue(value, pointerType);
		if (typeof result === "number") return result;
		return result?.[prop];
	}
	function getRestMs(value) {
		if (typeof value === "function") return value();
		return value;
	}
	function isClickLikeOpenEvent(openEventType, interactedInside) {
		return interactedInside || openEventType === "click" || openEventType === "mousedown";
	}
	function isHoverOpenEvent(openEventType) {
		return openEventType?.includes("mouse") && openEventType !== "mousedown";
	}

// node_modules/.store/@base-ui/utils@0.5.0--7My7Lubseca8je9LSEweA/node_modules/@base-ui/utils/mergeCleanups.mjs
/**
	* Combines multiple cleanup functions into a single cleanup function.
	*/
	function mergeCleanups(...cleanups) {
		return () => {
			for (let i = 0; i < cleanups.length; i += 1) {
				const cleanup = cleanups[i];
				if (cleanup) cleanup();
			}
		};
	}

// node_modules/.store/@base-ui/utils@0.5.0--7My7Lubseca8je9LSEweA/node_modules/@base-ui/utils/visuallyHidden.mjs
	const visuallyHiddenBase = {
		clipPath: "inset(50%)",
		overflow: "hidden",
		whiteSpace: "nowrap",
		border: 0,
		padding: 0,
		width: 1,
		height: 1,
		margin: -1
	};
	const visuallyHidden = {
		...visuallyHiddenBase,
		position: "fixed",
		margin: 0,
		top: 0,
		left: 0
	};
	const visuallyHiddenInput = {
		...visuallyHiddenBase,
		position: "absolute"
	};

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/utils/FocusGuard.mjs
/**
	* @internal
	*/
	const FocusGuard = /*#__PURE__*/ react.forwardRef(function FocusGuard(props, ref) {
		const [role, setRole] = react.useState();
		useIsoLayoutEffect(() => {
			if (voiceOver && webkit) setRole("button");
		}, []);
		const restProps = {
			tabIndex: 0,
			role
		};
		return /*#__PURE__*/ (0, react_jsx_runtime.jsx)("span", {
			...props,
			ref,
			style: visuallyHidden,
			"aria-hidden": role ? void 0 : true,
			...restProps,
			"data-base-ui-focus-guard": ""
		});
	});
	FocusGuard.displayName = "FocusGuard";

// node_modules/.store/@floating-ui/utils@0.2.12-gOxTzMf36nCrbeHpEew-rw/node_modules/@floating-ui/utils/dist/floating-ui.utils.mjs
	const min = Math.min;
	const max = Math.max;
	const round = Math.round;
	const floor = Math.floor;
	const createCoords = (v) => ({
		x: v,
		y: v
	});
	const oppositeSideMap = {
		left: "right",
		right: "left",
		bottom: "top",
		top: "bottom"
	};
	function clamp(start, value, end) {
		return max(start, min(value, end));
	}
	function evaluate(value, param) {
		return typeof value === "function" ? value(param) : value;
	}
	function getSide(placement) {
		return placement.split("-")[0];
	}
	function getAlignment(placement) {
		return placement.split("-")[1];
	}
	function getOppositeAxis(axis) {
		return axis === "x" ? "y" : "x";
	}
	function getAxisLength(axis) {
		return axis === "y" ? "height" : "width";
	}
	function getSideAxis(placement) {
		const firstChar = placement[0];
		return firstChar === "t" || firstChar === "b" ? "y" : "x";
	}
	function getAlignmentAxis(placement) {
		return getOppositeAxis(getSideAxis(placement));
	}
	function getAlignmentSides(placement, rects, rtl) {
		if (rtl === void 0) rtl = false;
		const alignment = getAlignment(placement);
		const alignmentAxis = getAlignmentAxis(placement);
		const length = getAxisLength(alignmentAxis);
		let mainAlignmentSide = alignmentAxis === "x" ? alignment === (rtl ? "end" : "start") ? "right" : "left" : alignment === "start" ? "bottom" : "top";
		if (rects.reference[length] > rects.floating[length]) mainAlignmentSide = getOppositePlacement(mainAlignmentSide);
		return [mainAlignmentSide, getOppositePlacement(mainAlignmentSide)];
	}
	function getExpandedPlacements(placement) {
		const oppositePlacement = getOppositePlacement(placement);
		return [
			getOppositeAlignmentPlacement(placement),
			oppositePlacement,
			getOppositeAlignmentPlacement(oppositePlacement)
		];
	}
	function getOppositeAlignmentPlacement(placement) {
		return placement.includes("start") ? placement.replace("start", "end") : placement.replace("end", "start");
	}
	const lrPlacement = ["left", "right"];
	const rlPlacement = ["right", "left"];
	const tbPlacement = ["top", "bottom"];
	const btPlacement = ["bottom", "top"];
	function getSideList(side, isStart, rtl) {
		switch (side) {
			case "top":
			case "bottom":
				if (rtl) return isStart ? rlPlacement : lrPlacement;
				return isStart ? lrPlacement : rlPlacement;
			case "left":
			case "right": return isStart ? tbPlacement : btPlacement;
			default: return [];
		}
	}
	function getOppositeAxisPlacements(placement, flipAlignment, direction, rtl) {
		const alignment = getAlignment(placement);
		let list = getSideList(getSide(placement), direction === "start", rtl);
		if (alignment) {
			list = list.map((side) => side + "-" + alignment);
			if (flipAlignment) list = list.concat(list.map(getOppositeAlignmentPlacement));
		}
		return list;
	}
	function getOppositePlacement(placement) {
		const side = getSide(placement);
		return oppositeSideMap[side] + placement.slice(side.length);
	}
	function expandPaddingObject(padding) {
		var _padding$top, _padding$right, _padding$bottom, _padding$left;
		return {
			top: (_padding$top = padding.top) != null ? _padding$top : 0,
			right: (_padding$right = padding.right) != null ? _padding$right : 0,
			bottom: (_padding$bottom = padding.bottom) != null ? _padding$bottom : 0,
			left: (_padding$left = padding.left) != null ? _padding$left : 0
		};
	}
	function getPaddingObject(padding) {
		return typeof padding !== "number" ? expandPaddingObject(padding) : {
			top: padding,
			right: padding,
			bottom: padding,
			left: padding
		};
	}
	function rectToClientRect(rect) {
		const { x, y, width, height } = rect;
		return {
			width,
			height,
			top: y,
			left: x,
			right: x + width,
			bottom: y + height,
			x,
			y
		};
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/floating-ui-react/utils/composite.mjs
	function isIndexOutOfListBounds(list, index) {
		return index < 0 || index >= list.length;
	}
	function getMinListIndex(listRef, disabledIndices) {
		return findNonDisabledListIndex(listRef.current, { disabledIndices });
	}
	function getMaxListIndex(listRef, disabledIndices) {
		return findNonDisabledListIndex(listRef.current, {
			decrement: true,
			startingIndex: listRef.current.length,
			disabledIndices
		});
	}
	/**
	* The index one arrow step moves the highlight to from `currentIndex`, or `-1` when the step
	* leaves the list. `wrapped` reports a jump from one end of the list to the other.
	*/
	function getNextListIndex(list, currentIndex, options) {
		const { decrement, loopFocus, allowEscape, disabledIndices, minIndex, maxIndex } = options;
		const step = () => findNonDisabledListIndex(list, {
			startingIndex: currentIndex,
			decrement,
			disabledIndices
		});
		let index;
		let wrapped = false;
		if (!loopFocus) index = decrement ? Math.max(minIndex, step()) : Math.min(maxIndex, step());
		else if (decrement ? currentIndex <= minIndex : currentIndex >= maxIndex) {
			const outside = decrement ? -1 : list.length;
			if (allowEscape && currentIndex !== outside) index = -1;
			else {
				index = decrement ? maxIndex : minIndex;
				wrapped = true;
			}
		} else index = step();
		return {
			index: isIndexOutOfListBounds(list, index) ? -1 : index,
			wrapped
		};
	}
	function findNonDisabledListIndex(list, { startingIndex = -1, decrement = false, disabledIndices, amount = 1 } = {}) {
		let index = startingIndex;
		do
			index += decrement ? -amount : amount;
		while (index >= 0 && index <= list.length - 1 && isListIndexDisabled(list, index, disabledIndices));
		return index;
	}
	function isListIndexDisabled(list, index, disabledIndices) {
		if (typeof disabledIndices === "function" ? disabledIndices(index) : disabledIndices?.includes(index) ?? false) return true;
		const element = list[index];
		if (!element) return false;
		if (!isElementVisible(element)) return true;
		if (element.matches(":disabled")) return true;
		return !disabledIndices && (element.hasAttribute("disabled") || element.getAttribute("aria-disabled") === "true");
	}
	function isHiddenByStyles(styles) {
		return styles.visibility === "hidden" || styles.visibility === "collapse";
	}
	function isElementVisible(element, styles = element ? getComputedStyle$1(element) : null) {
		if (!element || !element.isConnected || !styles || isHiddenByStyles(styles)) return false;
		if (typeof element.checkVisibility === "function") return element.checkVisibility();
		return styles.display !== "none" && styles.display !== "contents";
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/floating-ui-react/utils/tabbable.mjs
	const CANDIDATE_SELECTOR = "a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable=\"false\"]),audio[controls],video[controls]";
	function getParentElement(element) {
		const assignedSlot = element.assignedSlot;
		if (assignedSlot) return assignedSlot;
		if (element.parentElement) return element.parentElement;
		const rootNode = element.getRootNode();
		return isShadowRoot(rootNode) ? rootNode.host : null;
	}
	function getDetailsSummary(details) {
		for (const child of Array.from(details.children)) if (getNodeName(child) === "summary") return child;
		return null;
	}
	function isWithinOpenDetailsSummary(element, details) {
		const summary = getDetailsSummary(details);
		return !!summary && (element === summary || contains(summary, element));
	}
	function isFocusableCandidate(element) {
		const nodeName = element ? getNodeName(element) : "";
		return element != null && element.matches(CANDIDATE_SELECTOR) && (nodeName !== "summary" || element.parentElement != null && getNodeName(element.parentElement) === "details" && getDetailsSummary(element.parentElement) === element) && (nodeName !== "details" || getDetailsSummary(element) == null) && (nodeName !== "input" || element.type !== "hidden");
	}
	function isFocusableElement(element) {
		if (!isFocusableCandidate(element) || !element.isConnected || element.matches(":disabled")) return false;
		for (let current = element; current; current = getParentElement(current)) {
			const isAncestor = current !== element;
			const isSlot = getNodeName(current) === "slot";
			if (current.hasAttribute("inert")) return false;
			if (isAncestor && getNodeName(current) === "details" && !current.open && !isWithinOpenDetailsSummary(element, current) || current.hasAttribute("hidden") || !isSlot && !isVisibleInTabbableTree(current, isAncestor)) return false;
		}
		return true;
	}
	function isVisibleInTabbableTree(element, isAncestor) {
		const styles = getComputedStyle$1(element);
		if (!isAncestor) return isElementVisible(element, styles);
		return styles.display !== "none";
	}
	function getTabIndex(element) {
		const tabIndex = element.tabIndex;
		if (tabIndex < 0) {
			const nodeName = getNodeName(element);
			if (nodeName === "details" || nodeName === "audio" || nodeName === "video" || isHTMLElement(element) && element.isContentEditable) return 0;
		}
		return tabIndex;
	}
	function getNamedRadioInput(element) {
		if (getNodeName(element) !== "input") return null;
		const input = element;
		return input.type === "radio" && input.name !== "" ? input : null;
	}
	function isTabbableRadio(element, candidates) {
		const input = getNamedRadioInput(element);
		if (!input) return true;
		const checkedRadio = candidates.find((candidate) => {
			const radio = getNamedRadioInput(candidate);
			return radio?.name === input.name && radio.form === input.form && radio.checked;
		});
		if (checkedRadio) return checkedRadio === input;
		return candidates.find((candidate) => {
			const radio = getNamedRadioInput(candidate);
			return radio?.name === input.name && radio.form === input.form;
		}) === input;
	}
	function getComposedChildren(container) {
		if (isHTMLElement(container) && getNodeName(container) === "slot") {
			const assignedElements = container.assignedElements({ flatten: true });
			if (assignedElements.length > 0) return assignedElements;
		}
		if (isHTMLElement(container) && container.shadowRoot) return Array.from(container.shadowRoot.children);
		return Array.from(container.children);
	}
	function appendCandidates(container, list) {
		getComposedChildren(container).forEach((child) => {
			if (isFocusableCandidate(child)) list.push(child);
			appendCandidates(child, list);
		});
	}
	function appendMatchingElements(container, selector, list) {
		getComposedChildren(container).forEach((child) => {
			if (isHTMLElement(child) && child.matches(selector)) list.push(child);
			appendMatchingElements(child, selector, list);
		});
	}
	function isTabbable(element) {
		return isFocusableElement(element) && getTabIndex(element) >= 0;
	}
	function focusable(container) {
		const candidates = [];
		appendCandidates(container, candidates);
		return candidates.filter(isFocusableElement);
	}
	function tabbable(container) {
		const candidates = focusable(container);
		return candidates.filter((element) => getTabIndex(element) >= 0 && isTabbableRadio(element, candidates));
	}
	function getTabbableIn(container, dir) {
		const list = tabbable(container);
		const len = list.length;
		if (len === 0) return;
		const active = activeElement(ownerDocument(container));
		const index = list.indexOf(active);
		return list[index === -1 ? dir === 1 ? 0 : len - 1 : index + dir];
	}
	function getNextTabbable(referenceElement) {
		return getTabbableIn(ownerDocument(referenceElement).body, 1) || referenceElement;
	}
	function getPreviousTabbable(referenceElement) {
		return getTabbableIn(ownerDocument(referenceElement).body, -1) || referenceElement;
	}
	function getTabbableNearElement(referenceElement, direction, exclude) {
		if (!referenceElement) return null;
		const list = [];
		appendCandidates(ownerDocument(referenceElement).body, list);
		const index = list.indexOf(referenceElement);
		if (index === -1) return null;
		const candidates = list.filter(isFocusableElement);
		for (let offset = 1; offset < list.length; offset += 1) {
			const element = list[(index + direction * offset + list.length) % list.length];
			if (!contains(exclude, element) && isTabbable(element) && isTabbableRadio(element, candidates)) return element;
		}
		return list[index];
	}
	function isOutsideEvent(event, container) {
		const containerElement = container || event.currentTarget;
		const relatedTarget = event.relatedTarget;
		return !relatedTarget || !contains(containerElement, relatedTarget);
	}
	function disableFocusInside(container) {
		tabbable(container).forEach((element) => {
			element.dataset.tabindex = element.getAttribute("tabindex") || "";
			element.setAttribute("tabindex", "-1");
		});
	}
	function enableFocusInside(container) {
		const elements = [];
		appendMatchingElements(container, "[data-tabindex]", elements);
		elements.forEach((element) => {
			const tabindex = element.dataset.tabindex;
			delete element.dataset.tabindex;
			if (tabindex) element.setAttribute("tabindex", tabindex);
			else element.removeAttribute("tabindex");
		});
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/floating-ui-react/utils/nodes.mjs
	function getNodeChildren(nodes, id, onlyOpenChildren = true) {
		return nodes.filter((node) => node.parentId === id).flatMap((child) => [...!onlyOpenChildren || child.context?.open ? [child] : [], ...getNodeChildren(nodes, child.id, onlyOpenChildren)]);
	}
	function getNodeAncestors(nodes, id) {
		let allAncestors = [];
		let currentParentId = nodes.find((node) => node.id === id)?.parentId;
		while (currentParentId) {
			const currentNode = nodes.find((node) => node.id === currentParentId);
			currentParentId = currentNode?.parentId;
			if (currentNode) allAncestors = allAncestors.concat(currentNode);
		}
		return allAncestors;
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/floating-ui-react/utils/createAttribute.mjs
	function createAttribute(name) {
		return `data-base-ui-${name}`;
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/floating-ui-react/utils/enqueueFocus.mjs
	let rafId = 0;
	function enqueueFocus(el, options = {}) {
		const { preventScroll = false, sync = false, shouldFocus } = options;
		cancelAnimationFrame(rafId);
		function exec() {
			if (shouldFocus && !shouldFocus()) return;
			el?.focus({ preventScroll });
		}
		if (sync) {
			exec();
			return NOOP;
		}
		const currentRafId = requestAnimationFrame(exec);
		rafId = currentRafId;
		return () => {
			if (rafId === currentRafId) {
				cancelAnimationFrame(currentRafId);
				rafId = 0;
			}
		};
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/floating-ui-react/utils/markOthers.mjs
	const markerName = "data-base-ui-inert";
	let ariaHiddenCounterMap = /* @__PURE__ */ new WeakMap();
	let uncontrolledElementsSet = /* @__PURE__ */ new WeakSet();
	let markerCounterMap = /* @__PURE__ */ new WeakMap();
	let lockCount = 0;
	function unwrapHost(node) {
		if (!node) return null;
		return isShadowRoot(node) ? node.host : unwrapHost(node.parentNode);
	}
	const correctElements = (parent, targets) => targets.map((target) => {
		if (parent.contains(target)) return target;
		const correctedTarget = unwrapHost(target);
		if (parent.contains(correctedTarget)) return correctedTarget;
		return null;
	}).filter((x) => x != null);
	const buildKeepSet = (targets) => {
		const keep = /* @__PURE__ */ new Set();
		targets.forEach((target) => {
			let node = target;
			while (node && !keep.has(node)) {
				keep.add(node);
				node = node.parentNode;
			}
		});
		return keep;
	};
	const collectOutsideElements = (root, keepElements, stopElements) => {
		const outside = [];
		const walk = (parent) => {
			if (!parent || stopElements.has(parent)) return;
			Array.from(parent.children).forEach((node) => {
				if (getNodeName(node) === "script") return;
				if (keepElements.has(node)) walk(node);
				else outside.push(node);
			});
		};
		walk(root);
		return outside;
	};
	function applyAttributeToOthers(uncorrectedAvoidElements, body, ariaHidden, { mark = true }) {
		const avoidElements = correctElements(body, uncorrectedAvoidElements);
		const markerTargets = mark ? collectOutsideElements(body, buildKeepSet(avoidElements), new Set(avoidElements)) : [];
		const hiddenElements = [];
		const markedElements = [];
		if (ariaHidden) {
			const ariaLiveElements = correctElements(body, Array.from(body.querySelectorAll("[aria-live]")));
			const controlElements = avoidElements.concat(ariaLiveElements);
			collectOutsideElements(body, buildKeepSet(controlElements), new Set(controlElements)).forEach((node) => {
				const attr = node.getAttribute("aria-hidden");
				const alreadyHidden = attr !== null && attr !== "false";
				const counterValue = (ariaHiddenCounterMap.get(node) || 0) + 1;
				ariaHiddenCounterMap.set(node, counterValue);
				hiddenElements.push(node);
				if (counterValue === 1 && alreadyHidden) uncontrolledElementsSet.add(node);
				if (!alreadyHidden) node.setAttribute("aria-hidden", "true");
			});
		}
		if (mark) markerTargets.forEach((node) => {
			const markerValue = (markerCounterMap.get(node) || 0) + 1;
			markerCounterMap.set(node, markerValue);
			markedElements.push(node);
			if (markerValue === 1) node.setAttribute(markerName, "");
		});
		lockCount += 1;
		return () => {
			hiddenElements.forEach((element) => {
				const counterValue = (ariaHiddenCounterMap.get(element) || 0) - 1;
				ariaHiddenCounterMap.set(element, counterValue);
				if (!counterValue) {
					if (!uncontrolledElementsSet.has(element)) element.removeAttribute("aria-hidden");
					uncontrolledElementsSet.delete(element);
				}
			});
			if (mark) markedElements.forEach((element) => {
				const markerValue = (markerCounterMap.get(element) || 0) - 1;
				markerCounterMap.set(element, markerValue);
				if (!markerValue) element.removeAttribute(markerName);
			});
			lockCount -= 1;
			if (!lockCount) {
				ariaHiddenCounterMap = /* @__PURE__ */ new WeakMap();
				uncontrolledElementsSet = /* @__PURE__ */ new WeakSet();
				markerCounterMap = /* @__PURE__ */ new WeakMap();
			}
		};
	}
	function markOthers(avoidElements, options = {}) {
		const { ariaHidden = false, mark = true } = options;
		return applyAttributeToOthers(avoidElements, ownerDocument(avoidElements[0]).body, ariaHidden, { mark });
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/internals/constants.mjs
	const DISABLED_TRANSITIONS_STYLE = { style: { transition: "none" } };
	const CLICK_TRIGGER_IDENTIFIER = "data-base-ui-click-trigger";
	/**
	* Used for dropdowns that usually strictly prefer top/bottom placements and
	* use `var(--available-height)` to limit their height.
	*/
	const DROPDOWN_COLLISION_AVOIDANCE = { fallbackAxisSide: "none" };
	/**
	* Used by regular popups that usually aren't scrollable and are allowed to
	* freely flip to any axis of placement.
	*/
	const POPUP_COLLISION_AVOIDANCE = { fallbackAxisSide: "end" };
	/**
	* Special visually hidden styles for the aria-owns owner element to ensure owned element
	* accessibility in iOS/Safari/VoiceControl.
	* The owner element is an empty span, so most of the common visually hidden styles are not needed.
	* @see https://github.com/floating-ui/floating-ui/issues/3403
	*/
	const ownerVisuallyHidden = {
		clipPath: "inset(50%)",
		position: "fixed",
		top: 0,
		left: 0
	};

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/floating-ui-react/components/FloatingPortal.mjs
	const PortalContext = /*#__PURE__*/ react.createContext(null);
	PortalContext.displayName = "PortalContext";
	const usePortalContext = () => react.useContext(PortalContext);
	const attr = createAttribute("portal");
	function useFloatingPortalNode(props = {}) {
		const { ref, container: containerProp, componentProps = EMPTY_OBJECT, elementProps } = props;
		const uniqueId = useId$2();
		const parentPortalNode = usePortalContext()?.portalNode;
		const [containerElement, setContainerElement] = react.useState(null);
		const [portalNode, setPortalNode] = react.useState(null);
		const setPortalNodeRef = useStableCallback((node) => {
			if (node !== null) setPortalNode(node);
		});
		const containerRef = react.useRef(null);
		useIsoLayoutEffect(() => {
			if (containerProp === null) {
				if (containerRef.current) {
					containerRef.current = null;
					setPortalNode(null);
					setContainerElement(null);
				}
				return;
			}
			const resolvedContainer = (containerProp && (isNode(containerProp) ? containerProp : containerProp.current)) ?? parentPortalNode ?? document.body;
			if (resolvedContainer == null) {
				if (containerRef.current) {
					containerRef.current = null;
					setPortalNode(null);
					setContainerElement(null);
				}
				return;
			}
			if (containerRef.current !== resolvedContainer) {
				containerRef.current = resolvedContainer;
				setPortalNode(null);
				setContainerElement(resolvedContainer);
			}
		}, [containerProp, parentPortalNode]);
		const portalElement = useRenderElement("div", componentProps, {
			ref: [ref, setPortalNodeRef],
			props: [{
				id: uniqueId,
				[attr]: ""
			}, elementProps]
		});
		const portalSubtree = containerElement && portalElement ? /*#__PURE__*/ react_dom.createPortal(portalElement, containerElement) : null;
		return {
			node: portalNode,
			nodeId: /*#__PURE__*/ react.isValidElement(portalElement) ? portalElement.props.id : void 0,
			subtree: portalSubtree
		};
	}
	/**
	* Portals the floating element into a given container element — by default,
	* outside of the app root and into the body.
	* This is necessary to ensure the floating element can appear outside any
	* potential parent containers that cause clipping (such as `overflow: hidden`),
	* while retaining its location in the React tree.
	* @see https://floating-ui.com/docs/FloatingPortal
	* @internal
	*/
	const FloatingPortal = /*#__PURE__*/ react.forwardRef(function FloatingPortal(componentProps, forwardedRef) {
		const { render, className, style, children, container, portalOwnerRole, ...elementProps } = componentProps;
		const { node: portalNode, nodeId: portalNodeId, subtree: portalSubtree } = useFloatingPortalNode({
			container,
			ref: forwardedRef,
			componentProps,
			elementProps
		});
		const beforeOutsideRef = react.useRef(null);
		const afterOutsideRef = react.useRef(null);
		const beforeInsideRef = react.useRef(null);
		const afterInsideRef = react.useRef(null);
		const [focusManagerState, setFocusManagerState] = react.useState(null);
		const focusInsideDisabledRef = react.useRef(false);
		const modal = focusManagerState?.modal;
		const open = focusManagerState?.open;
		const shouldRenderGuards = !!focusManagerState && !focusManagerState.modal && focusManagerState.open && !!portalNode;
		react.useEffect(() => {
			if (!portalNode || modal) return;
			function onFocus(event) {
				if (portalNode && event.relatedTarget && isOutsideEvent(event)) {
					if (event.type === "focusin") {
						if (focusInsideDisabledRef.current) {
							enableFocusInside(portalNode);
							focusInsideDisabledRef.current = false;
						}
					} else {
						disableFocusInside(portalNode);
						focusInsideDisabledRef.current = true;
					}
				}
			}
			return mergeCleanups(addEventListener(portalNode, "focusin", onFocus, true), addEventListener(portalNode, "focusout", onFocus, true));
		}, [portalNode, modal]);
		useIsoLayoutEffect(() => {
			if (!portalNode || open !== true || !focusInsideDisabledRef.current) return;
			enableFocusInside(portalNode);
			focusInsideDisabledRef.current = false;
		}, [open, portalNode]);
		const portalContextValue = react.useMemo(() => ({
			beforeOutsideRef,
			afterOutsideRef,
			beforeInsideRef,
			afterInsideRef,
			portalNode,
			setFocusManagerState
		}), [portalNode]);
		return /*#__PURE__*/ (0, react_jsx_runtime.jsxs)(react.Fragment, { children: [portalSubtree, /*#__PURE__*/ (0, react_jsx_runtime.jsxs)(PortalContext.Provider, {
			value: portalContextValue,
			children: [
				shouldRenderGuards && portalNode && /*#__PURE__*/ (0, react_jsx_runtime.jsx)(FocusGuard, {
					"data-type": "outside",
					ref: beforeOutsideRef,
					onFocus: (event) => {
						if (isOutsideEvent(event, portalNode)) beforeInsideRef.current?.focus();
						else {
							const domReference = focusManagerState ? focusManagerState.domReference : null;
							getPreviousTabbable(domReference)?.focus();
						}
					}
				}),
				shouldRenderGuards && portalNode && /*#__PURE__*/ (0, react_jsx_runtime.jsx)("span", {
					role: portalOwnerRole,
					"aria-owns": portalNodeId,
					style: ownerVisuallyHidden
				}),
				portalNode && /*#__PURE__*/ react_dom.createPortal(children, portalNode),
				shouldRenderGuards && portalNode && /*#__PURE__*/ (0, react_jsx_runtime.jsx)(FocusGuard, {
					"data-type": "outside",
					ref: afterOutsideRef,
					onFocus: (event) => {
						if (isOutsideEvent(event, portalNode)) afterInsideRef.current?.focus();
						else {
							const domReference = focusManagerState ? focusManagerState.domReference : null;
							getNextTabbable(domReference)?.focus();
							if (focusManagerState?.closeOnFocusOut) focusManagerState?.onOpenChange(false, createChangeEventDetails("focus-out", event.nativeEvent));
						}
					}
				})
			]
		})] });
	});
	FloatingPortal.displayName = "FloatingPortal";

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/floating-ui-react/utils/createEventEmitter.mjs
	function createEventEmitter() {
		const map = /* @__PURE__ */ new Map();
		return {
			emit(event, data) {
				map.get(event)?.forEach((listener) => listener(data));
			},
			on(event, listener) {
				if (!map.has(event)) map.set(event, /* @__PURE__ */ new Set());
				map.get(event).add(listener);
			},
			off(event, listener) {
				map.get(event)?.delete(listener);
			}
		};
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/floating-ui-react/components/FloatingTreeStore.mjs
/**
	* Stores and manages floating elements in a tree structure.
	* This is a backing store for the `FloatingTree` component.
	*/
	var FloatingTreeStore = class {
		nodesRef = { current: [] };
		events = createEventEmitter();
		addNode(node) {
			this.nodesRef.current.push(node);
		}
		removeNode(node) {
			const index = this.nodesRef.current.findIndex((n) => n === node);
			if (index !== -1) this.nodesRef.current.splice(index, 1);
		}
	};

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/floating-ui-react/components/FloatingTree.mjs
	const FloatingNodeContext = /*#__PURE__*/ react.createContext(null);
	FloatingNodeContext.displayName = "FloatingNodeContext";
	const FloatingTreeContext = /*#__PURE__*/ react.createContext(null);
	FloatingTreeContext.displayName = "FloatingTreeContext";
	const useFloatingParentNodeId = () => react.useContext(FloatingNodeContext)?.id || null;
	/**
	* Returns the nearest floating tree context, if available.
	*/
	const useFloatingTree = (externalTree) => {
		const contextTree = react.useContext(FloatingTreeContext);
		return externalTree ?? contextTree;
	};
	/**
	* Registers a node into the `FloatingTree`, returning its id.
	* @see https://floating-ui.com/docs/FloatingTree
	*/
	function useFloatingNodeId(externalTree) {
		const id = useId$2();
		const tree = useFloatingTree(externalTree);
		const parentId = useFloatingParentNodeId();
		useIsoLayoutEffect(() => {
			if (!id) return;
			const node = {
				id,
				parentId
			};
			tree?.addNode(node);
			return () => {
				tree?.removeNode(node);
			};
		}, [
			tree,
			id,
			parentId
		]);
		return id;
	}
	/**
	* Provides parent node context for nested floating elements.
	* @see https://floating-ui.com/docs/FloatingTree
	* @internal
	*/
	function FloatingNode(props) {
		const { children, id } = props;
		const parentId = useFloatingParentNodeId();
		return /*#__PURE__*/ (0, react_jsx_runtime.jsx)(FloatingNodeContext.Provider, {
			value: react.useMemo(() => ({
				id,
				parentId
			}), [id, parentId]),
			children
		});
	}
	/**
	* Provides context for nested floating elements when they are not children of
	* each other on the DOM.
	* This is not necessary in all cases, except when there must be explicit communication between parent and child floating elements. It is necessary for:
	* - The `bubbles` option in the `useDismiss()` Hook
	* - Nested virtual list navigation
	* - Nested floating elements that each open on hover
	* - Custom communication between parent and child floating elements
	* @see https://floating-ui.com/docs/FloatingTree
	* @internal
	*/
	function FloatingTree(props) {
		const { children, externalTree } = props;
		const tree = useRefWithInit(() => externalTree ?? new FloatingTreeStore()).current;
		return /*#__PURE__*/ (0, react_jsx_runtime.jsx)(FloatingTreeContext.Provider, {
			value: tree,
			children
		});
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/floating-ui-react/components/FloatingFocusManager.mjs
	function getEventType(event, lastInteractionType) {
		const win = getWindow(getTarget(event));
		if (event instanceof win.KeyboardEvent) return "keyboard";
		if (event instanceof win.FocusEvent) return lastInteractionType || "keyboard";
		if ("pointerType" in event) return event.pointerType || (isVirtualClick(event) ? "keyboard" : lastInteractionType || "mouse");
		if ("touches" in event) return "touch";
		if (event instanceof win.MouseEvent) return lastInteractionType || (event.detail === 0 ? "keyboard" : "mouse");
		return "";
	}
	const LIST_LIMIT = 20;
	let previouslyFocusedElements = [];
	function clearDisconnectedPreviouslyFocusedElements() {
		previouslyFocusedElements = previouslyFocusedElements.filter((entry) => {
			return entry.deref()?.isConnected;
		});
	}
	function addPreviouslyFocusedElement(element) {
		clearDisconnectedPreviouslyFocusedElements();
		if (element && getNodeName(element) !== "body") {
			previouslyFocusedElements.push(new WeakRef(element));
			if (previouslyFocusedElements.length > LIST_LIMIT) previouslyFocusedElements = previouslyFocusedElements.slice(-20);
		}
	}
	function getPreviouslyFocusedElement() {
		clearDisconnectedPreviouslyFocusedElements();
		return previouslyFocusedElements[previouslyFocusedElements.length - 1]?.deref();
	}
	function getFirstTabbableElement(container) {
		if (!container) return null;
		if (isTabbable(container)) return container;
		return tabbable(container)[0] || container;
	}
	function handleTabIndex(floatingFocusElement) {
		if (floatingFocusElement.hasAttribute("tabindex") && !floatingFocusElement.hasAttribute("data-tabindex")) return;
		if (!floatingFocusElement.getAttribute("role")?.includes("dialog")) return;
		const tabbableContent = focusable(floatingFocusElement).filter((element) => {
			const dataTabIndex = element.getAttribute("data-tabindex") || "";
			return isTabbable(element) || element.hasAttribute("data-tabindex") && !dataTabIndex.startsWith("-");
		});
		const tabIndex = floatingFocusElement.getAttribute("tabindex");
		if (tabbableContent.length === 0) {
			if (tabIndex !== "0") {
				floatingFocusElement.setAttribute("tabindex", "0");
				floatingFocusElement.setAttribute("data-tabindex", "0");
			}
		} else if (tabIndex !== "-1" || floatingFocusElement.hasAttribute("data-tabindex") && floatingFocusElement.getAttribute("data-tabindex") !== "-1") {
			floatingFocusElement.setAttribute("tabindex", "-1");
			floatingFocusElement.setAttribute("data-tabindex", "-1");
		}
	}
	/**
	* Provides focus management for the floating element.
	* @see https://floating-ui.com/docs/FloatingFocusManager
	* @internal
	*/
	function FloatingFocusManager(props) {
		const { context: store, children, disabled = false, initialFocus = true, returnFocus = true, explicitReturnFocus, restoreFocus = false, modal = true, closeOnFocusOut = true, openInteractionType = "", nextFocusableElement, previousFocusableElement, beforeContentFocusGuardRef, externalTree, getInsideElements } = props;
		const open = store.useState("open");
		const domReference = store.useState("domReferenceElement");
		const floating = store.useState("floatingElement");
		const { events, dataRef } = store.context;
		const getNodeId = useStableCallback(() => dataRef.current.floatingContext?.nodeId);
		const ignoreInitialFocus = initialFocus === false;
		const isUntrappedTypeableCombobox = isTypeableCombobox(domReference) && ignoreInitialFocus;
		const initialFocusRef = useValueAsRef(initialFocus);
		const returnFocusRef = useValueAsRef(returnFocus);
		const explicitReturnFocusRef = useValueAsRef(explicitReturnFocus);
		const openInteractionTypeRef = useValueAsRef(openInteractionType);
		const openRef = useValueAsRef(open);
		const tree = useFloatingTree(externalTree);
		const portalContext = usePortalContext();
		const preventReturnFocusRef = react.useRef(false);
		const isPointerDownRef = react.useRef(false);
		const pointerDownOutsideRef = react.useRef(false);
		const lastFocusedTabbableRef = react.useRef(null);
		const closeTypeRef = react.useRef("");
		const lastInteractionTypeRef = react.useRef("");
		const beforeGuardRef = react.useRef(null);
		const afterGuardRef = react.useRef(null);
		const mergedBeforeGuardRef = useMergedRefs(beforeGuardRef, beforeContentFocusGuardRef, portalContext?.beforeInsideRef);
		const mergedAfterGuardRef = useMergedRefs(afterGuardRef, portalContext?.afterInsideRef);
		const blurTimeout = useTimeout();
		const pointerDownTimeout = useTimeout();
		const restoreFocusFrame = useAnimationFrame();
		const isInsidePortal = portalContext != null;
		const floatingFocusElement = getFloatingFocusElement(floating);
		const getTabbableContent = useStableCallback((container = floatingFocusElement) => {
			return container ? tabbable(container) : [];
		});
		const getResolvedInsideElements = useStableCallback(() => getInsideElements?.().filter((element) => element != null) ?? []);
		react.useEffect(() => {
			if (disabled || !modal) return;
			function onKeyDown(event) {
				if (event.key === "Tab") {
					if (contains(floatingFocusElement, activeElement(ownerDocument(floatingFocusElement))) && getTabbableContent().length === 0 && !isUntrappedTypeableCombobox) stopEvent(event);
				}
			}
			const doc = ownerDocument(floatingFocusElement);
			return addEventListener(doc, "keydown", onKeyDown);
		}, [
			disabled,
			floatingFocusElement,
			modal,
			isUntrappedTypeableCombobox,
			getTabbableContent
		]);
		react.useEffect(() => {
			if (disabled || !open) return;
			const doc = ownerDocument(floatingFocusElement);
			function clearPointerDownOutside() {
				pointerDownOutsideRef.current = false;
			}
			function onPointerDown(event) {
				const target = getTarget(event);
				const insideElements = getResolvedInsideElements();
				const pointerTargetInside = contains(floating, target) || contains(domReference, target) || contains(portalContext?.portalNode, target) || insideElements.some((element) => element === target || contains(element, target));
				pointerDownOutsideRef.current = !pointerTargetInside;
				lastInteractionTypeRef.current = event.pointerType || "keyboard";
				if (closest(target, `[${"data-base-ui-click-trigger"}]`)) {
					isPointerDownRef.current = true;
					pointerDownTimeout.start(0, () => {
						isPointerDownRef.current = false;
					});
				}
			}
			function onKeyDown() {
				lastInteractionTypeRef.current = "keyboard";
			}
			return mergeCleanups(addEventListener(doc, "pointerdown", onPointerDown, true), addEventListener(doc, "pointerup", clearPointerDownOutside, true), addEventListener(doc, "pointercancel", clearPointerDownOutside, true), addEventListener(doc, "keydown", onKeyDown, true), clearPointerDownOutside);
		}, [
			disabled,
			floating,
			domReference,
			floatingFocusElement,
			open,
			portalContext,
			pointerDownTimeout,
			getResolvedInsideElements
		]);
		react.useEffect(() => {
			if (disabled || !closeOnFocusOut) return;
			const doc = ownerDocument(floatingFocusElement);
			function handlePointerDown() {
				isPointerDownRef.current = true;
				pointerDownTimeout.start(0, () => {
					isPointerDownRef.current = false;
				});
			}
			function handleFocusIn(event) {
				const target = getTarget(event);
				if (isTabbable(target)) lastFocusedTabbableRef.current = target;
			}
			function handleFocusOutside(event) {
				const relatedTarget = event.relatedTarget;
				const currentTarget = event.currentTarget;
				const target = getTarget(event);
				if (modal && relatedTarget == null && target != null && contains(floating, target)) addPreviouslyFocusedElement(target);
				queueMicrotask(() => {
					const nodeId = getNodeId();
					const triggers = store.context.triggerElements;
					const insideElements = getResolvedInsideElements();
					const isRelatedFocusGuard = relatedTarget?.hasAttribute(createAttribute("focus-guard")) && [
						beforeGuardRef.current,
						afterGuardRef.current,
						portalContext?.beforeInsideRef.current,
						portalContext?.afterInsideRef.current,
						portalContext?.beforeOutsideRef.current,
						portalContext?.afterOutsideRef.current,
						resolveRef(previousFocusableElement),
						resolveRef(nextFocusableElement)
					].includes(relatedTarget);
					const movedToUnrelatedNode = !(contains(domReference, relatedTarget) || contains(floating, relatedTarget) || contains(relatedTarget, floating) || contains(portalContext?.portalNode, relatedTarget) || insideElements.some((element) => element === relatedTarget || contains(element, relatedTarget)) || triggers.hasMatchingElement((trigger) => contains(trigger, relatedTarget)) || isRelatedFocusGuard || tree && (getNodeChildren(tree.nodesRef.current, nodeId).find((node) => contains(node.context?.elements.floating, relatedTarget) || contains(node.context?.elements.domReference, relatedTarget)) || getNodeAncestors(tree.nodesRef.current, nodeId).find((node) => [node.context?.elements.floating, getFloatingFocusElement(node.context?.elements.floating)].includes(relatedTarget) || node.context?.elements.domReference === relatedTarget)));
					if (currentTarget === domReference && floatingFocusElement) handleTabIndex(floatingFocusElement);
					if (restoreFocus && currentTarget !== domReference && !isElementVisible(target) && activeElement(doc) === doc.body) {
						if (isHTMLElement(floatingFocusElement)) {
							floatingFocusElement.focus();
							if (restoreFocus === "popup") {
								restoreFocusFrame.request(() => {
									floatingFocusElement.focus();
								});
								return;
							}
						}
						const tabbableContent = getTabbableContent();
						const prevTabbable = lastFocusedTabbableRef.current;
						const nodeToFocus = (prevTabbable && tabbableContent.includes(prevTabbable) ? prevTabbable : null) || tabbableContent[tabbableContent.length - 1] || floatingFocusElement;
						if (isHTMLElement(nodeToFocus)) nodeToFocus.focus();
					}
					if (dataRef.current.insideReactTree) {
						dataRef.current.insideReactTree = false;
						return;
					}
					if ((isUntrappedTypeableCombobox ? true : !modal) && relatedTarget && movedToUnrelatedNode && !isPointerDownRef.current && (isUntrappedTypeableCombobox || relatedTarget !== getPreviouslyFocusedElement())) {
						preventReturnFocusRef.current = true;
						store.setOpen(false, createChangeEventDetails(focusOut, event));
					}
				});
			}
			function markInsideReactTree() {
				if (pointerDownOutsideRef.current) return;
				dataRef.current.insideReactTree = true;
				blurTimeout.start(0, () => {
					dataRef.current.insideReactTree = false;
				});
			}
			const domReferenceElement = isHTMLElement(domReference) ? domReference : null;
			if (!floating && !domReferenceElement) return;
			return mergeCleanups(domReferenceElement && addEventListener(domReferenceElement, "focusout", handleFocusOutside), domReferenceElement && addEventListener(domReferenceElement, "pointerdown", handlePointerDown), floating && addEventListener(floating, "focusin", handleFocusIn), floating && addEventListener(floating, "focusout", handleFocusOutside), floating && portalContext && addEventListener(floating, "focusout", markInsideReactTree, true));
		}, [
			disabled,
			domReference,
			floating,
			floatingFocusElement,
			modal,
			tree,
			portalContext,
			store,
			closeOnFocusOut,
			restoreFocus,
			getTabbableContent,
			isUntrappedTypeableCombobox,
			getNodeId,
			dataRef,
			blurTimeout,
			pointerDownTimeout,
			restoreFocusFrame,
			nextFocusableElement,
			previousFocusableElement,
			getResolvedInsideElements
		]);
		react.useEffect(() => {
			if (disabled || !floating || !open) return;
			const portalNodes = Array.from(portalContext?.portalNode?.querySelectorAll(`[${createAttribute("portal")}]`) || []);
			const rootAncestorComboboxDomReference = (tree ? getNodeAncestors(tree.nodesRef.current, getNodeId()) : []).find((node) => isTypeableCombobox(node.context?.elements.domReference || null))?.context?.elements.domReference;
			const insideElements = [
				...[
					floating,
					...portalNodes,
					beforeGuardRef.current,
					afterGuardRef.current,
					portalContext?.beforeOutsideRef.current,
					portalContext?.afterOutsideRef.current,
					...getResolvedInsideElements()
				],
				rootAncestorComboboxDomReference,
				resolveRef(previousFocusableElement),
				resolveRef(nextFocusableElement),
				isUntrappedTypeableCombobox ? domReference : null
			].filter((x) => x != null);
			const ariaHiddenCleanup = markOthers(insideElements, {
				ariaHidden: modal || isUntrappedTypeableCombobox,
				mark: false
			});
			const markerInsideElements = [floating, ...portalNodes].filter((x) => x != null);
			const markerCleanup = markOthers(markerInsideElements);
			return () => {
				markerCleanup();
				ariaHiddenCleanup();
			};
		}, [
			open,
			disabled,
			domReference,
			floating,
			modal,
			portalContext,
			isUntrappedTypeableCombobox,
			tree,
			getNodeId,
			nextFocusableElement,
			previousFocusableElement,
			getResolvedInsideElements
		]);
		useIsoLayoutEffect(() => {
			if (!open || disabled || !isHTMLElement(floatingFocusElement)) return;
			closeTypeRef.current = "";
			lastInteractionTypeRef.current = "";
			const doc = ownerDocument(floatingFocusElement);
			const previouslyFocusedElement = activeElement(doc);
			queueMicrotask(() => {
				const initialFocusValueOrFn = initialFocusRef.current;
				const resolvedInitialFocus = typeof initialFocusValueOrFn === "function" ? initialFocusValueOrFn(openInteractionTypeRef.current || "") : initialFocusValueOrFn;
				if (resolvedInitialFocus === void 0 || resolvedInitialFocus === false) return;
				if (contains(floatingFocusElement, previouslyFocusedElement)) return;
				let focusableElements = null;
				const getDefaultFocusElement = () => {
					if (focusableElements == null) focusableElements = getTabbableContent(floatingFocusElement);
					return focusableElements[0] || floatingFocusElement;
				};
				let elToFocus;
				if (resolvedInitialFocus === true || resolvedInitialFocus === null) elToFocus = getDefaultFocusElement();
				else elToFocus = resolveRef(resolvedInitialFocus);
				elToFocus = elToFocus || getDefaultFocusElement();
				const hadFocusInside = contains(floatingFocusElement, activeElement(doc));
				const openEvent = dataRef.current.openEvent;
				const openedByVirtualPress = openEvent?.type === "mousedown" && isVirtualClick(openEvent);
				enqueueFocus(elToFocus, {
					sync: openedByVirtualPress,
					preventScroll: elToFocus === floatingFocusElement,
					shouldFocus() {
						if (!openRef.current) return false;
						if (hadFocusInside) return true;
						const currentActiveElement = activeElement(doc);
						return !(currentActiveElement !== elToFocus && contains(floatingFocusElement, currentActiveElement));
					}
				});
			});
		}, [
			disabled,
			open,
			floatingFocusElement,
			getTabbableContent,
			initialFocusRef,
			openInteractionTypeRef,
			openRef,
			dataRef
		]);
		const pendingReturnFocusRef = react.useRef(null);
		useIsoLayoutEffect(() => {
			if (disabled || !floatingFocusElement) {
				pendingReturnFocusRef.current = null;
				return;
			}
			if (pendingReturnFocusRef.current) {
				pendingReturnFocusRef.current.cancelled = true;
				pendingReturnFocusRef.current = null;
			}
			const doc = ownerDocument(floatingFocusElement);
			const elementFocusedBeforeOpen = activeElement(doc);
			const preferPreviousFocus = openInteractionTypeRef.current == null;
			addPreviouslyFocusedElement(elementFocusedBeforeOpen);
			function onOpenChangeLocal(details) {
				if (!details.open) closeTypeRef.current = getEventType(details.nativeEvent, lastInteractionTypeRef.current);
				if (details.reason === "focus-out" && details.triggerElement?.hasAttribute(createAttribute("focus-guard")) || details.reason === "trigger-hover" && details.nativeEvent.type === "mouseleave") preventReturnFocusRef.current = true;
				if (details.reason !== "outside-press") return;
				if (details.nested) preventReturnFocusRef.current = false;
				else if (isVirtualClick(details.nativeEvent) || isVirtualPointerEvent(details.nativeEvent)) preventReturnFocusRef.current = false;
				else {
					let isPreventScrollSupported = false;
					ownerDocument(floatingFocusElement).createElement("div").focus({ get preventScroll() {
						isPreventScrollSupported = true;
						return false;
					} });
					if (isPreventScrollSupported) preventReturnFocusRef.current = false;
					else preventReturnFocusRef.current = true;
				}
			}
			events.on("openchange", onOpenChangeLocal);
			function getReturnElement(closeType) {
				const returnFocusValueOrFn = returnFocusRef.current;
				let resolvedReturnFocusValue = typeof returnFocusValueOrFn === "function" ? returnFocusValueOrFn(closeType) : returnFocusValueOrFn;
				if (resolvedReturnFocusValue === void 0 || resolvedReturnFocusValue === false) return null;
				if (resolvedReturnFocusValue === null) resolvedReturnFocusValue = true;
				const referenceReturnElement = domReference?.isConnected ? domReference : null;
				const previousReturnElement = elementFocusedBeforeOpen?.isConnected && getNodeName(elementFocusedBeforeOpen) !== "body" ? elementFocusedBeforeOpen : null;
				let defaultReturnElement = preferPreviousFocus ? previousReturnElement || referenceReturnElement : referenceReturnElement || previousReturnElement;
				if (!defaultReturnElement) defaultReturnElement = getPreviouslyFocusedElement() || null;
				if (typeof resolvedReturnFocusValue === "boolean") return defaultReturnElement;
				return resolveRef(resolvedReturnFocusValue) || defaultReturnElement || null;
			}
			return () => {
				events.off("openchange", onOpenChangeLocal);
				const activeEl = activeElement(doc);
				const insideElements = getResolvedInsideElements();
				const isFocusInsideFloatingTree = contains(floating, activeEl) || insideElements.some((element) => element === activeEl || contains(element, activeEl)) || tree && getNodeChildren(tree.nodesRef.current, getNodeId(), false).some((node) => contains(node.context?.elements.floating, activeEl));
				const returnFocusValueOrFn = returnFocusRef.current;
				const closeType = closeTypeRef.current;
				const returnElement = getReturnElement(closeType);
				const job = { cancelled: false };
				pendingReturnFocusRef.current = job;
				queueMicrotask(() => {
					if (pendingReturnFocusRef.current === job) pendingReturnFocusRef.current = null;
					const tabbableReturnElement = getFirstTabbableElement(returnElement);
					const hasExplicitReturnFocus = explicitReturnFocusRef.current ?? typeof returnFocusValueOrFn !== "boolean";
					if (!job.cancelled && returnFocusValueOrFn && !preventReturnFocusRef.current && isHTMLElement(tabbableReturnElement) && (!hasExplicitReturnFocus && tabbableReturnElement !== activeEl && activeEl !== doc.body ? isFocusInsideFloatingTree : true)) {
						const focusOptions = { preventScroll: true };
						if (closeType === "keyboard") focusOptions.focusVisible = true;
						tabbableReturnElement.focus(focusOptions);
					}
					preventReturnFocusRef.current = false;
				});
			};
		}, [
			disabled,
			floating,
			floatingFocusElement,
			returnFocusRef,
			explicitReturnFocusRef,
			openInteractionTypeRef,
			events,
			tree,
			domReference,
			getNodeId,
			getResolvedInsideElements
		]);
		useIsoLayoutEffect(() => {
			if (!webkit || open || !floating) return;
			const activeEl = activeElement(ownerDocument(floating));
			if (!isHTMLElement(activeEl) || !isTypeableElement(activeEl)) return;
			if (contains(floating, activeEl)) activeEl.blur();
		}, [open, floating]);
		useIsoLayoutEffect(() => {
			if (disabled || !portalContext) return;
			portalContext.setFocusManagerState({
				modal,
				closeOnFocusOut,
				open,
				onOpenChange: store.setOpen,
				domReference
			});
			return () => {
				portalContext.setFocusManagerState(null);
			};
		}, [
			disabled,
			portalContext,
			modal,
			open,
			store,
			closeOnFocusOut,
			domReference
		]);
		useIsoLayoutEffect(() => {
			if (disabled || !floatingFocusElement) return;
			handleTabIndex(floatingFocusElement);
			return () => {
				queueMicrotask(clearDisconnectedPreviouslyFocusedElements);
			};
		}, [disabled, floatingFocusElement]);
		const shouldRenderGuards = !disabled && (modal ? !isUntrappedTypeableCombobox : true) && (isInsidePortal || modal);
		return /*#__PURE__*/ (0, react_jsx_runtime.jsxs)(react.Fragment, { children: [
			shouldRenderGuards && /*#__PURE__*/ (0, react_jsx_runtime.jsx)(FocusGuard, {
				"data-type": "inside",
				ref: mergedBeforeGuardRef,
				onFocus: (event) => {
					if (modal) {
						const els = getTabbableContent();
						enqueueFocus(els[els.length - 1]);
					} else if (portalContext?.portalNode) {
						preventReturnFocusRef.current = false;
						if (isOutsideEvent(event, portalContext.portalNode)) getNextTabbable(domReference)?.focus();
						else resolveRef(previousFocusableElement ?? portalContext.beforeOutsideRef)?.focus();
					}
				}
			}),
			children,
			shouldRenderGuards && /*#__PURE__*/ (0, react_jsx_runtime.jsx)(FocusGuard, {
				"data-type": "inside",
				ref: mergedAfterGuardRef,
				onFocus: (event) => {
					if (modal) enqueueFocus(getTabbableContent()[0]);
					else if (portalContext?.portalNode) {
						if (closeOnFocusOut) preventReturnFocusRef.current = true;
						if (isOutsideEvent(event, portalContext.portalNode)) getPreviousTabbable(domReference)?.focus();
						else resolveRef(nextFocusableElement ?? portalContext.afterOutsideRef)?.focus();
					}
				}
			})
		] });
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/floating-ui-react/hooks/useClick.mjs
/**
	* Opens or closes the floating element when clicking the reference element.
	* @see https://floating-ui.com/docs/useClick
	*/
	function useClick(store, props = {}) {
		const { enabled = true, event: eventOption = "click", toggle = true, ignoreMouse = false, stickIfOpen = true, touchOpenDelay = 0, reason = triggerPress } = props;
		const dataRef = store.context.dataRef;
		const pointerTypeRef = react.useRef(void 0);
		const frame = useAnimationFrame();
		const touchOpenTimeout = useTimeout();
		const reference = react.useMemo(() => {
			function setOpenWithTouchDelay(nextOpen, nativeEvent, target, pointerType) {
				const details = createChangeEventDetails(reason, nativeEvent, target);
				if (nextOpen && pointerType === "touch" && touchOpenDelay > 0) touchOpenTimeout.start(touchOpenDelay, () => {
					store.setOpen(true, details);
				});
				else store.setOpen(nextOpen, details);
			}
			function getNextOpen(open, currentTarget, isClickLikeOpenEvent) {
				const openEvent = dataRef.current.openEvent;
				const hasClickedOnInactiveTrigger = store.select("domReferenceElement") !== currentTarget;
				if (open && hasClickedOnInactiveTrigger) return true;
				if (!open) return true;
				if (!toggle) return true;
				if (openEvent && (typeof stickIfOpen === "function" ? stickIfOpen() : stickIfOpen)) return !isClickLikeOpenEvent(openEvent.type);
				return false;
			}
			return {
				onPointerDown(event) {
					pointerTypeRef.current = isMouseLikePointerType(event.pointerType, true) && isVirtualPointerEvent(event.nativeEvent) ? "virtual" : event.pointerType;
				},
				onMouseDown(event) {
					const pointerType = pointerTypeRef.current;
					const nativeEvent = event.nativeEvent;
					const open = store.select("open");
					if (event.button !== 0 || eventOption === "click" || isMouseLikePointerType(pointerType, true) && ignoreMouse) return;
					const nextOpen = getNextOpen(open, event.currentTarget, (openEventType) => openEventType === "click" || openEventType === "mousedown");
					const target = getTarget(nativeEvent);
					const isTypeable = isTypeableElement(target);
					if (isTypeable || pointerType === "virtual") {
						setOpenWithTouchDelay(nextOpen, nativeEvent, isTypeable ? target : event.currentTarget, pointerType);
						return;
					}
					const eventCurrentTarget = event.currentTarget;
					frame.request(() => {
						setOpenWithTouchDelay(nextOpen, nativeEvent, eventCurrentTarget, pointerType);
					});
				},
				onClick(event) {
					if (eventOption === "mousedown-only") return;
					const pointerType = pointerTypeRef.current;
					if (eventOption === "mousedown" && pointerType) {
						pointerTypeRef.current = void 0;
						return;
					}
					if (isMouseLikePointerType(pointerType, true) && ignoreMouse) return;
					setOpenWithTouchDelay(getNextOpen(store.select("open"), event.currentTarget, (openEventType) => openEventType === "click" || openEventType === "mousedown" || openEventType === "keydown" || openEventType === "keyup"), event.nativeEvent, event.currentTarget, pointerType);
				},
				onKeyDown() {
					pointerTypeRef.current = void 0;
				}
			};
		}, [
			dataRef,
			eventOption,
			ignoreMouse,
			reason,
			store,
			stickIfOpen,
			toggle,
			frame,
			touchOpenTimeout,
			touchOpenDelay
		]);
		return react.useMemo(() => enabled ? { reference } : EMPTY_OBJECT, [enabled, reference]);
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/floating-ui-react/hooks/useDismiss.mjs
	function alwaysFalse() {
		return false;
	}
	function normalizeProp(normalizable) {
		return {
			escapeKey: typeof normalizable === "boolean" ? normalizable : normalizable?.escapeKey ?? false,
			outsidePress: typeof normalizable === "boolean" ? normalizable : normalizable?.outsidePress ?? true
		};
	}
	/**
	* Closes the floating element when a dismissal is requested — by default, when
	* the user presses the `escape` key or outside of the floating element.
	* @see https://floating-ui.com/docs/useDismiss
	*/
	function useDismiss(store, props = {}) {
		const { enabled = true, escapeKey: escapeKey$1 = true, outsidePress: outsidePressProp = true, outsidePressEvent = "sloppy", referencePress = alwaysFalse, bubbles, externalTree } = props;
		const open = store.useState("open");
		const floatingElement = store.useState("floatingElement");
		const { dataRef, events } = store.context;
		const tree = useFloatingTree(externalTree);
		const outsidePressFn = useStableCallback(typeof outsidePressProp === "function" ? outsidePressProp : () => false);
		const outsidePress$1 = typeof outsidePressProp === "function" ? outsidePressFn : outsidePressProp;
		const outsidePressEnabled = outsidePress$1 !== false;
		const getOutsidePressEventProp = useStableCallback(() => outsidePressEvent);
		const { escapeKey: escapeKeyBubbles, outsidePress: outsidePressBubbles } = normalizeProp(bubbles);
		const pressStartedInsideRef = react.useRef(false);
		const pressStartPreventedRef = react.useRef(false);
		const suppressNextOutsideClickRef = react.useRef(false);
		const sawPressWhileOpenRef = react.useRef(false);
		const isComposingRef = react.useRef(false);
		const currentPointerTypeRef = react.useRef("");
		const touchStateRef = react.useRef(null);
		const cancelDismissOnEndTimeout = useTimeout();
		const clearInsideReactTreeTimeout = useTimeout();
		const compositionTimeout = useTimeout();
		const clearInsideReactTree = useStableCallback(() => {
			clearInsideReactTreeTimeout.clear();
			dataRef.current.insideReactTree = false;
		});
		const hasBlockingChild = useStableCallback((bubbleKey) => {
			const nodeId = dataRef.current.floatingContext?.nodeId;
			return (tree ? getNodeChildren(tree.nodesRef.current, nodeId) : []).some((child) => child.context?.open && !child.context.dataRef.current[bubbleKey]);
		});
		const isEventWithinOwnElements = useStableCallback((event) => {
			return isEventTargetWithin(event, store.select("floatingElement")) || isEventTargetWithin(event, store.select("domReferenceElement"));
		});
		const closeOnReferencePress = useStableCallback((event) => {
			if (!referencePress()) return;
			store.setOpen(false, createChangeEventDetails(triggerPress, event.nativeEvent));
		});
		const closeOnEscapeKeyDown = useStableCallback((event) => {
			if (!open || !enabled || !escapeKey$1 || event.key !== "Escape") return;
			const native = isReactEvent(event) ? event.nativeEvent : event;
			if (isComposingRef.current || native.isComposing) return;
			if (!escapeKeyBubbles && hasBlockingChild("__escapeKeyBubbles")) return;
			const eventDetails = createChangeEventDetails(escapeKey, native);
			store.setOpen(false, eventDetails);
			if (!eventDetails.isCanceled) event.preventDefault();
			if (!escapeKeyBubbles && !eventDetails.isPropagationAllowed) event.stopPropagation();
		});
		const markInsideReactTree = useStableCallback(() => {
			dataRef.current.insideReactTree = true;
			clearInsideReactTreeTimeout.start(0, clearInsideReactTree);
		});
		const markPressStartedInsideReactTree = useStableCallback((event) => {
			if (!open || !enabled || event.button !== 0) return;
			const target = getTarget(event.nativeEvent);
			if (!contains(store.select("floatingElement"), target)) return;
			if (!pressStartedInsideRef.current) {
				pressStartedInsideRef.current = true;
				pressStartPreventedRef.current = false;
			}
		});
		const markInsidePressStartPrevented = useStableCallback((event) => {
			if (!open || !enabled) return;
			if (!(event.defaultPrevented || event.nativeEvent.defaultPrevented)) return;
			if (pressStartedInsideRef.current) pressStartPreventedRef.current = true;
		});
		react.useEffect(() => {
			function handleOpenChange(details) {
				if (!details.open) sawPressWhileOpenRef.current = false;
			}
			events.on("openchange", handleOpenChange);
			return () => {
				events.off("openchange", handleOpenChange);
			};
		}, [events]);
		react.useEffect(() => clearInsideReactTree, [clearInsideReactTree]);
		react.useEffect(() => {
			if (!open || !enabled) {
				if (!open) {
					sawPressWhileOpenRef.current = false;
					isComposingRef.current = false;
					currentPointerTypeRef.current = "";
					touchStateRef.current = null;
				}
				return clearInsideReactTree;
			}
			dataRef.current.__escapeKeyBubbles = escapeKeyBubbles;
			dataRef.current.__outsidePressBubbles = outsidePressBubbles;
			const preventedPressSuppressionTimeout = new Timeout();
			const doc = ownerDocument(floatingElement);
			function handleCompositionStart() {
				compositionTimeout.clear();
				isComposingRef.current = true;
			}
			function handleCompositionEnd() {
				isComposingRef.current = true;
				compositionTimeout.start(webkit ? 5 : 0, () => {
					isComposingRef.current = false;
				});
			}
			function suppressImmediateOutsideClickAfterPreventedStart() {
				suppressNextOutsideClickRef.current = true;
				preventedPressSuppressionTimeout.start(0, () => {
					suppressNextOutsideClickRef.current = false;
				});
			}
			function resetPressStartState() {
				pressStartedInsideRef.current = false;
				pressStartPreventedRef.current = false;
			}
			function getOutsidePressEvent() {
				const type = currentPointerTypeRef.current;
				const computedType = type === "pen" || !type ? "mouse" : type;
				const outsidePressEventValue = getOutsidePressEventProp();
				const resolved = typeof outsidePressEventValue === "function" ? outsidePressEventValue() : outsidePressEventValue;
				if (typeof resolved === "string") return resolved;
				return resolved[computedType];
			}
			function shouldIgnoreEvent(event) {
				const computedOutsidePressEvent = getOutsidePressEvent();
				return computedOutsidePressEvent === "intentional" && event.type !== "click" || computedOutsidePressEvent === "sloppy" && event.type === "click";
			}
			function isEventWithinFloatingTree(event) {
				const nodeId = dataRef.current.floatingContext?.nodeId;
				const targetIsInsideChildren = tree && getNodeChildren(tree.nodesRef.current, nodeId).some((node) => isEventTargetWithin(event, node.context?.elements.floating));
				return isEventWithinOwnElements(event) || targetIsInsideChildren;
			}
			function closeOnPressOutside(event) {
				if (shouldIgnoreEvent(event)) {
					if (event.type !== "click" && !isEventWithinOwnElements(event)) {
						preventedPressSuppressionTimeout.clear();
						suppressNextOutsideClickRef.current = false;
					}
					clearInsideReactTree();
					return;
				}
				if (dataRef.current.insideReactTree) {
					clearInsideReactTree();
					return;
				}
				const target = getTarget(event);
				const inertSelector = `[${createAttribute("inert")}]`;
				const targetRoot = isElement(target) ? target.getRootNode() : null;
				const markers = Array.from((isShadowRoot(targetRoot) ? targetRoot : ownerDocument(store.select("floatingElement"))).querySelectorAll(inertSelector));
				const triggers = store.context.triggerElements;
				if (target && (triggers.hasElement(target) || triggers.hasMatchingElement((trigger) => contains(trigger, target)))) return;
				let targetRootAncestor = isElement(target) ? target : null;
				while (targetRootAncestor && !isLastTraversableNode(targetRootAncestor)) {
					const nextParent = getParentNode(targetRootAncestor);
					if (isLastTraversableNode(nextParent) || !isElement(nextParent)) break;
					targetRootAncestor = nextParent;
				}
				if (markers.length && isElement(target) && !isRootElement(target) && !contains(target, store.select("floatingElement")) && markers.every((marker) => !contains(targetRootAncestor, marker))) return;
				if (isHTMLElement(target) && !("touches" in event)) {
					const lastTraversableNode = isLastTraversableNode(target);
					const style = getComputedStyle$1(target);
					const scrollRe = /auto|scroll/;
					const isScrollableX = lastTraversableNode || scrollRe.test(style.overflowX);
					const isScrollableY = lastTraversableNode || scrollRe.test(style.overflowY);
					const canScrollX = isScrollableX && target.clientWidth > 0 && target.scrollWidth > target.clientWidth;
					const canScrollY = isScrollableY && target.clientHeight > 0 && target.scrollHeight > target.clientHeight;
					const isRTL = style.direction === "rtl";
					const pressedVerticalScrollbar = canScrollY && (isRTL ? event.offsetX <= target.offsetWidth - target.clientWidth : event.offsetX > target.clientWidth);
					const pressedHorizontalScrollbar = canScrollX && event.offsetY > target.clientHeight;
					if (pressedVerticalScrollbar || pressedHorizontalScrollbar) return;
				}
				if (isEventWithinFloatingTree(event)) return;
				if (getOutsidePressEvent() === "intentional") {
					if (event.detail !== 0 && !isVirtualClick(event) && !sawPressWhileOpenRef.current) return;
					if (suppressNextOutsideClickRef.current) {
						preventedPressSuppressionTimeout.clear();
						suppressNextOutsideClickRef.current = false;
						return;
					}
				}
				if (typeof outsidePress$1 === "function" && !outsidePress$1(event)) return;
				if (hasBlockingChild("__outsidePressBubbles")) return;
				store.setOpen(false, createChangeEventDetails(outsidePress, event));
				clearInsideReactTree();
			}
			function handlePointerDown(event) {
				if (getOutsidePressEvent() !== "sloppy" || event.pointerType === "touch" || !store.select("open") || !enabled || isEventWithinOwnElements(event)) return;
				closeOnPressOutside(event);
			}
			function handleTouchStart(event) {
				if (getOutsidePressEvent() !== "sloppy" || !store.select("open") || !enabled || isEventWithinOwnElements(event)) return;
				const touch = event.touches[0];
				if (touch) {
					touchStateRef.current = {
						startTime: Date.now(),
						startX: touch.clientX,
						startY: touch.clientY,
						dismissOnTouchEnd: false,
						dismissOnMouseDown: true
					};
					cancelDismissOnEndTimeout.start(1e3, () => {
						if (touchStateRef.current) {
							touchStateRef.current.dismissOnTouchEnd = false;
							touchStateRef.current.dismissOnMouseDown = false;
						}
					});
				}
			}
			function addTargetEventListenerOnce(event, listener) {
				const target = getTarget(event);
				if (!target) return;
				const unsubscribe = addEventListener(target, event.type, () => {
					listener(event);
					unsubscribe();
				});
			}
			function handleTouchStartCapture(event) {
				currentPointerTypeRef.current = "touch";
				addTargetEventListenerOnce(event, handleTouchStart);
			}
			function closeOnPressOutsideCapture(event) {
				cancelDismissOnEndTimeout.clear();
				if (event.type === "pointerdown") {
					if (event.button === 0) sawPressWhileOpenRef.current = true;
					currentPointerTypeRef.current = event.pointerType;
				}
				if (event.type === "mousedown" && touchStateRef.current && !touchStateRef.current.dismissOnMouseDown) return;
				addTargetEventListenerOnce(event, (targetEvent) => {
					if (targetEvent.type === "pointerdown") handlePointerDown(targetEvent);
					else closeOnPressOutside(targetEvent);
				});
			}
			function handlePressEndCapture(event) {
				if (event.type === "pointercancel") sawPressWhileOpenRef.current = false;
				if (!pressStartedInsideRef.current) return;
				const pressStartedInsideDefaultPrevented = pressStartPreventedRef.current;
				resetPressStartState();
				if (getOutsidePressEvent() !== "intentional") return;
				if (event.type === "pointercancel") {
					if (pressStartedInsideDefaultPrevented) suppressImmediateOutsideClickAfterPreventedStart();
					return;
				}
				if (isEventWithinFloatingTree(event)) return;
				if (pressStartedInsideDefaultPrevented) {
					suppressImmediateOutsideClickAfterPreventedStart();
					return;
				}
				if (typeof outsidePress$1 === "function" && !outsidePress$1(event)) return;
				preventedPressSuppressionTimeout.clear();
				suppressNextOutsideClickRef.current = true;
				clearInsideReactTree();
			}
			function handleTouchMove(event) {
				if (getOutsidePressEvent() !== "sloppy" || !touchStateRef.current || isEventWithinOwnElements(event)) return;
				const touch = event.touches[0];
				if (!touch) return;
				const deltaX = Math.abs(touch.clientX - touchStateRef.current.startX);
				const deltaY = Math.abs(touch.clientY - touchStateRef.current.startY);
				const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
				if (distance > 5) touchStateRef.current.dismissOnTouchEnd = true;
				if (distance > 10) {
					closeOnPressOutside(event);
					cancelDismissOnEndTimeout.clear();
					touchStateRef.current = null;
				}
			}
			function handleTouchMoveCapture(event) {
				addTargetEventListenerOnce(event, handleTouchMove);
			}
			function handleTouchEnd(event) {
				if (getOutsidePressEvent() !== "sloppy" || !touchStateRef.current || isEventWithinOwnElements(event)) return;
				if (touchStateRef.current.dismissOnTouchEnd) closeOnPressOutside(event);
				cancelDismissOnEndTimeout.clear();
				touchStateRef.current = null;
			}
			function handleTouchEndCapture(event) {
				addTargetEventListenerOnce(event, handleTouchEnd);
			}
			const unsubscribe = mergeCleanups(escapeKey$1 && mergeCleanups(addEventListener(doc, "keydown", closeOnEscapeKeyDown), addEventListener(doc, "compositionstart", handleCompositionStart), addEventListener(doc, "compositionend", handleCompositionEnd)), outsidePressEnabled && mergeCleanups(addEventListener(doc, "click", closeOnPressOutsideCapture, true), addEventListener(doc, "pointerdown", closeOnPressOutsideCapture, true), addEventListener(doc, "pointerup", handlePressEndCapture, true), addEventListener(doc, "pointercancel", handlePressEndCapture, true), addEventListener(doc, "mousedown", closeOnPressOutsideCapture, true), addEventListener(doc, "mouseup", handlePressEndCapture, true), addEventListener(doc, "touchstart", handleTouchStartCapture, {
				capture: true,
				passive: true
			}), addEventListener(doc, "touchmove", handleTouchMoveCapture, {
				capture: true,
				passive: true
			}), addEventListener(doc, "touchend", handleTouchEndCapture, {
				capture: true,
				passive: true
			})));
			return () => {
				unsubscribe();
				preventedPressSuppressionTimeout.clear();
				resetPressStartState();
				suppressNextOutsideClickRef.current = false;
			};
		}, [
			dataRef,
			floatingElement,
			escapeKey$1,
			outsidePressEnabled,
			outsidePress$1,
			open,
			enabled,
			escapeKeyBubbles,
			outsidePressBubbles,
			closeOnEscapeKeyDown,
			clearInsideReactTree,
			getOutsidePressEventProp,
			hasBlockingChild,
			isEventWithinOwnElements,
			tree,
			store,
			cancelDismissOnEndTimeout,
			compositionTimeout
		]);
		const reference = react.useMemo(() => ({
			onKeyDown: closeOnEscapeKeyDown,
			onPointerDown: closeOnReferencePress,
			onClick: closeOnReferencePress
		}), [closeOnEscapeKeyDown, closeOnReferencePress]);
		const floating = react.useMemo(() => ({
			onKeyDown: closeOnEscapeKeyDown,
			onPointerDown: markInsidePressStartPrevented,
			onMouseDown: markInsidePressStartPrevented,
			onClickCapture: markInsideReactTree,
			onMouseDownCapture(event) {
				markInsideReactTree();
				markPressStartedInsideReactTree(event);
			},
			onPointerDownCapture(event) {
				markInsideReactTree();
				markPressStartedInsideReactTree(event);
			},
			onMouseUpCapture: markInsideReactTree,
			onTouchEndCapture: markInsideReactTree,
			onTouchMoveCapture: markInsideReactTree
		}), [
			closeOnEscapeKeyDown,
			markInsideReactTree,
			markPressStartedInsideReactTree,
			markInsidePressStartPrevented
		]);
		return react.useMemo(() => enabled ? {
			reference,
			floating,
			trigger: reference
		} : {}, [
			enabled,
			reference,
			floating
		]);
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/floating-ui-react/hooks/useSyncedFloatingRootContext.mjs
/**
	* Narrowed to the store members this hook uses so consumers do not need to provide
	* unrelated store capabilities.
	*/
	/**
	* Keeps the provided FloatingRootStore in sync with the provided PopupStore.
	*/
	function useSyncedFloatingRootContext(options) {
		const { popupStore, treatPopupAsFloatingElement = false, floatingRootContext: store, floatingId, nested, onOpenChange } = options;
		const open = popupStore.useState("open");
		const referenceElement = popupStore.useState("activeTriggerElement");
		const floatingElement = popupStore.useState(treatPopupAsFloatingElement ? "popupElement" : "positionerElement");
		const handleOpenChange = onOpenChange;
		popupStore.useSyncedValue("floatingId", floatingId);
		useIsoLayoutEffect(() => {
			const valuesToSync = {
				open,
				floatingId,
				referenceElement,
				floatingElement
			};
			if (isElement(referenceElement)) valuesToSync.domReferenceElement = referenceElement;
			if (store.state.positionReference === store.state.referenceElement) valuesToSync.positionReference = referenceElement;
			store.update(valuesToSync);
		}, [
			open,
			floatingId,
			referenceElement,
			floatingElement,
			store
		]);
		store.context.onOpenChange = handleOpenChange;
		store.context.nested = nested;
		return store;
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/internals/useUnmountAfterClose.mjs
/**
	* Keeps a popup mounted through its closing animation and unmounts it once the animation
	* finishes, unless the close cycle opted out through `preventUnmountOnClose`.
	* Store-agnostic: hosts sync `mounted` and `transitionStatus` wherever they need them.
	*
	* @returns `forceUnmount` unmounts the popup immediately. It is a no-op once the popup is already
	*   unmounted, so calling it after the automatic unmount doesn't repeat the completion callback,
	*   and a call while the popup is open only takes effect if a close commits in the same batch.
	*/
	function useUnmountAfterClose(parameters) {
		const { open, ref, preventUnmountOnClose, setPreventUnmountOnClose: setPreventUnmountOnCloseParam, onUnmount, animateInitialOpen } = parameters;
		const setPreventUnmountOnClose = useStableCallback(setPreventUnmountOnCloseParam);
		const { mounted, setMounted, transitionStatus } = useTransitionStatus(open, false, false, animateInitialOpen);
		const preventUnmountingOnClose = open ? false : preventUnmountOnClose;
		useIsoLayoutEffect(() => {
			if (open) setPreventUnmountOnClose(false);
		}, [open, setPreventUnmountOnClose]);
		const mountedRef = react.useRef(mounted);
		const pendingUnmountRef = react.useRef(false);
		const rerender = useForcedRerendering();
		const unmount = () => {
			mountedRef.current = false;
			setMounted(false);
			onUnmount();
		};
		useIsoLayoutEffect(() => {
			mountedRef.current = mounted;
			if (pendingUnmountRef.current) {
				pendingUnmountRef.current = false;
				if (!open && mounted) unmount();
			}
		});
		const forceUnmount = useStableCallback(() => {
			if (!mountedRef.current) return;
			if (open) {
				pendingUnmountRef.current = true;
				rerender();
				return;
			}
			unmount();
		});
		useOpenChangeComplete({
			enabled: mounted && !open && !preventUnmountingOnClose,
			open,
			ref,
			onComplete() {
				if (!open) forceUnmount();
			}
		});
		return {
			mounted,
			transitionStatus,
			preventUnmountingOnClose,
			forceUnmount
		};
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/utils/popups/popupStoreUtils.mjs
	const FOCUSABLE_POPUP_PROPS = {
		tabIndex: -1,
		[FOCUSABLE_ATTRIBUTE]: ""
	};
	/**
	* Attaches a Root's store to a handle for this component's committed lifetime. Popup Roots render
	* it before their interactions and user children so its layout effect runs before descendant layout
	* effects. This lets descendants call the handle during the Root's initial commit without attaching
	* during render, which would leak suspended or abandoned stores. Store subscribers are notified by
	* `attachStore` in this ordinary layout phase, where React permits synchronous updates.
	*
	* Popup Roots must render this component only when a handle is present so handle-less Roots avoid
	* mounting an extra fiber and layout effect.
	*/
	function PopupHandleAttachment({ handle, store }) {
		useIsoLayoutEffect(() => {
			return handle.attachStore(store);
		}, [handle, store]);
		return null;
	}
	function syncTriggerCount(store) {
		const triggerCount = store.context.triggerElements.size;
		if (store.select("open") && store.state.triggerCount !== triggerCount) store.set("triggerCount", triggerCount);
	}
	/**
	* Returns a stable callback ref that registers/unregisters the trigger element in the store.
	*
	* Stable so a downstream ref merger that retains the callback it was first given still reaches the
	* trigger's current store. The registration is tracked as a `(store, id, element)` triple, so
	* unregistering targets the store the element was actually registered in.
	*
	* Since the callback never changes, the caller must re-run it from a layout effect keyed on
	* `[store, id]` to migrate an already-registered element. That effect is also what registers the
	* element in the first place when `id` only resolves after the first commit (React 17's `useId`
	* fallback), because the register call made while the id is still `undefined` does nothing.
	*
	* @param id Id of the trigger.
	* @param store The Store instance where the trigger should be registered.
	*/
	function useTriggerRegistration(id, store) {
		const registrationRef = react.useRef(null);
		return useStableCallback((element) => {
			const registration = registrationRef.current;
			if (registration !== null) {
				if (registration.element === element && registration.store === store && registration.id === id) return;
				registrationRef.current = null;
				const registeredStore = registration.store;
				if (registeredStore.context.triggerElements.getById(registration.id) === registration.element) {
					registeredStore.context.triggerElements.delete(registration.id);
					syncTriggerCount(registeredStore);
				}
			}
			if (element !== null && id !== void 0) {
				registrationRef.current = {
					store,
					id,
					element
				};
				store.context.triggerElements.add(id, element);
				syncTriggerCount(store);
			}
		});
	}
	function createPopupOpenState(state, open, trigger, preventUnmountOnClose = false) {
		let preventUnmountingOnClose = state.preventUnmountingOnClose;
		if (open) preventUnmountingOnClose = false;
		else if (preventUnmountOnClose) preventUnmountingOnClose = true;
		const triggerId = trigger?.id ?? null;
		let activeTriggerId = state.activeTriggerId;
		let activeTriggerElement = state.activeTriggerElement;
		if (triggerId || open) {
			activeTriggerId = triggerId;
			activeTriggerElement = trigger ?? null;
		}
		return {
			open,
			preventUnmountingOnClose,
			activeTriggerId,
			activeTriggerElement,
			openedWithoutTrigger: open ? trigger == null : state.openedWithoutTrigger
		};
	}
	function attachPreventUnmountOnClose(eventDetails) {
		let preventUnmountOnClose = false;
		eventDetails.preventUnmountOnClose = () => {
			preventUnmountOnClose = true;
		};
		return () => preventUnmountOnClose;
	}
	/**
	* Sets up trigger data forwarding to the store.
	*
	* @param triggerId Id of the trigger.
	* @param triggerElementRef Ref for the trigger DOM element.
	* @param store The Store instance managing the popup state.
	* @param stateUpdates An object with state updates to apply when the trigger is active.
	*/
	function useTriggerDataForwarding(triggerId, triggerElementRef, store, stateUpdates) {
		const isMountedByThisTrigger = store.useState("isMountedByTrigger", triggerId);
		const baseRegisterTrigger = useTriggerRegistration(triggerId, store);
		const applyTriggerData = useStableCallback((element) => {
			const open = store.select("open");
			const activeTriggerId = store.select("activeTriggerId");
			if (activeTriggerId === triggerId) {
				const changes = {
					activeTriggerElement: element,
					...open ? stateUpdates : null
				};
				store.update(changes);
				return;
			}
			if (activeTriggerId == null && open && !store.state.openedWithoutTrigger) {
				const changes = {
					activeTriggerId: triggerId ?? null,
					activeTriggerElement: element,
					...stateUpdates
				};
				store.update(changes);
			}
		});
		const registerTrigger = useStableCallback((element) => {
			baseRegisterTrigger(element);
			if (element) applyTriggerData(element);
		});
		useIsoLayoutEffect(() => {
			registerTrigger(triggerElementRef.current);
			return () => registerTrigger(null);
		}, [
			registerTrigger,
			triggerElementRef,
			store,
			triggerId
		]);
		useIsoLayoutEffect(() => {
			if (isMountedByThisTrigger) {
				const changes = {
					activeTriggerElement: triggerElementRef.current,
					...stateUpdates
				};
				store.update(changes);
			}
		}, [
			isMountedByThisTrigger,
			store,
			triggerElementRef,
			...Object.values(stateUpdates)
		]);
		return {
			registerTrigger,
			isMountedByThisTrigger
		};
	}
	/**
	* Keeps trigger registration state synchronized while the popup is open.
	*
	* When a popup opens without an explicit trigger id and exactly one trigger is registered, that
	* trigger is claimed as the active trigger, unless the open request deliberately carried no trigger
	* (`openedWithoutTrigger`). When the active trigger id is still registered but its
	* element changed, the active element is refreshed. When the active trigger id is missing from the
	* registry but the same element is still registered under a different id (e.g. the rendered trigger
	* carries its own DOM `id` that differs from Base UI's internal trigger id), the active id is
	* reassociated to the registered id instead of being treated as lost. When the active trigger
	* unregisters, the default path preserves existing ownership so non-closing popup families do not
	* silently claim a different trigger while staying open.
	*
	* If `closeOnActiveTriggerUnmount` is enabled, unregistering a previously resolved active trigger
	* requests a close after a microtask so a same-tick replacement trigger with the same id can
	* register first. An active trigger id that has not matched a registered trigger yet is treated as
	* pending and does not request a close.
	*
	* This should be called on the Root part.
	*
	* @param store The Store instance managing the popup state.
	* @param options Options for active trigger unmount behavior.
	*/
	function useImplicitActiveTrigger(store, options = {}) {
		const { closeOnActiveTriggerUnmount = false } = options;
		const resolvedActiveTriggerIdRef = react.useRef(null);
		const open = store.useState("open");
		const reactiveTriggerCount = store.useState("triggerCount");
		const activeTriggerId = store.useState("activeTriggerId");
		const reactiveActiveTriggerElement = store.useState("activeTriggerElement");
		useIsoLayoutEffect(() => {
			if (!open) {
				resolvedActiveTriggerIdRef.current = null;
				if (store.state.triggerCount !== 0) store.set("triggerCount", 0);
				if (store.state.openedWithoutTrigger) store.set("openedWithoutTrigger", false);
				return;
			}
			const triggerCount = store.context.triggerElements.size;
			const stateUpdates = {};
			if (store.state.triggerCount !== triggerCount) stateUpdates.triggerCount = triggerCount;
			const currentActiveTriggerId = store.select("activeTriggerId");
			let lostActiveTriggerId = null;
			if (currentActiveTriggerId) {
				const activeTriggerElement = store.context.triggerElements.getById(currentActiveTriggerId);
				if (!activeTriggerElement) {
					for (const [triggerId, triggerElement] of store.context.triggerElements.entries()) if (triggerElement === store.state.activeTriggerElement) {
						stateUpdates.activeTriggerId = triggerId;
						stateUpdates.activeTriggerElement = triggerElement;
						resolvedActiveTriggerIdRef.current = triggerId;
						break;
					}
					if (stateUpdates.activeTriggerId === void 0) {
						if (resolvedActiveTriggerIdRef.current === currentActiveTriggerId) lostActiveTriggerId = currentActiveTriggerId;
						else resolvedActiveTriggerIdRef.current = null;
					}
				} else {
					resolvedActiveTriggerIdRef.current = currentActiveTriggerId;
					if (activeTriggerElement !== store.state.activeTriggerElement) stateUpdates.activeTriggerElement = activeTriggerElement;
				}
			} else resolvedActiveTriggerIdRef.current = null;
			if (!lostActiveTriggerId && !currentActiveTriggerId && !store.state.openedWithoutTrigger && triggerCount === 1) {
				const iteratorResult = store.context.triggerElements.entries().next();
				if (!iteratorResult.done) {
					const [implicitTriggerId, implicitTriggerElement] = iteratorResult.value;
					stateUpdates.activeTriggerId = implicitTriggerId;
					stateUpdates.activeTriggerElement = implicitTriggerElement;
					resolvedActiveTriggerIdRef.current = implicitTriggerId;
				}
			}
			if (stateUpdates.triggerCount !== void 0 || stateUpdates.activeTriggerId !== void 0 || stateUpdates.activeTriggerElement !== void 0) store.update(stateUpdates);
			if (lostActiveTriggerId) {
				if (closeOnActiveTriggerUnmount) queueMicrotask(() => {
					if (store.select("open") && store.select("activeTriggerId") === lostActiveTriggerId && !store.context.triggerElements.getById(lostActiveTriggerId)) {
						const eventDetails = createChangeEventDetails(none);
						store.setOpen(false, eventDetails);
						if (!eventDetails.isCanceled) store.update({
							activeTriggerId: null,
							activeTriggerElement: null
						});
					}
				});
			}
		}, [
			open,
			store,
			reactiveTriggerCount,
			activeTriggerId,
			reactiveActiveTriggerElement,
			closeOnActiveTriggerUnmount
		]);
	}
	/**
	* Manages the mounted state of the popup.
	* Sets up the transition status listeners and handles unmounting when needed.
	* Updates the `mounted`, `transitionStatus`, and `preventUnmountingOnClose` states in the store.
	*
	* @param open Whether the popup is open.
	* @param store The Store instance managing the popup state.
	* @param onUnmount Optional callback to be called when the popup is unmounted.
	* @param animateInitialOpen Whether a popup that mounts already open should still play its enter
	*   transition. Defaults to `false`, so content that was open on the first render (a `defaultOpen`
	*   popup on page load, SSR'd markup) appears without animating. Opt in for popups whose subtree
	*   only mounts in response to something the user did, such as a submenu inside a menu popup.
	*
	* @returns A function to forcibly unmount the popup. It is a no-op once the popup is already
	*   unmounted, so calling it after the automatic unmount doesn't repeat the completion callback.
	*/
	function useOpenStateTransitions(open, store, onUnmount, animateInitialOpen) {
		const { mounted, transitionStatus, forceUnmount } = useUnmountAfterClose({
			open,
			ref: store.context.popupRef,
			preventUnmountOnClose: store.useState("preventUnmountingOnClose"),
			setPreventUnmountOnClose: (preventUnmountOnClose) => store.set("preventUnmountingOnClose", preventUnmountOnClose),
			animateInitialOpen,
			onUnmount() {
				store.update({
					activeTriggerId: null,
					activeTriggerElement: null,
					mounted: false,
					preventUnmountingOnClose: false
				});
				onUnmount?.();
				store.context.onOpenChangeComplete?.(false);
			}
		});
		useRefWithInit(() => {
			store.set("mounted", mounted);
			return null;
		});
		store.useSyncedValues({
			mounted,
			transitionStatus
		});
		return {
			forceUnmount,
			transitionStatus
		};
	}
	function usePopupInteractionProps(store, statePart) {
		store.useSyncedValues(statePart);
		useIsoLayoutEffect(() => () => {
			store.update({
				activeTriggerProps: EMPTY_OBJECT,
				inactiveTriggerProps: EMPTY_OBJECT,
				popupProps: EMPTY_OBJECT
			});
		}, [store]);
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/utils/popups/popupTriggerMap.mjs
/**
	* Development-only reverse index of element to registered id, keyed by the owning map.
	*
	* Registration would otherwise have to scan every entry to detect an element claimed by two ids,
	* making the mount of many triggers sharing one handle quadratic. Kept module-scoped, lazily
	* initialized, and read only from `process.env.NODE_ENV` guards so production builds drop it along
	* with the checks.
	*/
	let devElementIdsByMap;
	function getDevElementIds(map) {
		devElementIdsByMap ??= /* @__PURE__ */ new WeakMap();
		let elementIds = devElementIdsByMap.get(map);
		if (!elementIds) {
			elementIds = /* @__PURE__ */ new WeakMap();
			devElementIdsByMap.set(map, elementIds);
		}
		return elementIds;
	}
	/**
	* Data structure to keep track of popup trigger elements by their IDs.
	*
	* Element lookups iterate the id map rather than maintaining a parallel Set. Registration is O(1),
	* while `hasElement` and `hasMatchingElement` are linear in the number of triggers.
	*/
	var PopupTriggerMap = class {
		idMap = /* @__PURE__ */ new Map();
		/**
		* Adds a trigger element with the given ID.
		*
		* Note: The provided element is assumed to not be registered under multiple IDs.
		*/
		add(id, element) {
			{
				const elementIds = getDevElementIds(this);
				const existingId = elementIds.get(element);
				if (existingId !== void 0 && existingId !== id) throw new Error("Base UI: A trigger element cannot be registered under multiple IDs in PopupTriggerMap.");
				const previousElement = this.idMap.get(id);
				if (previousElement !== void 0 && previousElement !== element) elementIds.delete(previousElement);
				elementIds.set(element, id);
			}
			this.idMap.set(id, element);
		}
		/**
		* Removes the trigger element with the given ID.
		*/
		delete(id) {
			{
				const element = this.idMap.get(id);
				if (element !== void 0) devElementIdsByMap?.get(this)?.delete(element);
			}
			this.idMap.delete(id);
		}
		/**
		* Whether the given element is registered as a trigger.
		*/
		hasElement(element) {
			for (const registered of this.idMap.values()) if (registered === element) return true;
			return false;
		}
		/**
		* Whether there is a registered trigger element matching the given predicate.
		*/
		hasMatchingElement(predicate) {
			for (const element of this.idMap.values()) if (predicate(element)) return true;
			return false;
		}
		/**
		* Returns the trigger element associated with the given ID, or undefined if no such element exists.
		*/
		getById(id) {
			return this.idMap.get(id);
		}
		/**
		* Returns an iterable of all registered trigger entries, where each entry is a tuple of [id, element].
		*/
		entries() {
			return this.idMap.entries();
		}
		/**
		* Returns an iterable of all registered trigger elements.
		*/
		elements() {
			return this.idMap.values();
		}
		/**
		* Returns the number of registered trigger elements.
		*/
		get size() {
			return this.idMap.size;
		}
	};

// \0wp-global:react
	var require__wp_global_react = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		module.exports = window.React;
	}));

// node_modules/.store/use-sync-external-store@1.7.0-jHNF5n8408rkWhZ5NHKclA/node_modules/use-sync-external-store/cjs/use-sync-external-store-shim.development.js
/**
	* @license React
	* use-sync-external-store-shim.development.js
	*
	* Copyright (c) Meta Platforms, Inc. and affiliates.
	*
	* This source code is licensed under the MIT license found in the
	* LICENSE file in the root directory of this source tree.
	*/
	var require_use_sync_external_store_shim_development = /* @__PURE__ */ __commonJSMin(((exports) => {
		(function() {
			function is(x, y) {
				return x === y && (0 !== x || 1 / x === 1 / y) || x !== x && y !== y;
			}
			function useSyncExternalStore$2(subscribe, getSnapshot) {
				didWarnOld18Alpha || void 0 === React.startTransition || (didWarnOld18Alpha = !0, console.error("You are using an outdated, pre-release alpha of React 18 that does not support useSyncExternalStore. The use-sync-external-store shim will not work correctly. Upgrade to a newer pre-release."));
				var value = getSnapshot();
				if (!didWarnUncachedGetSnapshot) {
					var cachedValue = getSnapshot();
					objectIs(value, cachedValue) || (console.error("The result of getSnapshot should be cached to avoid an infinite loop"), didWarnUncachedGetSnapshot = !0);
				}
				cachedValue = useState({ inst: {
					value,
					getSnapshot
				} });
				var inst = cachedValue[0].inst, forceUpdate = cachedValue[1];
				useLayoutEffect(function() {
					inst.value = value;
					inst.getSnapshot = getSnapshot;
					checkIfSnapshotChanged(inst) && forceUpdate({ inst });
				}, [
					subscribe,
					value,
					getSnapshot
				]);
				useEffect(function() {
					checkIfSnapshotChanged(inst) && forceUpdate({ inst });
					return subscribe(function() {
						checkIfSnapshotChanged(inst) && forceUpdate({ inst });
					});
				}, [subscribe]);
				useDebugValue(value);
				return value;
			}
			function checkIfSnapshotChanged(inst) {
				var latestGetSnapshot = inst.getSnapshot;
				inst = inst.value;
				try {
					var nextValue = latestGetSnapshot();
					return !objectIs(inst, nextValue);
				} catch (error) {
					return !0;
				}
			}
			function useSyncExternalStore$1(subscribe, getSnapshot) {
				return getSnapshot();
			}
			"undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
			var React = require__wp_global_react(), objectIs = "function" === typeof Object.is ? Object.is : is, useState = React.useState, useEffect = React.useEffect, useLayoutEffect = React.useLayoutEffect, useDebugValue = React.useDebugValue, didWarnOld18Alpha = !1, didWarnUncachedGetSnapshot = !1, shim = "undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement ? useSyncExternalStore$1 : useSyncExternalStore$2;
			exports.useSyncExternalStore = void 0 !== React.useSyncExternalStore ? React.useSyncExternalStore : shim;
			"undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
		})();
	}));

// node_modules/.store/use-sync-external-store@1.7.0-jHNF5n8408rkWhZ5NHKclA/node_modules/use-sync-external-store/shim/index.js
	var require_shim = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		module.exports = require_use_sync_external_store_shim_development();
	}));

// node_modules/.store/use-sync-external-store@1.7.0-jHNF5n8408rkWhZ5NHKclA/node_modules/use-sync-external-store/cjs/use-sync-external-store-shim/with-selector.development.js
/**
	* @license React
	* use-sync-external-store-shim/with-selector.development.js
	*
	* Copyright (c) Meta Platforms, Inc. and affiliates.
	*
	* This source code is licensed under the MIT license found in the
	* LICENSE file in the root directory of this source tree.
	*/
	var require_with_selector_development = /* @__PURE__ */ __commonJSMin(((exports) => {
		(function() {
			function is(x, y) {
				return x === y && (0 !== x || 1 / x === 1 / y) || x !== x && y !== y;
			}
			"undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
			var React = require__wp_global_react(), shim = require_shim(), objectIs = "function" === typeof Object.is ? Object.is : is, useSyncExternalStore = shim.useSyncExternalStore, useRef = React.useRef, useEffect = React.useEffect, useMemo = React.useMemo, useDebugValue = React.useDebugValue;
			exports.useSyncExternalStoreWithSelector = function(subscribe, getSnapshot, getServerSnapshot, selector, isEqual) {
				var instRef = useRef(null);
				if (null === instRef.current) {
					var inst = {
						hasValue: !1,
						value: null
					};
					instRef.current = inst;
				} else inst = instRef.current;
				instRef = useMemo(function() {
					function memoizedSelector(nextSnapshot) {
						if (!hasMemo) {
							hasMemo = !0;
							memoizedSnapshot = nextSnapshot;
							nextSnapshot = selector(nextSnapshot);
							if (void 0 !== isEqual && inst.hasValue) {
								var currentSelection = inst.value;
								if (isEqual(currentSelection, nextSnapshot)) return memoizedSelection = currentSelection;
							}
							return memoizedSelection = nextSnapshot;
						}
						currentSelection = memoizedSelection;
						if (objectIs(memoizedSnapshot, nextSnapshot)) return currentSelection;
						var nextSelection = selector(nextSnapshot);
						if (void 0 !== isEqual && isEqual(currentSelection, nextSelection)) return memoizedSnapshot = nextSnapshot, currentSelection;
						memoizedSnapshot = nextSnapshot;
						return memoizedSelection = nextSelection;
					}
					var hasMemo = !1, memoizedSnapshot, memoizedSelection, maybeGetServerSnapshot = void 0 === getServerSnapshot ? null : getServerSnapshot;
					return [function() {
						return memoizedSelector(getSnapshot());
					}, null === maybeGetServerSnapshot ? void 0 : function() {
						return memoizedSelector(maybeGetServerSnapshot());
					}];
				}, [
					getSnapshot,
					getServerSnapshot,
					selector,
					isEqual
				]);
				var value = useSyncExternalStore(subscribe, instRef[0], instRef[1]);
				useEffect(function() {
					inst.hasValue = !0;
					inst.value = value;
				}, [value]);
				useDebugValue(value);
				return value;
			};
			"undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
		})();
	}));

// node_modules/.store/use-sync-external-store@1.7.0-jHNF5n8408rkWhZ5NHKclA/node_modules/use-sync-external-store/shim/with-selector.js
	var require_with_selector = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		module.exports = require_with_selector_development();
	}));

// node_modules/.store/@base-ui/utils@0.5.0--7My7Lubseca8je9LSEweA/node_modules/@base-ui/utils/fastHooks.mjs
	const hooks = [];
	let currentInstance = void 0;
	function getInstance() {
		return currentInstance;
	}
	function register$1(hook) {
		hooks.push(hook);
	}
	/**
	* Wraps a component function to enable performance optimizations for internal hooks.
	*
	* **Performance Optimization:**
	* Components wrapped with `fastComponent` have access to a shared "instance" context that enables
	* specialized hook implementations to batch operations and reduce overhead. The wrapper creates a
	* stable instance object that persists across renders, sets it as the current context, calls
	* registered hooks before and after rendering, then clears the context. The primary benefit is
	* with `useStore`, where multiple store subscriptions within the same component are collapsed into
	* a single `useSyncExternalStore` subscription per store, significantly reducing re-render overhead.
	* This optimization is only active on React 19+; on earlier versions `useStore` falls back to a
	* separate subscription per call.
	*
	* **Requirements:**
	* - The component function should follow standard React component patterns
	* - `useStore` calls must keep a stable order and count across renders, as batched hooks are
	*   matched by call index
	* - Do not rely on the instance context outside of specialized hooks
	*
	* @param fn - The component function to wrap
	* @returns A wrapped component with the same signature as the input function
	*
	* @example
	* ```tsx
	* // Wrapping a component to enable optimized useStore batching
	* export const TooltipRoot = fastComponent(function TooltipRoot(props) {
	*   // These useStore calls share a single subscription
	*   const open = useStore(store, (state) => state.open);
	*   const disabled = useStore(store, (state) => state.disabled);
	*   const value = useStore(store, (state) => state.value);
	*   // ...
	* });
	* ```
	*/
	function fastComponent(fn) {
		const FastComponent = (props, forwardedRef) => {
			const instance = useRefWithInit(createInstance).current;
			let result;
			try {
				currentInstance = instance;
				for (const hook of hooks) hook.before(instance);
				result = fn(props, forwardedRef);
				for (const hook of hooks) hook.after(instance);
				instance.didInitialize = true;
			} finally {
				currentInstance = void 0;
			}
			return result;
		};
		FastComponent.displayName = fn.displayName || fn.name;
		return FastComponent;
	}
	/**
	* Wraps a component function with ref forwarding to enable performance optimizations for internal hooks.
	*
	* This is a convenience wrapper that combines `fastComponent` with `React.forwardRef`, enabling
	* both performance optimizations and proper ref forwarding. See `fastComponent` for details on
	* the performance benefits.
	*
	* @param fn - The component function that accepts props and a forwarded ref
	* @returns A wrapped component with ref forwarding enabled
	*
	* @example
	* ```tsx
	* // Wrapping a component with ref forwarding and optimized hooks
	* export const TooltipTrigger = fastComponentRef(function TooltipTrigger(
	*   props,
	*   forwardedRef
	* ) {
	*   const store = useContext(TooltipContext);
	*   const open = useStore(store, (state) => state.open);
	*   // ... component logic with ref
	*   return <button ref={forwardedRef} {...props} />;
	* });
	* ```
	*/
	function fastComponentRef(fn) {
		return /*#__PURE__*/ react.forwardRef(fastComponent(fn));
	}
	function createInstance() {
		return { didInitialize: false };
	}

// node_modules/.store/@base-ui/utils@0.5.0--7My7Lubseca8je9LSEweA/node_modules/@base-ui/utils/store/useStore.mjs
	var import_shim = require_shim();
	var import_with_selector = require_with_selector();
	const useStoreImplementation = isReactVersionAtLeast(19) ? useStoreFast : useStoreLegacy;
	function useStore(store, selector, a1, a2, a3) {
		return useStoreImplementation(store, selector, a1, a2, a3);
	}
	function useStoreR19(store, selector, a1, a2, a3) {
		const getSelection = react.useCallback(() => selector(store.getSnapshot(), a1, a2, a3), [
			store,
			selector,
			a1,
			a2,
			a3
		]);
		return (0, import_shim.useSyncExternalStore)(store.subscribe, getSelection, getSelection);
	}
	register$1({
		before(instance) {
			instance.syncIndex = 0;
			if (!instance.didInitialize) {
				instance.syncTick = 1;
				instance.syncHooks = [];
				instance.didChangeStore = true;
				instance.getSnapshot = () => {
					let didChange = false;
					for (let i = 0; i < instance.syncHooks.length; i += 1) {
						const hook = instance.syncHooks[i];
						const value = hook.selector(hook.store.state, hook.a1, hook.a2, hook.a3);
						if (!Object.is(hook.value, value)) {
							didChange = true;
							hook.value = value;
						}
					}
					if (didChange) instance.syncTick += 1;
					return instance.syncTick;
				};
			}
		},
		after(instance) {
			if (instance.syncHooks.length > 0) {
				if (instance.didChangeStore) {
					instance.didChangeStore = false;
					instance.subscribe = (onStoreChange) => {
						const stores = /* @__PURE__ */ new Set();
						for (const hook of instance.syncHooks) stores.add(hook.store);
						const unsubscribes = [];
						for (const store of stores) unsubscribes.push(store.subscribe(onStoreChange));
						return () => {
							for (const unsubscribe of unsubscribes) unsubscribe();
						};
					};
				}
				(0, import_shim.useSyncExternalStore)(instance.subscribe, instance.getSnapshot, instance.getSnapshot);
			}
		}
	});
	function useStoreFast(store, selector, a1, a2, a3) {
		const instance = getInstance();
		if (!instance) return useStoreR19(store, selector, a1, a2, a3);
		const index = instance.syncIndex;
		instance.syncIndex += 1;
		let hook;
		if (!instance.didInitialize) {
			hook = {
				store,
				selector,
				a1,
				a2,
				a3,
				value: selector(store.getSnapshot(), a1, a2, a3)
			};
			instance.syncHooks.push(hook);
		} else {
			hook = instance.syncHooks[index];
			if (hook.store !== store || hook.selector !== selector || !Object.is(hook.a1, a1) || !Object.is(hook.a2, a2) || !Object.is(hook.a3, a3)) {
				if (hook.store !== store) instance.didChangeStore = true;
				hook.store = store;
				hook.selector = selector;
				hook.a1 = a1;
				hook.a2 = a2;
				hook.a3 = a3;
				hook.value = selector(store.getSnapshot(), a1, a2, a3);
			}
		}
		return hook.value;
	}
	function useStoreLegacy(store, selector, a1, a2, a3) {
		return (0, import_with_selector.useSyncExternalStoreWithSelector)(store.subscribe, store.getSnapshot, store.getSnapshot, (state) => selector(state, a1, a2, a3));
	}

// node_modules/.store/@base-ui/utils@0.5.0--7My7Lubseca8je9LSEweA/node_modules/@base-ui/utils/store/Store.mjs
/**
	* A data store implementation that allows subscribing to state changes and updating the state.
	* It uses an observer pattern to notify subscribers when the state changes.
	*/
	var Store = class {
		/**
		* Creates a store with the given initial state, constructing the class it is called on.
		* Calling it on a generic base class (e.g. `ReactStore.create(...)`) constructs that
		* class but degrades the inferred instance type to `Store`; use `new` there instead.
		*/
		static create(state) {
			return new this(state);
		}
		/**
		* The current state of the store.
		* This property is updated immediately when the state changes as a result of calling {@link setState}, {@link update}, or {@link set}.
		* To subscribe to state changes, use the {@link useState} method. The value returned by {@link useState} is updated after the component renders (similarly to React's useState).
		* The values can be used directly (to avoid subscribing to the store) in effects or event handlers.
		*
		* Do not modify properties in state directly. Instead, use the provided methods to ensure proper state management and listener notification.
		*/
		constructor(state) {
			this.state = state;
			this.listeners = /* @__PURE__ */ new Set();
			this.updateTick = 0;
		}
		/**
		* Registers a listener that will be called whenever the store's state changes.
		*
		* @param fn The listener function to be called on state changes.
		* @returns A function to unsubscribe the listener.
		*/
		subscribe = (fn) => {
			this.listeners.add(fn);
			return () => {
				this.listeners.delete(fn);
			};
		};
		/**
		* Returns the current state of the store.
		*/
		getSnapshot = () => {
			return this.state;
		};
		/**
		* Updates the entire store's state and notifies all registered listeners.
		*
		* @param newState The new state to set for the store.
		*/
		setState(newState) {
			if (this.state === newState) return;
			this.state = newState;
			this.updateTick += 1;
			const currentTick = this.updateTick;
			for (const listener of this.listeners) {
				if (currentTick !== this.updateTick) return;
				listener(newState);
			}
		}
		/**
		* Merges the provided changes into the current state and notifies listeners if there are changes.
		* Each value must match its state key. Pass an exact known subset rather than a broad
		* `Partial<State>`, which may contain `undefined` for required state fields.
		*
		* @param changes An object containing the changes to apply to the current state.
		*/
		update(changes) {
			for (const key in changes) if (!Object.is(this.state[key], changes[key])) {
				this.setState({
					...this.state,
					...changes
				});
				return;
			}
		}
		/**
		* Sets a specific key in the store's state to a new value and notifies listeners if the value has changed.
		*
		* @param key The key in the store's state to update.
		* @param value The new value to set for the specified key.
		*/
		set(key, value) {
			if (!Object.is(this.state[key], value)) this.setState({
				...this.state,
				[key]: value
			});
		}
		/**
		* Gives the state a new reference and updates all registered listeners.
		*/
		notifyAll() {
			const newState = { ...this.state };
			this.setState(newState);
		}
		use(selector, a1, a2, a3) {
			return useStore(this, selector, a1, a2, a3);
		}
	};

// node_modules/.store/@base-ui/utils@0.5.0--7My7Lubseca8je9LSEweA/node_modules/@base-ui/utils/store/ReactStore.mjs
/**
	* A Store that supports controlled state keys, non-reactive values and provides utility methods for React.
	*/
	var ReactStore = class extends Store {
		/**
		* Creates a new ReactStore instance.
		*
		* @param state Initial state of the store.
		* @param context Non-reactive context values.
		* @param selectors Optional selectors for use with `useState`.
		*/
		constructor(state, context = {}, selectors) {
			super(state);
			this.context = context;
			this.selectors = selectors;
		}
		/**
		* Non-reactive values such as refs, callbacks, etc.
		*/
		/**
		* Synchronizes a single external value into the store.
		*
		* Note that the while the value in `state` is updated immediately, the value returned
		* by `useState` is updated before the next render (similarly to React's `useState`).
		*/
		useSyncedValue(key, value) {
			react.useDebugValue(key);
			const store = this;
			useIsoLayoutEffect(() => {
				if (store.state[key] !== value) store.set(key, value);
			}, [
				store,
				key,
				value
			]);
		}
		/**
		* Synchronizes a single external value into the store and
		* cleans it up (sets to `undefined`) on unmount.
		*
		* Note that the while the value in `state` is updated immediately, the value returned
		* by `useState` is updated before the next render (similarly to React's `useState`).
		*/
		useSyncedValueWithCleanup(key, value) {
			const store = this;
			useIsoLayoutEffect(() => {
				if (store.state[key] !== value) store.set(key, value);
				return () => {
					store.set(key, void 0);
				};
			}, [
				store,
				key,
				value
			]);
		}
		/**
		* Synchronizes multiple external values into the store.
		* Each value must match its state key. Pass an exact known subset rather than a broad
		* `Partial<State>`, which may contain `undefined` for required state fields.
		*
		* Note that the while the values in `state` are updated immediately, the values returned
		* by `useState` are updated before the next render (similarly to React's `useState`).
		*
		* @param statePart An exact subset of state fields to synchronize. Unknown keys are not accepted.
		*/
		useSyncedValues(statePart) {
			const store = this;
			{
				react.useDebugValue(statePart, (p) => Object.keys(p));
				const keys = react.useRef(Object.keys(statePart)).current;
				const nextKeys = Object.keys(statePart);
				if (keys.length !== nextKeys.length || keys.some((key, index) => key !== nextKeys[index])) console.error("ReactStore.useSyncedValues expects the same prop keys on every render. Keys should be stable.");
			}
			const dependencies = Object.values(statePart);
			useIsoLayoutEffect(() => {
				store.update(statePart);
			}, [store, ...dependencies]);
		}
		/**
		* Registers a controllable prop pair (`controlled`, `defaultValue`) for a specific key. If `controlled`
		* is non-undefined, the store's state at `key` is updated to match `controlled`.
		*/
		useControlledProp(key, controlled) {
			react.useDebugValue(key);
			const store = this;
			const isControlled = controlled !== void 0;
			useIsoLayoutEffect(() => {
				if (isControlled && !Object.is(store.state[key], controlled)) store.setState({
					...store.state,
					[key]: controlled
				});
			}, [
				store,
				key,
				controlled,
				isControlled
			]);
			{
				const cache = this.controlledValues ??= /* @__PURE__ */ new Map();
				if (!cache.has(key)) cache.set(key, isControlled);
				const previouslyControlled = cache.get(key);
				if (previouslyControlled !== void 0 && previouslyControlled !== isControlled) console.error(`A component is changing the ${previouslyControlled ? "" : "un"}controlled state of ${key.toString()} to be ${previouslyControlled ? "un" : ""}controlled. Elements should not switch from uncontrolled to controlled (or vice versa).`);
			}
		}
		/** Gets the current value from the store using a selector with the provided key.
		*
		* @param key Key of the selector to use.
		*/
		select(key, a1, a2, a3) {
			return (0, this.selectors[key])(this.state, a1, a2, a3);
		}
		/**
		* Returns a value from the store's state using a selector function.
		* Used to subscribe to specific parts of the state.
		* This methods causes a rerender whenever the selected state changes.
		*
		* @param key Key of the selector to use.
		*/
		useState(key, a1, a2, a3) {
			react.useDebugValue(key);
			return useStore(this, this.selectors[key], a1, a2, a3);
		}
		/**
		* Wraps a function with `useStableCallback` to ensure it has a stable reference
		* and assigns it to the context.
		*
		* @param key Key of the event callback. Must be a function in the context.
		* @param fn Function to assign.
		*/
		useContextCallback(key, fn) {
			react.useDebugValue(key);
			const stableFunction = useStableCallback(fn ?? NOOP);
			this.context[key] = stableFunction;
		}
		/**
		* Returns a stable setter function for a specific key in the store's state.
		* It's commonly used to pass as a ref callback to React elements.
		*
		* @param key Key of the state to set.
		*/
		useStateSetter(key) {
			const ref = react.useRef(void 0);
			if (ref.current === void 0) ref.current = (value) => {
				this.set(key, value);
			};
			return ref.current;
		}
		/**
		* Observes changes derived from the store's selectors and calls the listener when the selected value changes.
		*
		* @param key Key of the selector to observe.
		* @param listener Listener function called when the selector result changes.
		*/
		observe(selector, listener) {
			let selectFn;
			if (typeof selector === "function") selectFn = selector;
			else selectFn = this.selectors[selector];
			let prevValue = selectFn(this.state);
			listener(prevValue, prevValue, this);
			return this.subscribe((nextState) => {
				const nextValue = selectFn(nextState);
				if (!Object.is(prevValue, nextValue)) {
					const oldValue = prevValue;
					prevValue = nextValue;
					listener(nextValue, oldValue, this);
				}
			});
		}
	};

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/floating-ui-react/components/FloatingRootStore.mjs
	const selectors$1 = {
		open: (state) => state.open,
		transitionStatus: (state) => state.transitionStatus,
		domReferenceElement: (state) => state.domReferenceElement,
		referenceElement: (state) => state.positionReference ?? state.referenceElement,
		floatingElement: (state) => state.floatingElement,
		floatingId: (state) => state.floatingId
	};
	var FloatingRootStore = class extends ReactStore {
		constructor(options) {
			const { syncOnly, nested, onOpenChange, triggerElements, ...initialState } = options;
			super({
				...initialState,
				positionReference: initialState.referenceElement,
				domReferenceElement: initialState.referenceElement
			}, {
				onOpenChange,
				dataRef: { current: {} },
				events: createEventEmitter(),
				nested,
				triggerElements
			}, selectors$1);
			this.syncOnly = syncOnly;
		}
		/**
		* Syncs the event used by hover logic to distinguish hover-open from click-like interaction.
		*/
		syncOpenEvent = (newOpen, event) => {
			if (!newOpen || !this.state.open || event != null && isClickLikeEvent(event)) this.context.dataRef.current.openEvent = newOpen ? event : void 0;
		};
		/**
		* Runs the root-owned side effects for an open state change.
		*/
		dispatchOpenChange = (newOpen, eventDetails) => {
			this.syncOpenEvent(newOpen, eventDetails.event);
			const details = {
				open: newOpen,
				reason: eventDetails.reason,
				nativeEvent: eventDetails.event,
				nested: this.context.nested,
				triggerElement: eventDetails.trigger
			};
			this.context.events.emit("openchange", details);
		};
		/**
		* Emits the `openchange` event through the internal event emitter and calls the `onOpenChange` handler with the provided arguments.
		*
		* @param newOpen The new open state.
		* @param eventDetails Details about the event that triggered the open state change.
		*/
		setOpen = (newOpen, eventDetails) => {
			if (this.syncOnly) {
				this.context.onOpenChange?.(newOpen, eventDetails);
				return;
			}
			this.dispatchOpenChange(newOpen, eventDetails);
			this.context.onOpenChange?.(newOpen, eventDetails);
		};
	};

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/utils/popups/store.mjs
/**
	* State common to all popup stores.
	*/
	function createInitialPopupStoreState(triggerElements, floatingId, nested = false) {
		return {
			open: false,
			openProp: void 0,
			mounted: false,
			transitionStatus: void 0,
			floatingRootContext: new FloatingRootStore({
				open: false,
				transitionStatus: void 0,
				floatingElement: null,
				referenceElement: null,
				triggerElements,
				floatingId,
				syncOnly: true,
				nested,
				onOpenChange: void 0
			}),
			floatingId,
			triggerCount: 0,
			preventUnmountingOnClose: false,
			payload: void 0,
			activeTriggerId: null,
			activeTriggerElement: null,
			openedWithoutTrigger: false,
			triggerIdProp: void 0,
			popupElement: null,
			positionerElement: null,
			activeTriggerProps: EMPTY_OBJECT,
			inactiveTriggerProps: EMPTY_OBJECT,
			popupProps: EMPTY_OBJECT
		};
	}
	const activeTriggerIdSelector = (state) => state.triggerIdProp ?? state.activeTriggerId;
	const openSelector = (state) => state.openProp ?? state.open;
	const popupIdSelector = (state) => {
		return (state.popupElement?.id ?? state.floatingId) || void 0;
	};
	function triggerOwnsOpenPopup(state, triggerId) {
		return triggerId !== void 0 && openSelector(state) && activeTriggerIdSelector(state) === triggerId;
	}
	function triggerOwnsOpenPopupOrIsOnlyTrigger(state, triggerId) {
		if (triggerOwnsOpenPopup(state, triggerId)) return true;
		return triggerId !== void 0 && openSelector(state) && activeTriggerIdSelector(state) == null && !state.openedWithoutTrigger && state.triggerCount === 1;
	}
	const popupStoreSelectors = {
		open: openSelector,
		mounted: (state) => state.mounted,
		transitionStatus: (state) => openSelector(state) && !state.mounted ? "starting" : state.transitionStatus,
		floatingRootContext: (state) => state.floatingRootContext,
		triggerCount: (state) => state.triggerCount,
		preventUnmountingOnClose: (state) => state.preventUnmountingOnClose,
		payload: (state) => state.payload,
		activeTriggerId: activeTriggerIdSelector,
		activeTriggerElement: (state) => state.mounted ? state.activeTriggerElement : null,
		popupId: popupIdSelector,
		/**
		* Whether the trigger with the given ID was used to open the popup.
		*/
		isTriggerActive: (state, triggerId) => triggerId !== void 0 && activeTriggerIdSelector(state) === triggerId,
		/**
		* Whether the popup is open and was activated by a trigger with the given ID.
		*/
		isOpenedByTrigger: (state, triggerId) => triggerOwnsOpenPopup(state, triggerId),
		/**
		* Whether the popup is mounted and was activated by a trigger with the given ID.
		*/
		isMountedByTrigger: (state, triggerId) => triggerId !== void 0 && activeTriggerIdSelector(state) === triggerId && state.mounted,
		triggerProps: (state, isActive) => isActive ? state.activeTriggerProps : state.inactiveTriggerProps,
		/**
		* Popup id for the trigger that currently owns the open popup.
		*/
		triggerPopupId: (state, triggerId) => triggerOwnsOpenPopupOrIsOnlyTrigger(state, triggerId) ? popupIdSelector(state) : void 0,
		popupProps: (state) => state.popupProps,
		popupElement: (state) => state.popupElement,
		positionerElement: (state) => state.positionerElement
	};
	/**
	* Store members a detached handle-backed trigger reads or invokes for trigger registration and data
	* forwarding. `set`/`update` are included only for trigger-count and trigger-data bookkeeping; on a
	* detached (inert) store they are intentionally no-ops, so a write through them is not guaranteed to
	* be durable. Component handle-store views Pick these from their concrete store (preserving its
	* context and selectors) and add any component-specific trigger-invoked members such as `setOpen`.
	*/
	/**
	* The subset of a popup store that trigger registration and data forwarding rely on. Narrow enough
	* that an inert store can be passed while detached.
	*/
// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/utils/popups/usePopupHandleStore.mjs
/**
	* Reads the store currently exposed by a popup handle and subscribes to store-pointer changes.
	* Detached triggers use this to follow a handle as a root attaches or detaches: while no root is
	* attached, the handle exposes its fallback store; once a root attaches, subscribers re-render and
	* read from the live root store.
	*
	* Returns `undefined` when no handle is provided so callers can fall back to their root context.
	*
	* @param handle The popup handle to read from, or `undefined` when the trigger is not handle-bound.
	*/
	function usePopupHandleStore(handle) {
		const subscribe = react.useCallback((listener) => {
			if (handle === void 0) return NOOP;
			return handle.subscribeStore(listener);
		}, [handle]);
		const getSnapshot = react.useCallback(() => {
			return handle === void 0 ? void 0 : handle.store;
		}, [handle]);
		return (0, import_shim.useSyncExternalStore)(subscribe, getSnapshot, () => handle?.serverStore);
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/floating-ui-react/hooks/useFocus.mjs
	const isMacSafari = mac && webkit;
	/**
	* Opens the floating element while the reference element has focus, like CSS
	* `:focus`.
	* @see https://floating-ui.com/docs/useFocus
	*/
	function useFocus(store, props = {}) {
		const { enabled = true, delay } = props;
		const { events, dataRef } = store.context;
		const blockFocusRef = react.useRef(false);
		const blockedReferenceRef = react.useRef(null);
		const keyboardModalityRef = react.useRef(true);
		const timeout = useTimeout();
		react.useEffect(() => {
			const domReference = store.select("domReferenceElement");
			if (!enabled) return;
			const win = getWindow(domReference);
			function onBlur() {
				const currentDomReference = store.select("domReferenceElement");
				if (!store.select("open") && isHTMLElement(currentDomReference) && currentDomReference === activeElement(ownerDocument(currentDomReference))) {
					blockFocusRef.current = true;
					blockedReferenceRef.current = currentDomReference;
				}
			}
			function onKeyDown() {
				keyboardModalityRef.current = true;
			}
			function onPointerDown() {
				keyboardModalityRef.current = false;
			}
			return mergeCleanups(addEventListener(win, "blur", onBlur), isMacSafari && addEventListener(win, "keydown", onKeyDown, true), isMacSafari && addEventListener(win, "pointerdown", onPointerDown, true));
		}, [store, enabled]);
		react.useEffect(() => {
			if (!enabled) return;
			function onOpenChangeLocal(details) {
				if (details.reason === "trigger-press" || details.reason === "escape-key") {
					const referenceElement = store.select("domReferenceElement");
					if (isElement(referenceElement)) {
						blockedReferenceRef.current = referenceElement;
						blockFocusRef.current = true;
					}
				}
			}
			events.on("openchange", onOpenChangeLocal);
			return () => {
				events.off("openchange", onOpenChangeLocal);
			};
		}, [
			events,
			enabled,
			store
		]);
		const reference = react.useMemo(() => {
			function resetBlockedFocus() {
				blockFocusRef.current = false;
				blockedReferenceRef.current = null;
			}
			return {
				onMouseLeave() {
					resetBlockedFocus();
				},
				onFocus(event) {
					const focusTarget = event.currentTarget;
					if (blockFocusRef.current) {
						if (blockedReferenceRef.current === focusTarget) return;
						resetBlockedFocus();
					}
					const target = getTarget(event.nativeEvent);
					if (isElement(target)) {
						if (isMacSafari && !event.relatedTarget) {
							if (!keyboardModalityRef.current && !isTypeableElement(target)) return;
						} else if (!matchesFocusVisible(target)) return;
					}
					const movedFromOtherEnabledTrigger = isTargetInsideEnabledTrigger(event.relatedTarget, store.context.triggerElements);
					const { nativeEvent, currentTarget } = event;
					if (store.select("open") && movedFromOtherEnabledTrigger || !delay) {
						store.setOpen(true, createChangeEventDetails(triggerFocus, nativeEvent, currentTarget));
						return;
					}
					timeout.start(delay, () => {
						if (blockFocusRef.current) return;
						store.setOpen(true, createChangeEventDetails(triggerFocus, nativeEvent, currentTarget));
					});
				},
				onBlur(event) {
					resetBlockedFocus();
					const relatedTarget = event.relatedTarget;
					const nativeEvent = event.nativeEvent;
					const movedToFocusGuard = isElement(relatedTarget) && relatedTarget.hasAttribute(createAttribute("focus-guard")) && relatedTarget.getAttribute("data-type") === "outside";
					timeout.start(0, () => {
						const domReference = store.select("domReferenceElement");
						const activeEl = activeElement(ownerDocument(domReference));
						if (!relatedTarget && activeEl === domReference) return;
						if (contains(dataRef.current.floatingContext?.refs.floating.current, activeEl) || contains(domReference, activeEl) || movedToFocusGuard) return;
						if (isTargetInsideEnabledTrigger(relatedTarget ?? activeEl, store.context.triggerElements)) return;
						store.setOpen(false, createChangeEventDetails(triggerFocus, nativeEvent));
					});
				}
			};
		}, [
			dataRef,
			delay,
			store,
			timeout
		]);
		return react.useMemo(() => enabled ? {
			reference,
			trigger: reference
		} : {}, [enabled, reference]);
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/floating-ui-react/hooks/useHoverInteractionSharedState.mjs
	var HoverInteraction = class HoverInteraction {
		pointerType = void 0;
		interactedInside = false;
		handler = void 0;
		blockMouseMove = true;
		performedPointerEventsMutation = false;
		pointerEventsScopeElement = null;
		pointerEventsReferenceElement = null;
		pointerEventsFloatingElement = null;
		restTimeoutPending = false;
		openChangeTimeout = new Timeout();
		restTimeout = new Timeout();
		handleCloseOptions = void 0;
		static create() {
			return new HoverInteraction();
		}
		dispose = () => {
			this.openChangeTimeout.clear();
			this.restTimeout.clear();
		};
		disposeEffect = () => {
			return this.dispose;
		};
	};
	const pointerEventsMutationOwnerByScopeElement = /* @__PURE__ */ new WeakMap();
	function clearSafePolygonPointerEventsMutation(instance) {
		if (!instance.performedPointerEventsMutation) return;
		const scopeElement = instance.pointerEventsScopeElement;
		if (scopeElement && pointerEventsMutationOwnerByScopeElement.get(scopeElement) === instance) {
			instance.pointerEventsScopeElement?.style.removeProperty("pointer-events");
			instance.pointerEventsReferenceElement?.style.removeProperty("pointer-events");
			instance.pointerEventsFloatingElement?.style.removeProperty("pointer-events");
			pointerEventsMutationOwnerByScopeElement.delete(scopeElement);
		}
		instance.performedPointerEventsMutation = false;
		instance.pointerEventsScopeElement = null;
		instance.pointerEventsReferenceElement = null;
		instance.pointerEventsFloatingElement = null;
	}
	function applySafePolygonPointerEventsMutation(instance, options) {
		const { scopeElement, referenceElement, floatingElement } = options;
		const existingOwner = pointerEventsMutationOwnerByScopeElement.get(scopeElement);
		if (existingOwner && existingOwner !== instance) clearSafePolygonPointerEventsMutation(existingOwner);
		clearSafePolygonPointerEventsMutation(instance);
		instance.performedPointerEventsMutation = true;
		instance.pointerEventsScopeElement = scopeElement;
		instance.pointerEventsReferenceElement = referenceElement;
		instance.pointerEventsFloatingElement = floatingElement;
		pointerEventsMutationOwnerByScopeElement.set(scopeElement, instance);
		scopeElement.style.pointerEvents = "none";
		referenceElement.style.pointerEvents = "auto";
		floatingElement.style.pointerEvents = "auto";
	}
	function useHoverInteractionSharedState(store) {
		const data = store.context.dataRef.current;
		const instance = useRefWithInit(() => data.hoverInteractionState ?? HoverInteraction.create()).current;
		if (!data.hoverInteractionState) data.hoverInteractionState = instance;
		useOnMount(data.hoverInteractionState.disposeEffect);
		return data.hoverInteractionState;
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/floating-ui-react/hooks/useHoverFloatingInteraction.mjs
/**
	* Provides hover interactions that should be attached to the floating element.
	*/
	function useHoverFloatingInteraction(store, parameters = {}) {
		const { enabled = true, closeDelay: closeDelayProp = 0, nodeId: nodeIdProp } = parameters;
		const open = store.useState("open");
		const floatingElement = store.useState("floatingElement");
		const domReferenceElement = store.useState("domReferenceElement");
		const { dataRef } = store.context;
		const tree = useFloatingTree();
		const parentId = useFloatingParentNodeId();
		const instance = useHoverInteractionSharedState(store);
		const childClosedTimeout = useTimeout();
		const isClickLikeOpenEvent$2 = useStableCallback(() => {
			return isClickLikeOpenEvent(dataRef.current.openEvent?.type, instance.interactedInside);
		});
		const isHoverOpen = useStableCallback(() => {
			return isHoverOpenEvent(dataRef.current.openEvent?.type);
		});
		const clearPointerEvents = useStableCallback(() => {
			clearSafePolygonPointerEventsMutation(instance);
		});
		useIsoLayoutEffect(() => {
			if (!open) {
				instance.pointerType = void 0;
				instance.restTimeoutPending = false;
				instance.interactedInside = false;
				clearPointerEvents();
			}
		}, [
			open,
			instance,
			clearPointerEvents
		]);
		react.useEffect(() => {
			return clearPointerEvents;
		}, [clearPointerEvents]);
		useIsoLayoutEffect(() => {
			if (!enabled) return;
			if (open && instance.handleCloseOptions?.blockPointerEvents && isHoverOpen() && isElement(domReferenceElement) && floatingElement) {
				const ref = domReferenceElement;
				const floatingEl = floatingElement;
				const doc = ownerDocument(floatingElement);
				const parentFloating = tree?.nodesRef.current.find((node) => node.id === parentId)?.context?.elements.floating;
				if (parentFloating) parentFloating.style.pointerEvents = "";
				const cachedScopeElement = instance.pointerEventsScopeElement !== floatingEl ? instance.pointerEventsScopeElement : null;
				const parentScopeElement = parentFloating !== floatingEl ? parentFloating : null;
				const scopeElement = instance.handleCloseOptions?.getScope?.() ?? cachedScopeElement ?? parentScopeElement ?? closest(ref, "[data-rootownerid]") ?? doc.body;
				applySafePolygonPointerEventsMutation(instance, {
					scopeElement,
					referenceElement: ref,
					floatingElement: floatingEl
				});
				return () => {
					clearPointerEvents();
				};
			}
		}, [
			enabled,
			open,
			domReferenceElement,
			floatingElement,
			instance,
			isHoverOpen,
			tree,
			parentId,
			clearPointerEvents
		]);
		react.useEffect(() => {
			if (!enabled) return;
			function hasParentChildren() {
				return !!(tree && parentId && getNodeChildren(tree.nodesRef.current, parentId).length > 0);
			}
			function closeWithDelay(event) {
				const closeDelay = getDelay(closeDelayProp, "close", instance.pointerType);
				const close = () => {
					store.setOpen(false, createChangeEventDetails(triggerHover, event));
					tree?.events.emit("floating.closed", event);
				};
				if (closeDelay) instance.openChangeTimeout.start(closeDelay, close);
				else {
					instance.openChangeTimeout.clear();
					close();
				}
			}
			function handleInteractInside(event) {
				const target = getTarget(event);
				if (!isInteractiveElement(target)) {
					instance.interactedInside = false;
					return;
				}
				instance.interactedInside = closest(target, "[aria-haspopup]") != null;
			}
			function onFloatingMouseEnter() {
				instance.openChangeTimeout.clear();
				childClosedTimeout.clear();
				tree?.events.off("floating.closed", onNodeClosed);
				clearPointerEvents();
			}
			function onFloatingMouseLeave(event) {
				if (hasParentChildren() && tree) {
					tree.events.on("floating.closed", onNodeClosed);
					return;
				}
				if (isTargetInsideEnabledTrigger(event.relatedTarget, store.context.triggerElements)) return;
				const currentNodeId = dataRef.current.floatingContext?.nodeId ?? nodeIdProp;
				const relatedTarget = event.relatedTarget;
				if (tree && currentNodeId && isElement(relatedTarget) && getNodeChildren(tree.nodesRef.current, currentNodeId, false).some((node) => contains(node.context?.elements.floating, relatedTarget))) return;
				if (instance.handler) {
					instance.handler(event);
					return;
				}
				clearPointerEvents();
				if (isHoverOpen() && !isClickLikeOpenEvent$2()) closeWithDelay(event);
			}
			function onNodeClosed(event) {
				if (!tree || !parentId || hasParentChildren()) return;
				childClosedTimeout.start(0, () => {
					tree.events.off("floating.closed", onNodeClosed);
					store.setOpen(false, createChangeEventDetails(triggerHover, event));
					tree.events.emit("floating.closed", event);
				});
			}
			const floating = floatingElement;
			return mergeCleanups(floating && addEventListener(floating, "mouseenter", onFloatingMouseEnter), floating && addEventListener(floating, "mouseleave", onFloatingMouseLeave), floating && addEventListener(floating, "pointerdown", handleInteractInside, true), () => {
				tree?.events.off("floating.closed", onNodeClosed);
			});
		}, [
			enabled,
			floatingElement,
			store,
			dataRef,
			closeDelayProp,
			nodeIdProp,
			isHoverOpen,
			isClickLikeOpenEvent$2,
			clearPointerEvents,
			instance,
			tree,
			parentId,
			childClosedTimeout
		]);
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/floating-ui-react/hooks/useHoverReferenceInteraction.mjs
	const EMPTY_REF = { current: null };
	/**
	* Provides hover interactions that should be attached to reference or trigger
	* elements.
	*/
	function useHoverReferenceInteraction(store, props = {}) {
		const { enabled = true, delay = 0, handleClose = null, mouseOnly = false, restMs = 0, move = true, triggerElementRef = EMPTY_REF, externalTree, isActiveTrigger = true, getHandleCloseContext, isClosing, shouldOpen: shouldOpenProp, guardStaleOpen = false } = props;
		const { dataRef, events } = store.context;
		const tree = useFloatingTree(externalTree);
		const instance = useHoverInteractionSharedState(store);
		const isHoverCloseActiveRef = react.useRef(false);
		const handleCloseRef = useValueAsRef(handleClose);
		const delayRef = useValueAsRef(delay);
		const restMsRef = useValueAsRef(restMs);
		const enabledRef = useValueAsRef(enabled);
		const shouldOpenRef = useValueAsRef(shouldOpenProp);
		const isClosingRef = useValueAsRef(isClosing);
		const isClickLikeOpenEvent$1 = useStableCallback(() => {
			return isClickLikeOpenEvent(dataRef.current.openEvent?.type, instance.interactedInside);
		});
		const checkShouldOpen = useStableCallback(() => {
			return shouldOpenRef.current?.() !== false;
		});
		const isOverInactiveTrigger = useStableCallback((currentDomReference, currentTarget, target) => {
			const allTriggers = store.context.triggerElements;
			if (allTriggers.hasElement(currentTarget)) return !currentDomReference || !contains(currentDomReference, currentTarget);
			if (!isElement(target)) return false;
			const targetElement = target;
			return allTriggers.hasMatchingElement((trigger) => contains(trigger, targetElement)) && (!currentDomReference || !contains(currentDomReference, targetElement));
		});
		const cleanupMouseMoveHandler = useStableCallback(() => {
			if (!instance.handler) return;
			ownerDocument(store.select("domReferenceElement")).removeEventListener("mousemove", instance.handler);
			instance.handler = void 0;
		});
		const clearPointerEvents = useStableCallback(() => {
			clearSafePolygonPointerEventsMutation(instance);
		});
		if (isActiveTrigger) instance.handleCloseOptions = handleClose?.__options;
		react.useEffect(() => cleanupMouseMoveHandler, [cleanupMouseMoveHandler]);
		react.useEffect(() => {
			if (!enabled) return;
			function onOpenChangeLocal(details) {
				if (!details.open) {
					isHoverCloseActiveRef.current = details.reason === triggerHover;
					cleanupMouseMoveHandler();
					instance.openChangeTimeout.clear();
					instance.restTimeout.clear();
					instance.blockMouseMove = true;
					instance.restTimeoutPending = false;
				} else isHoverCloseActiveRef.current = false;
			}
			events.on("openchange", onOpenChangeLocal);
			return () => {
				events.off("openchange", onOpenChangeLocal);
			};
		}, [
			enabled,
			events,
			instance,
			cleanupMouseMoveHandler
		]);
		react.useEffect(() => {
			if (!enabled) return;
			function closeWithDelay(event, runElseBranch = true) {
				const closeDelay = getDelay(delayRef.current, "close", instance.pointerType);
				if (closeDelay) instance.openChangeTimeout.start(closeDelay, () => {
					store.setOpen(false, createChangeEventDetails(triggerHover, event));
					tree?.events.emit("floating.closed", event);
				});
				else if (runElseBranch) {
					instance.openChangeTimeout.clear();
					store.setOpen(false, createChangeEventDetails(triggerHover, event));
					tree?.events.emit("floating.closed", event);
				}
			}
			const trigger = triggerElementRef.current ?? (isActiveTrigger ? store.select("domReferenceElement") : null);
			if (!isElement(trigger)) return;
			function onMouseEnter(event) {
				instance.openChangeTimeout.clear();
				instance.blockMouseMove = false;
				if (mouseOnly && !isMouseLikePointerType(instance.pointerType)) return;
				const restMsValue = getRestMs(restMsRef.current);
				const openDelay = getDelay(delayRef.current, "open", instance.pointerType);
				const eventTarget = getTarget(event);
				const currentTarget = event.currentTarget ?? null;
				const currentDomReference = store.select("domReferenceElement");
				let triggerNode = currentTarget;
				if (isElement(eventTarget) && !store.context.triggerElements.hasElement(eventTarget)) {
					for (const triggerElement of store.context.triggerElements.elements()) if (contains(triggerElement, eventTarget)) {
						triggerNode = triggerElement;
						break;
					}
				}
				if (isElement(currentTarget) && isElement(currentDomReference) && !store.context.triggerElements.hasElement(currentTarget) && contains(currentTarget, currentDomReference)) triggerNode = currentDomReference;
				const isOverInactive = triggerNode == null ? false : isOverInactiveTrigger(currentDomReference, triggerNode, eventTarget);
				const isOpen = store.select("open");
				const isInClosingTransition = isClosingRef.current?.() ?? store.select("transitionStatus") === "ending";
				const isHoverCloseTransition = !isOpen && isInClosingTransition && isHoverCloseActiveRef.current;
				const isReenteringSameTriggerDuringCloseTransition = !isOverInactive && isElement(triggerNode) && isElement(currentDomReference) && contains(currentDomReference, triggerNode) && isHoverCloseTransition;
				const isRestOnlyDelay = restMsValue > 0 && !openDelay;
				const shouldOpenImmediately = isOverInactive && (isOpen || isHoverCloseTransition) || isReenteringSameTriggerDuringCloseTransition;
				const shouldOpen = !isOpen || isOverInactive;
				if (shouldOpenImmediately) {
					if (checkShouldOpen()) store.setOpen(true, createChangeEventDetails(triggerHover, event, triggerNode));
					return;
				}
				if (isRestOnlyDelay) return;
				if (openDelay) instance.openChangeTimeout.start(openDelay, () => {
					if (shouldOpen && checkShouldOpen()) store.setOpen(true, createChangeEventDetails(triggerHover, event, triggerNode));
				});
				else if (shouldOpen) {
					if (checkShouldOpen()) store.setOpen(true, createChangeEventDetails(triggerHover, event, triggerNode));
				}
			}
			function onMouseLeave(event) {
				if (isClickLikeOpenEvent$1()) {
					clearPointerEvents();
					return;
				}
				cleanupMouseMoveHandler();
				const domReferenceElement = store.select("domReferenceElement");
				const doc = ownerDocument(domReferenceElement);
				instance.restTimeout.clear();
				instance.restTimeoutPending = false;
				const handleCloseContextBase = dataRef.current.floatingContext ?? getHandleCloseContext?.();
				if (isTargetInsideEnabledTrigger(event.relatedTarget, store.context.triggerElements)) return;
				if (handleCloseRef.current && handleCloseContextBase) {
					if (!store.select("open")) instance.openChangeTimeout.clear();
					const currentTrigger = triggerElementRef.current;
					instance.handler = handleCloseRef.current({
						...handleCloseContextBase,
						tree,
						x: event.clientX,
						y: event.clientY,
						onClose() {
							clearPointerEvents();
							cleanupMouseMoveHandler();
							if (enabledRef.current && !isClickLikeOpenEvent$1() && currentTrigger === store.select("domReferenceElement")) closeWithDelay(event, true);
						}
					});
					doc.addEventListener("mousemove", instance.handler);
					instance.handler(event);
					return;
				}
				if (instance.pointerType === "touch" ? !contains(store.select("floatingElement"), event.relatedTarget) : true) closeWithDelay(event);
			}
			function onMouseOut(event) {
				if (contains(trigger, event.relatedTarget)) return;
				instance.openChangeTimeout.clear();
				instance.restTimeout.clear();
				instance.restTimeoutPending = false;
			}
			const staleOpenGuard = guardStaleOpen ? addEventListener(trigger, "mouseout", onMouseOut) : void 0;
			if (move) return mergeCleanups(addEventListener(trigger, "mousemove", onMouseEnter, { once: true }), addEventListener(trigger, "mouseenter", onMouseEnter), addEventListener(trigger, "mouseleave", onMouseLeave), staleOpenGuard);
			return mergeCleanups(addEventListener(trigger, "mouseenter", onMouseEnter), addEventListener(trigger, "mouseleave", onMouseLeave), staleOpenGuard);
		}, [
			cleanupMouseMoveHandler,
			clearPointerEvents,
			dataRef,
			delayRef,
			store,
			enabled,
			handleCloseRef,
			instance,
			isActiveTrigger,
			isOverInactiveTrigger,
			isClickLikeOpenEvent$1,
			mouseOnly,
			move,
			restMsRef,
			triggerElementRef,
			tree,
			enabledRef,
			getHandleCloseContext,
			isClosingRef,
			checkShouldOpen,
			guardStaleOpen
		]);
		return react.useMemo(() => {
			if (!enabled) return;
			function setPointerRef(event) {
				instance.pointerType = event.pointerType;
			}
			return {
				onPointerDown: setPointerRef,
				onPointerEnter: setPointerRef,
				onMouseMove(event) {
					const { nativeEvent } = event;
					const trigger = event.currentTarget;
					const currentDomReference = store.select("domReferenceElement");
					const currentOpen = store.select("open");
					const isOverInactive = isOverInactiveTrigger(currentDomReference, trigger, event.target);
					if (mouseOnly && !isMouseLikePointerType(instance.pointerType)) return;
					if (currentOpen && isOverInactive && instance.handleCloseOptions?.blockPointerEvents) {
						const floatingElement = store.select("floatingElement");
						if (floatingElement) {
							const scopeElement = instance.handleCloseOptions?.getScope?.() ?? trigger.ownerDocument.body;
							applySafePolygonPointerEventsMutation(instance, {
								scopeElement,
								referenceElement: trigger,
								floatingElement
							});
						}
					}
					const restMsValue = getRestMs(restMsRef.current);
					if (currentOpen && !isOverInactive || restMsValue === 0) return;
					if (!isOverInactive && instance.restTimeoutPending && event.movementX ** 2 + event.movementY ** 2 < 2) return;
					instance.restTimeout.clear();
					function handleMouseMove() {
						instance.restTimeoutPending = false;
						if (isClickLikeOpenEvent$1()) return;
						const latestOpen = store.select("open");
						if (!instance.blockMouseMove && (!latestOpen || isOverInactive) && checkShouldOpen()) store.setOpen(true, createChangeEventDetails(triggerHover, nativeEvent, trigger));
					}
					if (instance.pointerType === "touch") react_dom.flushSync(() => {
						handleMouseMove();
					});
					else if (isOverInactive && currentOpen) handleMouseMove();
					else {
						instance.restTimeoutPending = true;
						instance.restTimeout.start(restMsValue, handleMouseMove);
					}
				}
			};
		}, [
			enabled,
			instance,
			isClickLikeOpenEvent$1,
			isOverInactiveTrigger,
			mouseOnly,
			store,
			restMsRef,
			checkShouldOpen
		]);
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/floating-ui-react/hooks/useListNavigation.mjs
	function isStationaryWebKitPointer(event) {
		return webkit && event.movementX === 0 && event.movementY === 0;
	}
	function doSwitch(orientation, vertical, horizontal) {
		switch (orientation) {
			case "vertical": return vertical;
			case "horizontal": return horizontal;
			default: return vertical || horizontal;
		}
	}
	function isMainOrientationKey(key, orientation) {
		return doSwitch(orientation, key === "ArrowUp" || key === "ArrowDown", key === "ArrowLeft" || key === "ArrowRight");
	}
	function isMainOrientationToEndKey(key, orientation, rtl) {
		return doSwitch(orientation, key === "ArrowDown", rtl ? key === "ArrowLeft" : key === "ArrowRight") || key === "Enter" || key === " " || key === "";
	}
	function isCrossOrientationOpenKey(key, orientation, rtl) {
		return doSwitch(orientation, rtl ? key === ARROW_LEFT$1 : key === ARROW_RIGHT$1, key === ARROW_DOWN$1);
	}
	function isCrossOrientationCloseKey(key, orientation, rtl, grid) {
		const vertical = rtl ? key === ARROW_RIGHT$1 : key === ARROW_LEFT$1;
		const horizontal = key === ARROW_UP$1;
		if (orientation === "both" || orientation === "horizontal" && grid) return key === "Escape";
		return doSwitch(orientation, vertical, horizontal);
	}
	/**
	* Adds arrow key-based navigation of a list of items, either using real DOM
	* focus or virtual focus.
	* @see https://floating-ui.com/docs/useListNavigation
	*/
	function useListNavigation(store, props) {
		const { listRef, activeIndex, onNavigate: onNavigateProp = () => {}, enabled = true, selectedIndex = null, allowEscape = false, loopFocus = false, nested = false, rtl = false, virtual = false, focusItemOnOpen = "auto", focusItemOnHover = true, openOnArrowKeyDown = true, disabledIndices = void 0, orientation = "vertical", triggerOrientation = orientation, parentOrientation, id, resetOnPointerLeave = true, externalTree, nestedReturnFocusRef, grid: navigateGrid } = props;
		const isGrid = navigateGrid != null;
		if (allowEscape) {
			if (!loopFocus) console.warn("`useListNavigation` looping must be enabled to allow escaping.");
			if (!virtual) console.warn("`useListNavigation` must be virtual to allow escaping.");
		}
		if (orientation === "vertical" && isGrid) console.warn("In grid list navigation mode, the `orientation` should", "be either \"horizontal\" or \"both\".");
		const open = store.useState("open");
		const floatingElement = store.useState("floatingElement");
		const domReferenceElement = store.useState("domReferenceElement");
		const dataRef = store.context.dataRef;
		const floatingFocusElement = getFloatingFocusElement(floatingElement);
		const typeableComboboxReference = isTypeableCombobox(domReferenceElement);
		const floatingFocusElementRef = useValueAsRef(floatingFocusElement);
		const parentId = useFloatingParentNodeId();
		const tree = useFloatingTree(externalTree);
		const focusItemOnOpenRef = react.useRef(focusItemOnOpen);
		const indexRef = react.useRef(selectedIndex ?? -1);
		const keyRef = react.useRef(null);
		const isPointerModalityRef = react.useRef(true);
		const onNavigate = useStableCallback((event) => {
			onNavigateProp(indexRef.current === -1 ? null : indexRef.current, event);
		});
		const previousMountedRef = react.useRef(!!floatingElement);
		const previousOpenRef = react.useRef(open);
		const forceSyncFocusRef = react.useRef(false);
		const forceScrollIntoViewRef = react.useRef(false);
		const cancelQueuedFocusRef = react.useRef(null);
		const disabledIndicesRef = useValueAsRef(disabledIndices);
		const latestOpenRef = useValueAsRef(open);
		const selectedIndexRef = useValueAsRef(selectedIndex);
		const resetOnPointerLeaveRef = useValueAsRef(resetOnPointerLeave);
		const focusFrame = useAnimationFrame();
		const waitForListPopulatedFrame = useAnimationFrame();
		const focusItem = useStableCallback(() => {
			focusFrame.cancel();
			function runFocus(item) {
				if (!virtual) cancelQueuedFocusRef.current = enqueueFocus(item, {
					sync: forceSyncFocusRef.current,
					preventScroll: true
				});
			}
			const initialItem = listRef.current[indexRef.current];
			const forceScrollIntoView = forceScrollIntoViewRef.current;
			if (initialItem) runFocus(initialItem);
			(forceSyncFocusRef.current ? (callback) => callback() : (callback) => focusFrame.request(callback))(() => {
				const waitedItem = listRef.current[indexRef.current] || initialItem;
				if (!waitedItem) return;
				if (!initialItem) runFocus(waitedItem);
				if (item && (forceScrollIntoView || !isPointerModalityRef.current)) waitedItem.scrollIntoView?.({
					block: "nearest",
					inline: "nearest"
				});
			});
		});
		useIsoLayoutEffect(() => {
			dataRef.current.orientation = orientation;
		}, [dataRef, orientation]);
		useIsoLayoutEffect(() => {
			if (!open) keyRef.current = null;
			if (!open || focusItemOnOpen !== "auto") focusItemOnOpenRef.current = focusItemOnOpen;
		}, [open, focusItemOnOpen]);
		useIsoLayoutEffect(() => {
			if (!enabled) return;
			if (open && floatingElement) {
				indexRef.current = selectedIndex ?? -1;
				if (focusItemOnOpenRef.current && selectedIndex != null) {
					forceScrollIntoViewRef.current = true;
					onNavigate();
				}
			} else if (previousMountedRef.current) {
				indexRef.current = -1;
				onNavigate();
			}
		}, [
			enabled,
			open,
			floatingElement,
			selectedIndex,
			onNavigate
		]);
		useIsoLayoutEffect(() => {
			if (!enabled) return;
			if (!open) {
				forceSyncFocusRef.current = false;
				return;
			}
			if (!floatingElement) return;
			if (activeIndex == null) {
				forceSyncFocusRef.current = false;
				if (selectedIndexRef.current != null) return;
				if (previousMountedRef.current) {
					indexRef.current = -1;
					focusItem();
				}
				if ((!previousOpenRef.current || !previousMountedRef.current) && focusItemOnOpenRef.current && (keyRef.current != null || focusItemOnOpenRef.current === true && keyRef.current == null)) {
					let runs = 0;
					const waitForListPopulated = () => {
						if (listRef.current[0] == null) {
							if (runs < 2) (runs ? (callback) => waitForListPopulatedFrame.request(callback) : queueMicrotask)(waitForListPopulated);
							runs += 1;
						} else {
							indexRef.current = keyRef.current == null || isMainOrientationToEndKey(keyRef.current, triggerOrientation, rtl) || nested ? getMinListIndex(listRef) : getMaxListIndex(listRef);
							keyRef.current = null;
							onNavigate();
						}
					};
					waitForListPopulated();
				}
			} else if (!isIndexOutOfListBounds(listRef.current, activeIndex)) {
				indexRef.current = activeIndex;
				focusItem();
				forceScrollIntoViewRef.current = false;
			}
		}, [
			enabled,
			open,
			floatingElement,
			activeIndex,
			selectedIndexRef,
			nested,
			listRef,
			triggerOrientation,
			rtl,
			onNavigate,
			focusItem,
			waitForListPopulatedFrame
		]);
		useIsoLayoutEffect(() => {
			if (!enabled || floatingElement || !tree || virtual || !previousMountedRef.current) return;
			const nodes = tree.nodesRef.current;
			const parent = nodes.find((node) => node.id === parentId)?.context?.elements.floating;
			const activeEl = activeElement(ownerDocument(domReferenceElement ?? parent ?? null));
			const treeContainsActiveEl = nodes.some((node) => node.context && contains(node.context.elements.floating, activeEl));
			if (parent && !treeContainsActiveEl && isPointerModalityRef.current) parent.focus({ preventScroll: true });
		}, [
			enabled,
			floatingElement,
			domReferenceElement,
			tree,
			parentId,
			virtual
		]);
		useIsoLayoutEffect(() => {
			previousOpenRef.current = open;
			previousMountedRef.current = !!floatingElement;
		});
		const hasActiveIndex = activeIndex != null;
		const syncCurrentTarget = useStableCallback((event) => {
			if (!latestOpenRef.current) return;
			const index = listRef.current.indexOf(event.currentTarget);
			if (index !== -1 && (indexRef.current !== index || activeIndex !== index)) {
				indexRef.current = index;
				onNavigate(event);
			}
		});
		const getParentOrientation = useStableCallback(() => {
			return parentOrientation ?? tree?.nodesRef.current.find((node) => node.id === parentId)?.context?.dataRef?.current.orientation;
		});
		const getMinEnabledIndex = useStableCallback(() => {
			return getMinListIndex(listRef, disabledIndicesRef.current);
		});
		const commonOnKeyDown = useStableCallback((event) => {
			isPointerModalityRef.current = false;
			forceSyncFocusRef.current = true;
			if (event.which === 229) return;
			if (!latestOpenRef.current && event.currentTarget === floatingFocusElementRef.current) return;
			if (nested && isCrossOrientationCloseKey(event.key, orientation, rtl, isGrid)) {
				if (!isMainOrientationKey(event.key, getParentOrientation())) stopEvent(event);
				store.setOpen(false, createChangeEventDetails(listNavigation, event.nativeEvent));
				const returnElement = nestedReturnFocusRef?.current ?? domReferenceElement;
				if (isHTMLElement(returnElement)) returnElement.focus();
				return;
			}
			if (activeIndex != null && activeIndex !== indexRef.current && !isIndexOutOfListBounds(listRef.current, activeIndex)) indexRef.current = activeIndex;
			const currentIndex = indexRef.current;
			const minIndex = getMinListIndex(listRef, disabledIndices);
			const maxIndex = getMaxListIndex(listRef, disabledIndices);
			if (!typeableComboboxReference) {
				if (event.key === "Home") {
					stopEvent(event);
					indexRef.current = minIndex;
					onNavigate(event);
				}
				if (event.key === "End") {
					stopEvent(event);
					indexRef.current = maxIndex;
					onNavigate(event);
				}
			}
			if (navigateGrid != null) {
				const index = navigateGrid(event, indexRef.current, listRef, orientation, loopFocus, rtl, disabledIndices, minIndex, maxIndex);
				if (index != null && index !== indexRef.current) {
					indexRef.current = index;
					onNavigate(event);
				}
				if (orientation === "both") return;
			}
			if (isMainOrientationKey(event.key, orientation)) {
				stopEvent(event);
				const focusedElement = activeElement(event.currentTarget.ownerDocument);
				if (open && !virtual && contains(event.currentTarget, focusedElement) && !listRef.current.some((item) => item != null && contains(item, focusedElement))) {
					indexRef.current = isMainOrientationToEndKey(event.key, orientation, rtl) ? minIndex : maxIndex;
					onNavigate(event);
					if (activeIndex === indexRef.current) focusItem();
					return;
				}
				const { index, wrapped } = getNextListIndex(listRef.current, currentIndex, {
					decrement: !isMainOrientationToEndKey(event.key, orientation, rtl),
					loopFocus,
					allowEscape,
					disabledIndices,
					minIndex,
					maxIndex
				});
				if (wrapped) forceSyncFocusRef.current = false;
				indexRef.current = index;
				onNavigate(event);
			}
		});
		const item = react.useMemo(() => {
			return {
				onFocus(event) {
					forceSyncFocusRef.current = true;
					syncCurrentTarget(event);
				},
				onClick({ currentTarget }) {
					if (!virtual) currentTarget.focus({ preventScroll: true });
				},
				onMouseMove(event) {
					if (isStationaryWebKitPointer(event)) return;
					forceSyncFocusRef.current = true;
					forceScrollIntoViewRef.current = false;
					if (focusItemOnHover) syncCurrentTarget(event);
				},
				onPointerLeave(event) {
					if (!latestOpenRef.current || !isPointerModalityRef.current || event.pointerType === "touch") return;
					forceSyncFocusRef.current = true;
					const relatedTarget = event.relatedTarget;
					if (!focusItemOnHover || listRef.current.includes(relatedTarget)) return;
					if (!resetOnPointerLeaveRef.current) return;
					cancelQueuedFocusRef.current?.();
					cancelQueuedFocusRef.current = null;
					indexRef.current = -1;
					onNavigate(event);
					if (!virtual) {
						const floatingFocusEl = floatingFocusElementRef.current;
						const activeEl = activeElement(ownerDocument(floatingFocusEl));
						if (floatingFocusEl && contains(floatingFocusEl, activeEl)) floatingFocusEl.focus({ preventScroll: true });
					}
				}
			};
		}, [
			syncCurrentTarget,
			latestOpenRef,
			floatingFocusElementRef,
			focusItemOnHover,
			listRef,
			onNavigate,
			resetOnPointerLeaveRef,
			virtual
		]);
		const ariaActiveDescendantProp = react.useMemo(() => {
			return virtual && open && hasActiveIndex && { "aria-activedescendant": `${id}-${activeIndex}` };
		}, [
			virtual,
			open,
			hasActiveIndex,
			id,
			activeIndex
		]);
		const floating = react.useMemo(() => {
			return {
				...!typeableComboboxReference ? ariaActiveDescendantProp : {},
				onKeyDown(event) {
					if (event.key === "Tab" && event.shiftKey && open && !virtual) {
						const target = getTarget(event.nativeEvent);
						if (target && !contains(floatingFocusElementRef.current, target)) return;
						stopEvent(event);
						const details = createChangeEventDetails(focusOut, event.nativeEvent);
						store.setOpen(false, details);
						const returnElement = nestedReturnFocusRef?.current ?? domReferenceElement;
						if (!details.isCanceled && isHTMLElement(returnElement)) returnElement.focus();
						return;
					}
					commonOnKeyDown(event);
				},
				onPointerMove(event) {
					if (isStationaryWebKitPointer(event)) return;
					isPointerModalityRef.current = true;
				}
			};
		}, [
			ariaActiveDescendantProp,
			commonOnKeyDown,
			floatingFocusElementRef,
			typeableComboboxReference,
			store,
			open,
			virtual,
			domReferenceElement,
			nestedReturnFocusRef
		]);
		const trigger = react.useMemo(() => {
			function openOnNavigationKeyDown(event) {
				store.setOpen(true, createChangeEventDetails(listNavigation, event.nativeEvent, event.currentTarget));
			}
			function checkVirtualMouse(event) {
				if (focusItemOnOpen === "auto" && isVirtualClick(event.nativeEvent)) focusItemOnOpenRef.current = !virtual;
			}
			function checkVirtualPointer(event) {
				focusItemOnOpenRef.current = focusItemOnOpen;
				if (focusItemOnOpen === "auto" && isVirtualPointerEvent(event.nativeEvent)) focusItemOnOpenRef.current = true;
			}
			return {
				onKeyDown(event) {
					const currentOpen = store.select("open");
					isPointerModalityRef.current = false;
					const isArrowKey = event.key.startsWith("Arrow");
					const isParentCrossOpenKey = isCrossOrientationOpenKey(event.key, getParentOrientation(), rtl);
					const isMainKey = isMainOrientationKey(event.key, currentOpen ? orientation : triggerOrientation);
					const isNavigationKey = (nested ? isParentCrossOpenKey : isMainKey) || event.key === "Enter" || event.key.trim() === "";
					if (virtual && currentOpen && (!nested || isTypeableElement(event.currentTarget))) return commonOnKeyDown(event);
					if (!currentOpen && !openOnArrowKeyDown && isArrowKey) return;
					if (isNavigationKey) {
						const isParentMainKey = isMainOrientationKey(event.key, getParentOrientation());
						keyRef.current = nested && isParentMainKey ? null : event.key;
					}
					if (nested) {
						if (isParentCrossOpenKey) {
							stopEvent(event);
							if (currentOpen) {
								indexRef.current = getMinEnabledIndex();
								onNavigate(event);
								if (virtual) floatingFocusElementRef.current?.focus();
							} else openOnNavigationKeyDown(event);
						}
						return;
					}
					if (isMainKey) {
						if (selectedIndexRef.current != null) indexRef.current = selectedIndexRef.current;
						stopEvent(event);
						if (!currentOpen && openOnArrowKeyDown) openOnNavigationKeyDown(event);
						else commonOnKeyDown(event);
						if (currentOpen) onNavigate(event);
					}
				},
				onFocus(event) {
					if (event.target !== event.currentTarget) return;
					if (store.select("open") && !virtual) {
						indexRef.current = -1;
						onNavigate(event);
					}
				},
				onPointerDown: checkVirtualPointer,
				onPointerEnter: checkVirtualPointer,
				onMouseDown: checkVirtualMouse,
				onClick: checkVirtualMouse
			};
		}, [
			commonOnKeyDown,
			focusItemOnOpen,
			getMinEnabledIndex,
			nested,
			onNavigate,
			store,
			openOnArrowKeyDown,
			orientation,
			triggerOrientation,
			getParentOrientation,
			rtl,
			selectedIndexRef,
			virtual,
			floatingFocusElementRef
		]);
		const reference = react.useMemo(() => {
			return {
				...ariaActiveDescendantProp,
				...trigger
			};
		}, [ariaActiveDescendantProp, trigger]);
		return react.useMemo(() => enabled ? {
			reference,
			floating,
			item,
			trigger
		} : {}, [
			enabled,
			reference,
			floating,
			trigger,
			item
		]);
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/floating-ui-react/hooks/useTypeahead.mjs
/**
	* Provides a matching callback that can be used to focus an item as the user
	* types, often used in tandem with `useListNavigation()`.
	* @see https://floating-ui.com/docs/useTypeahead
	*/
	function useTypeahead(store, props) {
		const { listRef, elementsRef, activeIndex, onMatch: onMatchProp, disabledIndices, onTyping: onTypingProp, enabled = true, resetMs = 750, selectedIndex = null } = props;
		const onTyping = useStableCallback(onTypingProp);
		const open = store.useState("open");
		const timeout = useTimeout();
		const stringRef = react.useRef("");
		const prevIndexRef = react.useRef(selectedIndex ?? activeIndex ?? -1);
		const matchIndexRef = react.useRef(null);
		const onKeyDown = useStableCallback((event) => {
			function getElement(index) {
				return elementsRef?.current[index];
			}
			function isItemAvailable(index) {
				const element = getElement(index);
				if (element && !isElementVisible(element) || element?.matches(":disabled")) return false;
				return disabledIndices == null || !isListIndexDisabled(EMPTY_ARRAY$1, index, disabledIndices);
			}
			function getMatchingIndex(list, string, startIndex = 0) {
				if (list.length === 0) return -1;
				const normalizedStartIndex = (startIndex % list.length + list.length) % list.length;
				const lowerString = string.toLowerCase();
				for (let offset = 0; offset < list.length; offset += 1) {
					const index = (normalizedStartIndex + offset) % list.length;
					if (!list[index]?.toLowerCase().startsWith(lowerString) || !isItemAvailable(index)) continue;
					return index;
				}
				return -1;
			}
			const listContent = listRef.current;
			if (stringRef.current.length > 0 && event.key === " ") {
				stopEvent(event);
				onTyping?.(true);
			}
			if (stringRef.current.length > 0 && stringRef.current[0] !== " ") {
				if (getMatchingIndex(listContent, stringRef.current) === -1 && event.key !== " ") onTyping?.(false);
			}
			if (listContent == null || event.key.length !== 1 || event.ctrlKey || event.metaKey || event.altKey) return;
			if (open && event.key !== " ") {
				stopEvent(event);
				onTyping?.(true);
			}
			const isNewSession = stringRef.current === "";
			if (isNewSession) prevIndexRef.current = selectedIndex ?? activeIndex ?? -1;
			if (listContent.every((text, index) => text && isItemAvailable(index) ? text[0]?.toLowerCase() !== text[1]?.toLowerCase() : true) && stringRef.current === event.key) {
				stringRef.current = "";
				prevIndexRef.current = matchIndexRef.current;
			}
			stringRef.current += event.key;
			timeout.start(resetMs, () => {
				stringRef.current = "";
				prevIndexRef.current = matchIndexRef.current;
				onTyping?.(false);
			});
			const startIndex = ((isNewSession ? selectedIndex ?? activeIndex ?? -1 : prevIndexRef.current) ?? 0) + 1;
			const index = getMatchingIndex(listContent, stringRef.current, startIndex);
			if (index !== -1) {
				onMatchProp?.(index, event);
				matchIndexRef.current = index;
			} else if (event.key !== " ") {
				stringRef.current = "";
				onTyping?.(false);
			}
		});
		const onBlur = useStableCallback((event) => {
			const next = event.relatedTarget;
			const currentDomReferenceElement = store.select("domReferenceElement");
			const currentFloatingElement = store.select("floatingElement");
			if (contains(currentDomReferenceElement, next) || contains(currentFloatingElement, next)) return;
			timeout.clear();
			stringRef.current = "";
			prevIndexRef.current = matchIndexRef.current;
			onTyping?.(false);
		});
		useIsoLayoutEffect(() => {
			if (!open && selectedIndex !== null) return;
			timeout.clear();
			matchIndexRef.current = null;
			if (stringRef.current !== "") {
				stringRef.current = "";
				onTyping?.(false);
			}
		}, [
			open,
			selectedIndex,
			timeout,
			onTyping
		]);
		const sharedProps = react.useMemo(() => ({
			onKeyDown,
			onBlur
		}), [onKeyDown, onBlur]);
		return react.useMemo(() => enabled ? {
			reference: sharedProps,
			floating: sharedProps
		} : {}, [enabled, sharedProps]);
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/floating-ui-react/safePolygon.mjs
	const CURSOR_SPEED_THRESHOLD = .1;
	const CURSOR_SPEED_THRESHOLD_SQUARED = CURSOR_SPEED_THRESHOLD * CURSOR_SPEED_THRESHOLD;
	const POLYGON_BUFFER = .5;
	function hasIntersectingEdge(pointX, pointY, xi, yi, xj, yj) {
		return yi >= pointY !== yj >= pointY && pointX <= (xj - xi) * (pointY - yi) / (yj - yi) + xi;
	}
	function isPointInQuadrilateral(pointX, pointY, x1, y1, x2, y2, x3, y3, x4, y4) {
		let isInsideValue = false;
		if (hasIntersectingEdge(pointX, pointY, x1, y1, x2, y2)) isInsideValue = !isInsideValue;
		if (hasIntersectingEdge(pointX, pointY, x2, y2, x3, y3)) isInsideValue = !isInsideValue;
		if (hasIntersectingEdge(pointX, pointY, x3, y3, x4, y4)) isInsideValue = !isInsideValue;
		if (hasIntersectingEdge(pointX, pointY, x4, y4, x1, y1)) isInsideValue = !isInsideValue;
		return isInsideValue;
	}
	function isInsideRect(pointX, pointY, rect) {
		return pointX >= rect.x && pointX <= rect.x + rect.width && pointY >= rect.y && pointY <= rect.y + rect.height;
	}
	function isInsideAxisAlignedRect(pointX, pointY, x1, y1, x2, y2) {
		return pointX >= Math.min(x1, x2) && pointX <= Math.max(x1, x2) && pointY >= Math.min(y1, y2) && pointY <= Math.max(y1, y2);
	}
	/**
	* Generates a safe polygon area that the user can traverse without closing the
	* floating element once leaving the reference element.
	* @see https://floating-ui.com/docs/useHover#safepolygon
	*/
	function safePolygon(options = {}) {
		const { blockPointerEvents = false } = options;
		const timeout = new Timeout();
		const fn = ({ x, y, placement, elements, onClose, nodeId, tree }) => {
			const side = placement?.split("-")[0];
			let hasLanded = false;
			let lastX = null;
			let lastY = null;
			let lastCursorTime = typeof performance !== "undefined" ? performance.now() : 0;
			function isCursorMovingSlowly(nextX, nextY) {
				const currentTime = performance.now();
				const elapsedTime = currentTime - lastCursorTime;
				if (lastX === null || lastY === null || elapsedTime === 0) {
					lastX = nextX;
					lastY = nextY;
					lastCursorTime = currentTime;
					return false;
				}
				const deltaX = nextX - lastX;
				const deltaY = nextY - lastY;
				const distanceSquared = deltaX * deltaX + deltaY * deltaY;
				const thresholdSquared = elapsedTime * elapsedTime * CURSOR_SPEED_THRESHOLD_SQUARED;
				lastX = nextX;
				lastY = nextY;
				lastCursorTime = currentTime;
				return distanceSquared < thresholdSquared;
			}
			function close() {
				timeout.clear();
				onClose();
			}
			return function onMouseMove(event) {
				timeout.clear();
				const domReference = elements.domReference;
				const floating = elements.floating;
				if (!domReference || !floating || side == null || x == null || y == null) return;
				const { clientX, clientY } = event;
				const target = getTarget(event);
				const isLeave = event.type === "mouseleave";
				const isOverFloatingEl = contains(floating, target);
				const isOverReferenceEl = contains(domReference, target);
				if (isOverFloatingEl) {
					hasLanded = true;
					if (!isLeave) return;
				}
				if (isOverReferenceEl) {
					hasLanded = false;
					if (!isLeave) {
						hasLanded = true;
						return;
					}
				}
				if (isLeave && isElement(event.relatedTarget) && contains(floating, event.relatedTarget)) return;
				function hasOpenChildNode() {
					return Boolean(tree && getNodeChildren(tree.nodesRef.current, nodeId).length > 0);
				}
				function closeIfNoOpenChild() {
					if (!hasOpenChildNode()) close();
				}
				if (hasOpenChildNode()) return;
				const refRect = domReference.getBoundingClientRect();
				const rect = floating.getBoundingClientRect();
				const cursorLeaveFromRight = x > rect.right - rect.width / 2;
				const cursorLeaveFromBottom = y > rect.bottom - rect.height / 2;
				const isFloatingWider = rect.width > refRect.width;
				const isFloatingTaller = rect.height > refRect.height;
				const left = (isFloatingWider ? refRect : rect).left;
				const right = (isFloatingWider ? refRect : rect).right;
				const top = (isFloatingTaller ? refRect : rect).top;
				const bottom = (isFloatingTaller ? refRect : rect).bottom;
				if (side === "top" && y >= refRect.bottom - 1 || side === "bottom" && y <= refRect.top + 1 || side === "left" && x >= refRect.right - 1 || side === "right" && x <= refRect.left + 1) {
					closeIfNoOpenChild();
					return;
				}
				let isInsideTroughRect = false;
				switch (side) {
					case "top":
						isInsideTroughRect = isInsideAxisAlignedRect(clientX, clientY, left, refRect.top + 1, right, rect.bottom - 1);
						break;
					case "bottom":
						isInsideTroughRect = isInsideAxisAlignedRect(clientX, clientY, left, rect.top + 1, right, refRect.bottom - 1);
						break;
					case "left":
						isInsideTroughRect = isInsideAxisAlignedRect(clientX, clientY, rect.right - 1, bottom, refRect.left + 1, top);
						break;
					case "right": isInsideTroughRect = isInsideAxisAlignedRect(clientX, clientY, refRect.right - 1, bottom, rect.left + 1, top);
				}
				if (isInsideTroughRect) return;
				if (hasLanded && !isInsideRect(clientX, clientY, refRect)) {
					closeIfNoOpenChild();
					return;
				}
				if (!isLeave && isCursorMovingSlowly(clientX, clientY)) {
					closeIfNoOpenChild();
					return;
				}
				let isInsidePolygon = false;
				switch (side) {
					case "top": {
						const cursorXOffset = isFloatingWider ? POLYGON_BUFFER / 2 : POLYGON_BUFFER * 4;
						const cursorPointOneX = isFloatingWider ? x + cursorXOffset : cursorLeaveFromRight ? x + cursorXOffset : x - cursorXOffset;
						const cursorPointTwoX = isFloatingWider ? x - cursorXOffset : cursorLeaveFromRight ? x + cursorXOffset : x - cursorXOffset;
						const cursorPointY = y + POLYGON_BUFFER + 1;
						const commonYLeft = cursorLeaveFromRight ? rect.bottom - POLYGON_BUFFER : isFloatingWider ? rect.bottom - POLYGON_BUFFER : rect.top;
						const commonYRight = cursorLeaveFromRight ? isFloatingWider ? rect.bottom - POLYGON_BUFFER : rect.top : rect.bottom - POLYGON_BUFFER;
						isInsidePolygon = isPointInQuadrilateral(clientX, clientY, cursorPointOneX, cursorPointY, cursorPointTwoX, cursorPointY, rect.left, commonYLeft, rect.right, commonYRight);
						break;
					}
					case "bottom": {
						const cursorXOffset = isFloatingWider ? POLYGON_BUFFER / 2 : POLYGON_BUFFER * 4;
						const cursorPointOneX = isFloatingWider ? x + cursorXOffset : cursorLeaveFromRight ? x + cursorXOffset : x - cursorXOffset;
						const cursorPointTwoX = isFloatingWider ? x - cursorXOffset : cursorLeaveFromRight ? x + cursorXOffset : x - cursorXOffset;
						const cursorPointY = y - POLYGON_BUFFER;
						const commonYLeft = cursorLeaveFromRight ? rect.top + POLYGON_BUFFER : isFloatingWider ? rect.top + POLYGON_BUFFER : rect.bottom;
						const commonYRight = cursorLeaveFromRight ? isFloatingWider ? rect.top + POLYGON_BUFFER : rect.bottom : rect.top + POLYGON_BUFFER;
						isInsidePolygon = isPointInQuadrilateral(clientX, clientY, cursorPointOneX, cursorPointY, cursorPointTwoX, cursorPointY, rect.left, commonYLeft, rect.right, commonYRight);
						break;
					}
					case "left": {
						const cursorYOffset = isFloatingTaller ? POLYGON_BUFFER / 2 : POLYGON_BUFFER * 4;
						const cursorPointOneY = isFloatingTaller ? y + cursorYOffset : cursorLeaveFromBottom ? y + cursorYOffset : y - cursorYOffset;
						const cursorPointTwoY = isFloatingTaller ? y - cursorYOffset : cursorLeaveFromBottom ? y + cursorYOffset : y - cursorYOffset;
						const cursorPointX = x + POLYGON_BUFFER + 1;
						const commonXTop = cursorLeaveFromBottom ? rect.right - POLYGON_BUFFER : isFloatingTaller ? rect.right - POLYGON_BUFFER : rect.left;
						const commonXBottom = cursorLeaveFromBottom ? isFloatingTaller ? rect.right - POLYGON_BUFFER : rect.left : rect.right - POLYGON_BUFFER;
						isInsidePolygon = isPointInQuadrilateral(clientX, clientY, commonXTop, rect.top, commonXBottom, rect.bottom, cursorPointX, cursorPointOneY, cursorPointX, cursorPointTwoY);
						break;
					}
					case "right": {
						const cursorYOffset = isFloatingTaller ? POLYGON_BUFFER / 2 : POLYGON_BUFFER * 4;
						const cursorPointOneY = isFloatingTaller ? y + cursorYOffset : cursorLeaveFromBottom ? y + cursorYOffset : y - cursorYOffset;
						const cursorPointTwoY = isFloatingTaller ? y - cursorYOffset : cursorLeaveFromBottom ? y + cursorYOffset : y - cursorYOffset;
						const cursorPointX = x - POLYGON_BUFFER;
						const commonXTop = cursorLeaveFromBottom ? rect.left + POLYGON_BUFFER : isFloatingTaller ? rect.left + POLYGON_BUFFER : rect.right;
						const commonXBottom = cursorLeaveFromBottom ? isFloatingTaller ? rect.left + POLYGON_BUFFER : rect.right : rect.left + POLYGON_BUFFER;
						isInsidePolygon = isPointInQuadrilateral(clientX, clientY, cursorPointX, cursorPointOneY, cursorPointX, cursorPointTwoY, commonXTop, rect.top, commonXBottom, rect.bottom);
						break;
					}
				}
				if (!isInsidePolygon) closeIfNoOpenChild();
				else if (!hasLanded) timeout.start(40, closeIfNoOpenChild);
			};
		};
		fn.__options = {
			...options,
			blockPointerEvents
		};
		return fn;
	}

// node_modules/.store/@floating-ui/core@1.8.0-3V8aS7jJHHGcsCINjP9-5A/node_modules/@floating-ui/core/dist/floating-ui.core.mjs
	function computeCoordsFromPlacement(_ref, placement, rtl) {
		let { reference, floating } = _ref;
		const sideAxis = getSideAxis(placement);
		const alignmentAxis = getAlignmentAxis(placement);
		const alignLength = getAxisLength(alignmentAxis);
		const side = getSide(placement);
		const isVertical = sideAxis === "y";
		const commonX = reference.x + reference.width / 2 - floating.width / 2;
		const commonY = reference.y + reference.height / 2 - floating.height / 2;
		const commonAlign = reference[alignLength] / 2 - floating[alignLength] / 2;
		let coords;
		switch (side) {
			case "top":
				coords = {
					x: commonX,
					y: reference.y - floating.height
				};
				break;
			case "bottom":
				coords = {
					x: commonX,
					y: reference.y + reference.height
				};
				break;
			case "right":
				coords = {
					x: reference.x + reference.width,
					y: commonY
				};
				break;
			case "left":
				coords = {
					x: reference.x - floating.width,
					y: commonY
				};
				break;
			default: coords = {
				x: reference.x,
				y: reference.y
			};
		}
		const alignment = getAlignment(placement);
		if (alignment) coords[alignmentAxis] += commonAlign * (alignment === "end" ? 1 : -1) * (rtl && isVertical ? -1 : 1);
		return coords;
	}
	/**
	* Resolves with an object of overflow side offsets that determine how much the
	* element is overflowing a given clipping boundary on each side.
	* - positive = overflowing the boundary by that number of pixels
	* - negative = how many pixels left before it will overflow
	* - 0 = lies flush with the boundary
	* @see https://floating-ui.com/docs/detectOverflow
	*/
	async function detectOverflow(state, options) {
		var _await$platform$isEle;
		if (options === void 0) options = {};
		const { x, y, platform, rects, elements, strategy } = state;
		const { boundary = "clippingAncestors", rootBoundary = "viewport", elementContext = "floating", altBoundary = false, padding = 0 } = evaluate(options, state);
		const paddingObject = getPaddingObject(padding);
		const element = elements[altBoundary ? elementContext === "floating" ? "reference" : "floating" : elementContext];
		const clippingClientRect = rectToClientRect(await platform.getClippingRect({
			element: ((_await$platform$isEle = await (platform.isElement == null ? void 0 : platform.isElement(element))) != null ? _await$platform$isEle : true) ? element : element.contextElement || await (platform.getDocumentElement == null ? void 0 : platform.getDocumentElement(elements.floating)),
			boundary,
			rootBoundary,
			strategy
		}));
		const rect = elementContext === "floating" ? {
			x,
			y,
			width: rects.floating.width,
			height: rects.floating.height
		} : rects.reference;
		const offsetParent = await (platform.getOffsetParent == null ? void 0 : platform.getOffsetParent(elements.floating));
		const offsetScale = await (platform.isElement == null ? void 0 : platform.isElement(offsetParent)) && await (platform.getScale == null ? void 0 : platform.getScale(offsetParent)) || {
			x: 1,
			y: 1
		};
		const elementClientRect = rectToClientRect(platform.convertOffsetParentRelativeRectToViewportRelativeRect ? await platform.convertOffsetParentRelativeRectToViewportRelativeRect({
			elements,
			rect,
			offsetParent,
			strategy
		}) : rect);
		return {
			top: (clippingClientRect.top - elementClientRect.top + paddingObject.top) / offsetScale.y,
			bottom: (elementClientRect.bottom - clippingClientRect.bottom + paddingObject.bottom) / offsetScale.y,
			left: (clippingClientRect.left - elementClientRect.left + paddingObject.left) / offsetScale.x,
			right: (elementClientRect.right - clippingClientRect.right + paddingObject.right) / offsetScale.x
		};
	}
	const MAX_RESET_COUNT = 50;
	/**
	* Computes the `x` and `y` coordinates that will place the floating element
	* next to a given reference element.
	*
	* This export does not have any `platform` interface logic. You will need to
	* write one for the platform you are using Floating UI with.
	*/
	const computePosition$1 = async (reference, floating, config) => {
		const { placement = "bottom", strategy = "absolute", middleware = [], platform } = config;
		const platformWithDetectOverflow = platform.detectOverflow ? platform : {
			...platform,
			detectOverflow
		};
		const rtl = await (platform.isRTL == null ? void 0 : platform.isRTL(floating));
		let rects = await platform.getElementRects({
			reference,
			floating,
			strategy
		});
		let { x, y } = computeCoordsFromPlacement(rects, placement, rtl);
		let statefulPlacement = placement;
		let resetCount = 0;
		const middlewareData = {};
		for (let i = 0; i < middleware.length; i++) {
			const currentMiddleware = middleware[i];
			if (!currentMiddleware) continue;
			const { name, fn } = currentMiddleware;
			const { x: nextX, y: nextY, data, reset } = await fn({
				x,
				y,
				initialPlacement: placement,
				placement: statefulPlacement,
				strategy,
				middlewareData,
				rects,
				platform: platformWithDetectOverflow,
				elements: {
					reference,
					floating
				}
			});
			x = nextX != null ? nextX : x;
			y = nextY != null ? nextY : y;
			middlewareData[name] = {
				...middlewareData[name],
				...data
			};
			if (reset && resetCount < MAX_RESET_COUNT) {
				resetCount++;
				if (typeof reset === "object") {
					if (reset.placement) statefulPlacement = reset.placement;
					if (reset.rects) rects = reset.rects === true ? await platform.getElementRects({
						reference,
						floating,
						strategy
					}) : reset.rects;
					({x, y} = computeCoordsFromPlacement(rects, statefulPlacement, rtl));
				}
				i = -1;
			}
		}
		return {
			x,
			y,
			placement: statefulPlacement,
			strategy,
			middlewareData
		};
	};
	/**
	* Optimizes the visibility of the floating element by flipping the `placement`
	* in order to keep it in view when the preferred placement(s) will overflow the
	* clipping boundary. Alternative to `autoPlacement`.
	* @see https://floating-ui.com/docs/flip
	*/
	const flip$1 = function(options) {
		if (options === void 0) options = {};
		return {
			name: "flip",
			options,
			async fn(state) {
				var _middlewareData$arrow, _middlewareData$flip;
				const { placement, middlewareData, rects, initialPlacement, platform, elements } = state;
				const { mainAxis: checkMainAxis = true, crossAxis: checkCrossAxis = true, fallbackPlacements: specifiedFallbackPlacements, fallbackStrategy = "bestFit", fallbackAxisSideDirection = "none", flipAlignment = true, ...detectOverflowOptions } = evaluate(options, state);
				if ((_middlewareData$arrow = middlewareData.arrow) != null && _middlewareData$arrow.alignmentOffset) return {};
				const side = getSide(placement);
				const initialSideAxis = getSideAxis(initialPlacement);
				const isBasePlacement = getSide(initialPlacement) === initialPlacement;
				const rtl = await (platform.isRTL == null ? void 0 : platform.isRTL(elements.floating));
				const fallbackPlacements = specifiedFallbackPlacements || (isBasePlacement || !flipAlignment ? [getOppositePlacement(initialPlacement)] : getExpandedPlacements(initialPlacement));
				const hasFallbackAxisSideDirection = fallbackAxisSideDirection !== "none";
				if (!specifiedFallbackPlacements && hasFallbackAxisSideDirection) fallbackPlacements.push(...getOppositeAxisPlacements(initialPlacement, flipAlignment, fallbackAxisSideDirection, rtl));
				const placements = [initialPlacement, ...fallbackPlacements];
				const overflow = await platform.detectOverflow(state, detectOverflowOptions);
				const overflows = [];
				let overflowsData = ((_middlewareData$flip = middlewareData.flip) == null ? void 0 : _middlewareData$flip.overflows) || [];
				if (checkMainAxis) overflows.push(overflow[side]);
				if (checkCrossAxis) {
					const sides = getAlignmentSides(placement, rects, rtl);
					overflows.push(overflow[sides[0]], overflow[sides[1]]);
				}
				overflowsData = [...overflowsData, {
					placement,
					overflows
				}];
				if (!overflows.every((side) => side <= 0)) {
					var _middlewareData$flip2, _overflowsData$filter;
					const nextIndex = (((_middlewareData$flip2 = middlewareData.flip) == null ? void 0 : _middlewareData$flip2.index) || 0) + 1;
					const nextPlacement = placements[nextIndex];
					if (nextPlacement) {
						if (!(checkCrossAxis === "alignment" ? initialSideAxis !== getSideAxis(nextPlacement) : false) || overflowsData.every((d) => getSideAxis(d.placement) === initialSideAxis ? d.overflows[0] > 0 : true)) return {
							data: {
								index: nextIndex,
								overflows: overflowsData
							},
							reset: { placement: nextPlacement }
						};
					}
					let resetPlacement = (_overflowsData$filter = overflowsData.filter((d) => d.overflows[0] <= 0).sort((a, b) => a.overflows[1] - b.overflows[1])[0]) == null ? void 0 : _overflowsData$filter.placement;
					if (!resetPlacement) switch (fallbackStrategy) {
						case "bestFit": {
							var _overflowsData$filter2;
							const placement = (_overflowsData$filter2 = overflowsData.filter((d) => {
								if (hasFallbackAxisSideDirection) {
									const currentSideAxis = getSideAxis(d.placement);
									return currentSideAxis === initialSideAxis || currentSideAxis === "y";
								}
								return true;
							}).map((d) => [d.placement, d.overflows.filter((overflow) => overflow > 0).reduce((acc, overflow) => acc + overflow, 0)]).sort((a, b) => a[1] - b[1])[0]) == null ? void 0 : _overflowsData$filter2[0];
							if (placement) resetPlacement = placement;
							break;
						}
						case "initialPlacement": resetPlacement = initialPlacement;
					}
					if (placement !== resetPlacement) return { reset: { placement: resetPlacement } };
				}
				return {};
			}
		};
	};
	const originSides = /*#__PURE__*/ new Set(["left", "top"]);
	async function convertValueToCoords(state, options) {
		const { placement, platform, elements } = state;
		const rtl = await (platform.isRTL == null ? void 0 : platform.isRTL(elements.floating));
		const side = getSide(placement);
		const alignment = getAlignment(placement);
		const isVertical = getSideAxis(placement) === "y";
		const mainAxisMulti = originSides.has(side) ? -1 : 1;
		const crossAxisMulti = rtl && isVertical ? -1 : 1;
		const rawValue = evaluate(options, state);
		let { mainAxis, crossAxis, alignmentAxis } = typeof rawValue === "number" ? {
			mainAxis: rawValue,
			crossAxis: 0,
			alignmentAxis: null
		} : {
			mainAxis: rawValue.mainAxis || 0,
			crossAxis: rawValue.crossAxis || 0,
			alignmentAxis: rawValue.alignmentAxis
		};
		if (alignment && typeof alignmentAxis === "number") crossAxis = alignment === "end" ? alignmentAxis * -1 : alignmentAxis;
		return isVertical ? {
			x: crossAxis * crossAxisMulti,
			y: mainAxis * mainAxisMulti
		} : {
			x: mainAxis * mainAxisMulti,
			y: crossAxis * crossAxisMulti
		};
	}
	/**
	* Modifies the placement by translating the floating element along the
	* specified axes.
	* A number (shorthand for `mainAxis` or distance), or an axes configuration
	* object may be passed.
	* @see https://floating-ui.com/docs/offset
	*/
	const offset$1 = function(options) {
		if (options === void 0) options = 0;
		return {
			name: "offset",
			options,
			async fn(state) {
				var _middlewareData$offse, _middlewareData$arrow;
				const { x, y, placement, middlewareData } = state;
				const diffCoords = await convertValueToCoords(state, options);
				if (placement === ((_middlewareData$offse = middlewareData.offset) == null ? void 0 : _middlewareData$offse.placement) && (_middlewareData$arrow = middlewareData.arrow) != null && _middlewareData$arrow.alignmentOffset) return {};
				return {
					x: x + diffCoords.x,
					y: y + diffCoords.y,
					data: {
						...diffCoords,
						placement
					}
				};
			}
		};
	};
	/**
	* Optimizes the visibility of the floating element by shifting it in order to
	* keep it in view when it will overflow the clipping boundary.
	* @see https://floating-ui.com/docs/shift
	*/
	const shift$1 = function(options) {
		if (options === void 0) options = {};
		return {
			name: "shift",
			options,
			async fn(state) {
				const { x, y, placement, platform } = state;
				const { mainAxis: checkMainAxis = true, crossAxis: checkCrossAxis = false, limiter = { fn: (_ref) => {
					let { x, y } = _ref;
					return {
						x,
						y
					};
				} }, ...detectOverflowOptions } = evaluate(options, state);
				const coords = {
					x,
					y
				};
				const overflow = await platform.detectOverflow(state, detectOverflowOptions);
				const crossAxis = getSideAxis(placement);
				const mainAxis = getOppositeAxis(crossAxis);
				let mainAxisCoord = coords[mainAxis];
				let crossAxisCoord = coords[crossAxis];
				const clampCoord = (axis, coord) => clamp(coord + overflow[axis === "y" ? "top" : "left"], coord, coord - overflow[axis === "y" ? "bottom" : "right"]);
				if (checkMainAxis) mainAxisCoord = clampCoord(mainAxis, mainAxisCoord);
				if (checkCrossAxis) crossAxisCoord = clampCoord(crossAxis, crossAxisCoord);
				const limitedCoords = limiter.fn({
					...state,
					[mainAxis]: mainAxisCoord,
					[crossAxis]: crossAxisCoord
				});
				return {
					...limitedCoords,
					data: {
						x: limitedCoords.x - x,
						y: limitedCoords.y - y,
						enabled: {
							[mainAxis]: checkMainAxis,
							[crossAxis]: checkCrossAxis
						}
					}
				};
			}
		};
	};
	/**
	* Built-in `limiter` that will stop `shift()` at a certain point.
	*/
	const limitShift$1 = function(options) {
		if (options === void 0) options = {};
		return {
			options,
			fn(state) {
				var _rawOffset$mainAxis, _rawOffset$crossAxis;
				const { x, y, placement, rects, middlewareData } = state;
				const { offset = 0, mainAxis: checkMainAxis = true, crossAxis: checkCrossAxis = true } = evaluate(options, state);
				const coords = {
					x,
					y
				};
				const crossAxis = getSideAxis(placement);
				const mainAxis = getOppositeAxis(crossAxis);
				let mainAxisCoord = coords[mainAxis];
				let crossAxisCoord = coords[crossAxis];
				const rawOffset = evaluate(offset, state);
				const computedOffset = typeof rawOffset === "number" ? {
					mainAxis: rawOffset,
					crossAxis: 0
				} : {
					mainAxis: (_rawOffset$mainAxis = rawOffset.mainAxis) != null ? _rawOffset$mainAxis : 0,
					crossAxis: (_rawOffset$crossAxis = rawOffset.crossAxis) != null ? _rawOffset$crossAxis : 0
				};
				if (checkMainAxis) {
					const len = mainAxis === "y" ? "height" : "width";
					const limitMin = rects.reference[mainAxis] - rects.floating[len] + computedOffset.mainAxis;
					const limitMax = rects.reference[mainAxis] + rects.reference[len] - computedOffset.mainAxis;
					if (mainAxisCoord < limitMin) mainAxisCoord = limitMin;
					else if (mainAxisCoord > limitMax) mainAxisCoord = limitMax;
				}
				if (checkCrossAxis) {
					var _middlewareData$offse, _middlewareData$offse2;
					const len = mainAxis === "y" ? "width" : "height";
					const isOriginSide = originSides.has(getSide(placement));
					const limitMin = rects.reference[crossAxis] - rects.floating[len] + (isOriginSide ? ((_middlewareData$offse = middlewareData.offset) == null ? void 0 : _middlewareData$offse[crossAxis]) || 0 : 0) + (isOriginSide ? 0 : computedOffset.crossAxis);
					const limitMax = rects.reference[crossAxis] + rects.reference[len] + (isOriginSide ? 0 : ((_middlewareData$offse2 = middlewareData.offset) == null ? void 0 : _middlewareData$offse2[crossAxis]) || 0) - (isOriginSide ? computedOffset.crossAxis : 0);
					if (crossAxisCoord < limitMin) crossAxisCoord = limitMin;
					else if (crossAxisCoord > limitMax) crossAxisCoord = limitMax;
				}
				return {
					[mainAxis]: mainAxisCoord,
					[crossAxis]: crossAxisCoord
				};
			}
		};
	};
	/**
	* Provides data that allows you to change the size of the floating element —
	* for instance, prevent it from overflowing the clipping boundary or match the
	* width of the reference element.
	* @see https://floating-ui.com/docs/size
	*/
	const size$1 = function(options) {
		if (options === void 0) options = {};
		return {
			name: "size",
			options,
			async fn(state) {
				const { placement, rects, platform, elements } = state;
				const { apply = () => {}, ...detectOverflowOptions } = evaluate(options, state);
				const overflow = await platform.detectOverflow(state, detectOverflowOptions);
				const side = getSide(placement);
				const alignment = getAlignment(placement);
				const isYAxis = getSideAxis(placement) === "y";
				const { width, height } = rects.floating;
				let heightSide;
				let widthSide;
				if (side === "top" || side === "bottom") {
					heightSide = side;
					widthSide = alignment === (await (platform.isRTL == null ? void 0 : platform.isRTL(elements.floating)) ? "start" : "end") ? "left" : "right";
				} else {
					widthSide = side;
					heightSide = alignment === "end" ? "top" : "bottom";
				}
				const maximumClippingHeight = height - overflow.top - overflow.bottom;
				const maximumClippingWidth = width - overflow.left - overflow.right;
				const overflowAvailableHeight = min(height - overflow[heightSide], maximumClippingHeight);
				const overflowAvailableWidth = min(width - overflow[widthSide], maximumClippingWidth);
				const shiftData = state.middlewareData.shift;
				const noShift = !shiftData;
				let availableHeight = overflowAvailableHeight;
				let availableWidth = overflowAvailableWidth;
				if (shiftData != null && shiftData.enabled.x) availableWidth = maximumClippingWidth;
				if (shiftData != null && shiftData.enabled.y) availableHeight = maximumClippingHeight;
				if (noShift && !alignment) {
					if (isYAxis) availableWidth = width - 2 * max(overflow.left, overflow.right);
					else availableHeight = height - 2 * max(overflow.top, overflow.bottom);
				}
				await apply({
					...state,
					availableWidth,
					availableHeight
				});
				const nextDimensions = await platform.getDimensions(elements.floating);
				if (width !== nextDimensions.width || height !== nextDimensions.height) return { reset: { rects: true } };
				return {};
			}
		};
	};

// node_modules/.store/@floating-ui/dom@1.8.0-vHXcr4FgWneV0cgwFw-d7A/node_modules/@floating-ui/dom/dist/floating-ui.dom.mjs
	function getCssDimensions(element) {
		const css = getComputedStyle$1(element);
		let width = parseFloat(css.width) || 0;
		let height = parseFloat(css.height) || 0;
		const hasOffset = isHTMLElement(element);
		const offsetWidth = hasOffset ? element.offsetWidth : width;
		const offsetHeight = hasOffset ? element.offsetHeight : height;
		const shouldFallback = round(width) !== offsetWidth || round(height) !== offsetHeight;
		if (shouldFallback) {
			width = offsetWidth;
			height = offsetHeight;
		}
		return {
			width,
			height,
			$: shouldFallback
		};
	}
	function unwrapElement(element) {
		return !isElement(element) ? element.contextElement : element;
	}
	function getScale(element) {
		const domElement = unwrapElement(element);
		if (!isHTMLElement(domElement)) return createCoords(1);
		const rect = domElement.getBoundingClientRect();
		const { width, height, $ } = getCssDimensions(domElement);
		let x = ($ ? round(rect.width) : rect.width) / width;
		let y = ($ ? round(rect.height) : rect.height) / height;
		if (!x || !Number.isFinite(x)) x = 1;
		if (!y || !Number.isFinite(y)) y = 1;
		return {
			x,
			y
		};
	}
	const noOffsets = /*#__PURE__*/ createCoords(0);
	function getVisualOffsets(element) {
		const win = getWindow(element);
		if (!isWebKit() || !win.visualViewport) return noOffsets;
		return {
			x: win.visualViewport.offsetLeft,
			y: win.visualViewport.offsetTop
		};
	}
	function shouldAddVisualOffsets(element, isFixed, floatingOffsetParent) {
		if (isFixed === void 0) isFixed = false;
		return !!floatingOffsetParent && isFixed && floatingOffsetParent === getWindow(element);
	}
	function getBoundingClientRect(element, includeScale, isFixedStrategy, offsetParent) {
		if (includeScale === void 0) includeScale = false;
		if (isFixedStrategy === void 0) isFixedStrategy = false;
		const clientRect = element.getBoundingClientRect();
		const domElement = unwrapElement(element);
		let scale = createCoords(1);
		if (includeScale) {
			if (offsetParent) {
				if (isElement(offsetParent)) scale = getScale(offsetParent);
			} else scale = getScale(element);
		}
		const visualOffsets = shouldAddVisualOffsets(domElement, isFixedStrategy, offsetParent) ? getVisualOffsets(domElement) : createCoords(0);
		let x = (clientRect.left + visualOffsets.x) / scale.x;
		let y = (clientRect.top + visualOffsets.y) / scale.y;
		let width = clientRect.width / scale.x;
		let height = clientRect.height / scale.y;
		if (domElement && offsetParent) {
			const win = getWindow(domElement);
			const offsetWin = isElement(offsetParent) ? getWindow(offsetParent) : offsetParent;
			let currentWin = win;
			let currentIFrame = getFrameElement(currentWin);
			while (currentIFrame && offsetWin !== currentWin) {
				const iframeScale = getScale(currentIFrame);
				const iframeRect = currentIFrame.getBoundingClientRect();
				const css = getComputedStyle$1(currentIFrame);
				const left = iframeRect.left + (currentIFrame.clientLeft + parseFloat(css.paddingLeft)) * iframeScale.x;
				const top = iframeRect.top + (currentIFrame.clientTop + parseFloat(css.paddingTop)) * iframeScale.y;
				x *= iframeScale.x;
				y *= iframeScale.y;
				width *= iframeScale.x;
				height *= iframeScale.y;
				x += left;
				y += top;
				currentWin = getWindow(currentIFrame);
				currentIFrame = getFrameElement(currentWin);
			}
		}
		return rectToClientRect({
			width,
			height,
			x,
			y
		});
	}
	function getWindowScrollBarX(element, rect) {
		const leftScroll = getNodeScroll(element).scrollLeft;
		if (!rect) return getBoundingClientRect(getDocumentElement(element)).left + leftScroll;
		return rect.left + leftScroll;
	}
	function getHTMLOffset(documentElement, scroll) {
		const htmlRect = documentElement.getBoundingClientRect();
		return {
			x: htmlRect.left + scroll.scrollLeft - getWindowScrollBarX(documentElement, htmlRect),
			y: htmlRect.top + scroll.scrollTop
		};
	}
	function convertOffsetParentRelativeRectToViewportRelativeRect(_ref) {
		let { elements, rect, offsetParent, strategy } = _ref;
		const isFixed = strategy === "fixed";
		const documentElement = getDocumentElement(offsetParent);
		const topLayer = elements ? isTopLayer(elements.floating) : false;
		if (offsetParent === documentElement || topLayer && isFixed) return rect;
		let scroll = {
			scrollLeft: 0,
			scrollTop: 0
		};
		let scale = createCoords(1);
		const offsets = createCoords(0);
		const isOffsetParentAnElement = isHTMLElement(offsetParent);
		if (isOffsetParentAnElement || !isFixed) {
			if (getNodeName(offsetParent) !== "body" || isOverflowElement(documentElement)) scroll = getNodeScroll(offsetParent);
			if (isOffsetParentAnElement) {
				const offsetRect = getBoundingClientRect(offsetParent);
				scale = getScale(offsetParent);
				offsets.x = offsetRect.x + offsetParent.clientLeft;
				offsets.y = offsetRect.y + offsetParent.clientTop;
			}
		}
		const htmlOffset = documentElement && !isOffsetParentAnElement && !isFixed ? getHTMLOffset(documentElement, scroll) : createCoords(0);
		return {
			width: rect.width * scale.x,
			height: rect.height * scale.y,
			x: rect.x * scale.x - scroll.scrollLeft * scale.x + offsets.x + htmlOffset.x,
			y: rect.y * scale.y - scroll.scrollTop * scale.y + offsets.y + htmlOffset.y
		};
	}
	function getClientRects(element) {
		return element.getClientRects ? Array.from(element.getClientRects()) : [];
	}
	function getDocumentRect(html) {
		const scroll = getNodeScroll(html);
		const body = html.ownerDocument.body;
		const width = max(html.scrollWidth, html.clientWidth, body.scrollWidth, body.clientWidth);
		const height = max(html.scrollHeight, html.clientHeight, body.scrollHeight, body.clientHeight);
		let x = -scroll.scrollLeft + getWindowScrollBarX(html);
		const y = -scroll.scrollTop;
		if (getComputedStyle$1(body).direction === "rtl") x += max(html.clientWidth, body.clientWidth) - width;
		return {
			width,
			height,
			x,
			y
		};
	}
	const SCROLLBAR_MAX = 25;
	function getViewportRect(element, strategy, rootBoundary) {
		if (rootBoundary === void 0) rootBoundary = "viewport";
		const isLayoutViewport = rootBoundary === "layoutViewport";
		const win = getWindow(element);
		const html = getDocumentElement(element);
		const visualViewport = win.visualViewport;
		let width = html.clientWidth;
		let height = html.clientHeight;
		let x = 0;
		let y = 0;
		if (visualViewport) {
			const layoutRelativeClientCoords = !isWebKit() || strategy === "fixed";
			if (isLayoutViewport) {
				if (!layoutRelativeClientCoords) {
					x = -visualViewport.offsetLeft;
					y = -visualViewport.offsetTop;
				}
			} else {
				width = visualViewport.width;
				height = visualViewport.height;
				if (layoutRelativeClientCoords) {
					x = visualViewport.offsetLeft;
					y = visualViewport.offsetTop;
				}
			}
		}
		if (getWindowScrollBarX(html) <= 0) {
			const doc = html.ownerDocument;
			const body = doc.body;
			const bodyStyles = getComputedStyle(body);
			const bodyMarginInline = doc.compatMode === "CSS1Compat" ? parseFloat(bodyStyles.marginLeft) + parseFloat(bodyStyles.marginRight) || 0 : 0;
			const reservedWidth = Math.abs(html.clientWidth - body.clientWidth - bodyMarginInline);
			const gutter = getComputedStyle(html).scrollbarGutter === "stable both-edges" ? reservedWidth / 2 : reservedWidth;
			if (gutter <= SCROLLBAR_MAX) width -= gutter;
		}
		return {
			width,
			height,
			x,
			y
		};
	}
	function getInnerBoundingClientRect(element, strategy) {
		const clientRect = getBoundingClientRect(element, true, strategy === "fixed");
		const top = clientRect.top + element.clientTop;
		const left = clientRect.left + element.clientLeft;
		const scale = getScale(element);
		return {
			width: element.clientWidth * scale.x,
			height: element.clientHeight * scale.y,
			x: left * scale.x,
			y: top * scale.y
		};
	}
	function getClientRectFromClippingAncestor(element, clippingAncestor, strategy) {
		let rect;
		if (clippingAncestor === "viewport" || clippingAncestor === "layoutViewport") rect = getViewportRect(element, strategy, clippingAncestor);
		else if (clippingAncestor === "document") rect = getDocumentRect(getDocumentElement(element));
		else if (isElement(clippingAncestor)) rect = getInnerBoundingClientRect(clippingAncestor, strategy);
		else {
			const visualOffsets = getVisualOffsets(element);
			rect = {
				x: clippingAncestor.x - visualOffsets.x,
				y: clippingAncestor.y - visualOffsets.y,
				width: clippingAncestor.width,
				height: clippingAncestor.height
			};
		}
		return rectToClientRect(rect);
	}
	function getClippingElementAncestors(element, cache) {
		const cachedResult = cache.get(element);
		if (cachedResult) return cachedResult;
		let result = getOverflowAncestors(element, [], false).filter((el) => isElement(el) && getNodeName(el) !== "body");
		let lastKeptComputedStyle = null;
		const elementIsFixed = getComputedStyle$1(element).position === "fixed";
		let currentNode = elementIsFixed ? getParentNode(element) : element;
		while (isElement(currentNode) && !isLastTraversableNode(currentNode)) {
			const computedStyle = getComputedStyle$1(currentNode);
			const currentNodeIsContaining = isContainingBlock(currentNode);
			const lastPosition = lastKeptComputedStyle ? lastKeptComputedStyle.position : elementIsFixed ? "fixed" : "";
			if (!currentNodeIsContaining && (lastPosition === "fixed" || lastPosition === "absolute" && computedStyle.position === "static")) result = result.filter((ancestor) => ancestor !== currentNode);
			else lastKeptComputedStyle = computedStyle;
			currentNode = getParentNode(currentNode);
		}
		cache.set(element, result);
		return result;
	}
	function getClippingRect(_ref) {
		let { element, boundary, rootBoundary, strategy } = _ref;
		const clippingAncestors = [...boundary === "clippingAncestors" ? isTopLayer(element) ? [] : getClippingElementAncestors(element, this._c) : [].concat(boundary), rootBoundary];
		const firstRect = getClientRectFromClippingAncestor(element, clippingAncestors[0], strategy);
		let top = firstRect.top;
		let right = firstRect.right;
		let bottom = firstRect.bottom;
		let left = firstRect.left;
		for (let i = 1; i < clippingAncestors.length; i++) {
			const rect = getClientRectFromClippingAncestor(element, clippingAncestors[i], strategy);
			top = max(rect.top, top);
			right = min(rect.right, right);
			bottom = min(rect.bottom, bottom);
			left = max(rect.left, left);
		}
		return {
			width: right - left,
			height: bottom - top,
			x: left,
			y: top
		};
	}
	function getDimensions(element) {
		const { width, height } = getCssDimensions(element);
		return {
			width,
			height
		};
	}
	function getRectRelativeToOffsetParent(element, offsetParent, strategy) {
		const isOffsetParentAnElement = isHTMLElement(offsetParent);
		const documentElement = getDocumentElement(offsetParent);
		const isFixed = strategy === "fixed";
		const rect = getBoundingClientRect(element, true, isFixed, offsetParent);
		let scroll = {
			scrollLeft: 0,
			scrollTop: 0
		};
		const offsets = createCoords(0);
		if (isOffsetParentAnElement || !isFixed) {
			if (getNodeName(offsetParent) !== "body" || isOverflowElement(documentElement)) scroll = getNodeScroll(offsetParent);
			if (isOffsetParentAnElement) {
				const offsetRect = getBoundingClientRect(offsetParent, true, isFixed, offsetParent);
				offsets.x = offsetRect.x + offsetParent.clientLeft;
				offsets.y = offsetRect.y + offsetParent.clientTop;
			}
		}
		if (!isOffsetParentAnElement && documentElement) offsets.x = getWindowScrollBarX(documentElement);
		const htmlOffset = documentElement && !isOffsetParentAnElement && !isFixed ? getHTMLOffset(documentElement, scroll) : createCoords(0);
		return {
			x: rect.left + scroll.scrollLeft - offsets.x - htmlOffset.x,
			y: rect.top + scroll.scrollTop - offsets.y - htmlOffset.y,
			width: rect.width,
			height: rect.height
		};
	}
	function isStaticPositioned(element) {
		return getComputedStyle$1(element).position === "static";
	}
	function getTrueOffsetParent(element, polyfill) {
		if (!isHTMLElement(element) || getComputedStyle$1(element).position === "fixed") return null;
		if (polyfill) return polyfill(element);
		let rawOffsetParent = element.offsetParent;
		if (getDocumentElement(element) === rawOffsetParent) rawOffsetParent = rawOffsetParent.ownerDocument.body;
		return rawOffsetParent;
	}
	function getOffsetParent(element, polyfill) {
		const win = getWindow(element);
		if (isTopLayer(element)) return win;
		if (!isHTMLElement(element)) {
			let svgOffsetParent = getParentNode(element);
			while (svgOffsetParent && !isLastTraversableNode(svgOffsetParent)) {
				if (isElement(svgOffsetParent) && !isStaticPositioned(svgOffsetParent)) return svgOffsetParent;
				svgOffsetParent = getParentNode(svgOffsetParent);
			}
			return win;
		}
		let offsetParent = getTrueOffsetParent(element, polyfill);
		while (offsetParent && isTableElement(offsetParent) && isStaticPositioned(offsetParent)) offsetParent = getTrueOffsetParent(offsetParent, polyfill);
		if (offsetParent && isLastTraversableNode(offsetParent) && isStaticPositioned(offsetParent) && !isContainingBlock(offsetParent)) return win;
		return offsetParent || getContainingBlock(element) || win;
	}
	const getElementRects = async function(data) {
		const getOffsetParentFn = this.getOffsetParent || getOffsetParent;
		const floatingDimensions = await (0, this.getDimensions)(data.floating);
		return {
			reference: getRectRelativeToOffsetParent(data.reference, await getOffsetParentFn(data.floating), data.strategy),
			floating: {
				x: 0,
				y: 0,
				width: floatingDimensions.width,
				height: floatingDimensions.height
			}
		};
	};
	function isRTL$5(element) {
		return getComputedStyle$1(element).direction === "rtl";
	}
	const platform = {
		convertOffsetParentRelativeRectToViewportRelativeRect,
		getDocumentElement,
		getClippingRect,
		getOffsetParent,
		getElementRects,
		getClientRects,
		getDimensions,
		getScale,
		isElement,
		isRTL: isRTL$5
	};
	function rectsAreEqual(a, b) {
		return a.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height;
	}
	function observeMove(element, onMove, ancestorResize) {
		let io = null;
		let timeoutId;
		const root = getDocumentElement(element);
		function cleanup() {
			var _io;
			clearTimeout(timeoutId);
			(_io = io) == null || _io.disconnect();
			io = null;
		}
		function refresh(skip, threshold) {
			if (skip === void 0) skip = false;
			if (threshold === void 0) threshold = 1;
			cleanup();
			const elementRectForRootMargin = element.getBoundingClientRect();
			const { left, top, width, height } = elementRectForRootMargin;
			if (!skip) onMove();
			if (!width || !height) return;
			const insetTop = floor(top);
			const insetRight = floor(root.clientWidth - (left + width));
			const insetBottom = floor(root.clientHeight - (top + height));
			const insetLeft = floor(left);
			const options = {
				rootMargin: -insetTop + "px " + -insetRight + "px " + -insetBottom + "px " + -insetLeft + "px",
				threshold: max(0, min(1, threshold)) || 1
			};
			let isFirstUpdate = true;
			function handleObserve(entries) {
				const ratio = entries[0].intersectionRatio;
				if (!rectsAreEqual(elementRectForRootMargin, element.getBoundingClientRect())) return refresh();
				if (ratio !== threshold) {
					if (!isFirstUpdate) return refresh();
					if (!ratio) timeoutId = setTimeout(() => {
						refresh(false, 1e-7);
					}, 1e3);
					else refresh(false, ratio);
				}
				isFirstUpdate = false;
			}
			try {
				io = new IntersectionObserver(handleObserve, {
					...options,
					root: root.ownerDocument
				});
			} catch (_e) {
				io = new IntersectionObserver(handleObserve, options);
			}
			io.observe(element);
		}
		const win = getWindow(element);
		const handleResize = () => refresh(ancestorResize);
		win.addEventListener("resize", handleResize);
		refresh(true);
		return () => {
			win.removeEventListener("resize", handleResize);
			cleanup();
		};
	}
	/**
	* Automatically updates the position of the floating element when necessary.
	* Should only be called when the floating element is mounted on the DOM or
	* visible on the screen.
	* @returns cleanup function that should be invoked when the floating element is
	* removed from the DOM or hidden from the screen.
	* @see https://floating-ui.com/docs/autoUpdate
	*/
	function autoUpdate(reference, floating, update, options) {
		if (options === void 0) options = {};
		const { ancestorScroll = true, ancestorResize = true, elementResize = typeof ResizeObserver === "function", layoutShift = typeof IntersectionObserver === "function", animationFrame = false } = options;
		const referenceEl = unwrapElement(reference);
		const ancestors = ancestorScroll || ancestorResize ? [...referenceEl ? getOverflowAncestors(referenceEl) : [], ...floating ? getOverflowAncestors(floating) : []] : [];
		ancestors.forEach((ancestor) => {
			ancestorScroll && ancestor.addEventListener("scroll", update);
			ancestorResize && ancestor.addEventListener("resize", update);
		});
		const cleanupIo = referenceEl && layoutShift ? observeMove(referenceEl, update, ancestorResize) : null;
		let reobserveFrame = -1;
		let resizeObserver = null;
		if (elementResize) {
			resizeObserver = new ResizeObserver((_ref) => {
				let [firstEntry] = _ref;
				if (firstEntry && firstEntry.target === referenceEl && resizeObserver && floating) {
					resizeObserver.unobserve(floating);
					cancelAnimationFrame(reobserveFrame);
					reobserveFrame = requestAnimationFrame(() => {
						var _resizeObserver;
						(_resizeObserver = resizeObserver) == null || _resizeObserver.observe(floating);
					});
				}
				update();
			});
			if (referenceEl && !animationFrame) resizeObserver.observe(referenceEl);
			if (floating) resizeObserver.observe(floating);
		}
		let frameId;
		let prevRefRect = animationFrame ? getBoundingClientRect(reference) : null;
		if (animationFrame) frameLoop();
		function frameLoop() {
			const nextRefRect = getBoundingClientRect(reference);
			if (prevRefRect && !rectsAreEqual(prevRefRect, nextRefRect)) update();
			prevRefRect = nextRefRect;
			frameId = requestAnimationFrame(frameLoop);
		}
		update();
		return () => {
			var _resizeObserver2;
			ancestors.forEach((ancestor) => {
				ancestorScroll && ancestor.removeEventListener("scroll", update);
				ancestorResize && ancestor.removeEventListener("resize", update);
			});
			cleanupIo?.();
			(_resizeObserver2 = resizeObserver) == null || _resizeObserver2.disconnect();
			resizeObserver = null;
			if (animationFrame) cancelAnimationFrame(frameId);
		};
	}
	/**
	* Modifies the placement by translating the floating element along the
	* specified axes.
	* A number (shorthand for `mainAxis` or distance), or an axes configuration
	* object may be passed.
	* @see https://floating-ui.com/docs/offset
	*/
	const offset$2 = offset$1;
	/**
	* Optimizes the visibility of the floating element by shifting it in order to
	* keep it in view when it will overflow the clipping boundary.
	* @see https://floating-ui.com/docs/shift
	*/
	const shift$2 = shift$1;
	/**
	* Optimizes the visibility of the floating element by flipping the `placement`
	* in order to keep it in view when the preferred placement(s) will overflow the
	* clipping boundary. Alternative to `autoPlacement`.
	* @see https://floating-ui.com/docs/flip
	*/
	const flip$2 = flip$1;
	/**
	* Provides data that allows you to change the size of the floating element —
	* for instance, prevent it from overflowing the clipping boundary or match the
	* width of the reference element.
	* @see https://floating-ui.com/docs/size
	*/
	const size$2 = size$1;
	/**
	* Built-in `limiter` that will stop `shift()` at a certain point.
	*/
	const limitShift$2 = limitShift$1;
	/**
	* Computes the `x` and `y` coordinates that will place the floating element
	* next to a given reference element.
	*/
	const computePosition = (reference, floating, options) => {
		const cache = /* @__PURE__ */ new Map();
		const mergedOptions = options != null ? options : {};
		const platformWithCache = {
			...platform,
			...mergedOptions.platform,
			_c: cache
		};
		return computePosition$1(reference, floating, {
			...mergedOptions,
			platform: platformWithCache
		});
	};

// node_modules/.store/@floating-ui/react-dom@2.1.9-AxWcAwqlMfOrAFOinFKSVg/node_modules/@floating-ui/react-dom/dist/floating-ui.react-dom.mjs
	var index = typeof document !== "undefined" ? react.useLayoutEffect : function noop() {};
	function deepEqual(a, b) {
		if (a === b) return true;
		if (typeof a !== typeof b) return false;
		if (typeof a === "function" && a.toString() === b.toString()) return true;
		let length;
		let i;
		let keys;
		if (a && b && typeof a === "object") {
			if (Array.isArray(a)) {
				length = a.length;
				if (length !== b.length) return false;
				for (i = length; i-- !== 0;) if (!deepEqual(a[i], b[i])) return false;
				return true;
			}
			keys = Object.keys(a);
			length = keys.length;
			if (length !== Object.keys(b).length) return false;
			for (i = length; i-- !== 0;) if (!{}.hasOwnProperty.call(b, keys[i])) return false;
			for (i = length; i-- !== 0;) {
				const key = keys[i];
				if (key === "_owner" && a.$$typeof) continue;
				if (!deepEqual(a[key], b[key])) return false;
			}
			return true;
		}
		return a !== a && b !== b;
	}
	function getDPR(element) {
		if (typeof window === "undefined") return 1;
		return (element.ownerDocument.defaultView || window).devicePixelRatio || 1;
	}
	function roundByDPR(element, value) {
		const dpr = getDPR(element);
		return Math.round(value * dpr) / dpr;
	}
	function useLatestRef(value) {
		const ref = react.useRef(value);
		index(() => {
			ref.current = value;
		});
		return ref;
	}
	/**
	* Provides data to position a floating element.
	* @see https://floating-ui.com/docs/useFloating
	*/
	function useFloating(options) {
		if (options === void 0) options = {};
		const { placement = "bottom", strategy = "absolute", middleware = [], platform, elements: { reference: externalReference, floating: externalFloating } = {}, transform = true, whileElementsMounted, open } = options;
		const [data, setData] = react.useState({
			x: 0,
			y: 0,
			strategy,
			placement,
			middlewareData: {},
			isPositioned: false
		});
		const [latestMiddleware, setLatestMiddleware] = react.useState(middleware);
		if (!deepEqual(latestMiddleware, middleware)) setLatestMiddleware(middleware);
		const [_reference, _setReference] = react.useState(null);
		const [_floating, _setFloating] = react.useState(null);
		const setReference = react.useCallback((node) => {
			if (node !== referenceRef.current) {
				referenceRef.current = node;
				_setReference(node);
			}
		}, []);
		const setFloating = react.useCallback((node) => {
			if (node !== floatingRef.current) {
				floatingRef.current = node;
				_setFloating(node);
			}
		}, []);
		const referenceEl = externalReference || _reference;
		const floatingEl = externalFloating || _floating;
		const referenceRef = react.useRef(null);
		const floatingRef = react.useRef(null);
		const dataRef = react.useRef(data);
		const hasWhileElementsMounted = whileElementsMounted != null;
		const whileElementsMountedRef = useLatestRef(whileElementsMounted);
		const platformRef = useLatestRef(platform);
		const openRef = useLatestRef(open);
		const update = react.useCallback(() => {
			if (!referenceRef.current || !floatingRef.current) return;
			const config = {
				placement,
				strategy,
				middleware: latestMiddleware
			};
			if (platformRef.current) config.platform = platformRef.current;
			computePosition(referenceRef.current, floatingRef.current, config).then((data) => {
				const fullData = {
					...data,
					isPositioned: openRef.current !== false
				};
				if (isMountedRef.current && !deepEqual(dataRef.current, fullData)) {
					dataRef.current = fullData;
					react_dom.flushSync(() => {
						setData(fullData);
					});
				}
			});
		}, [
			latestMiddleware,
			placement,
			strategy,
			platformRef,
			openRef
		]);
		index(() => {
			if (open === false && dataRef.current.isPositioned) {
				dataRef.current.isPositioned = false;
				setData((data) => ({
					...data,
					isPositioned: false
				}));
			}
		}, [open]);
		const isMountedRef = react.useRef(false);
		index(() => {
			isMountedRef.current = true;
			return () => {
				isMountedRef.current = false;
			};
		}, []);
		index(() => {
			if (referenceEl) referenceRef.current = referenceEl;
			if (floatingEl) floatingRef.current = floatingEl;
			if (referenceEl && floatingEl) {
				if (whileElementsMountedRef.current) return whileElementsMountedRef.current(referenceEl, floatingEl, update);
				update();
			}
		}, [
			referenceEl,
			floatingEl,
			update,
			whileElementsMountedRef,
			hasWhileElementsMounted
		]);
		const refs = react.useMemo(() => ({
			reference: referenceRef,
			floating: floatingRef,
			setReference,
			setFloating
		}), [setReference, setFloating]);
		const elements = react.useMemo(() => ({
			reference: referenceEl,
			floating: floatingEl
		}), [referenceEl, floatingEl]);
		const floatingStyles = react.useMemo(() => {
			const initialStyles = {
				position: strategy,
				left: 0,
				top: 0
			};
			if (!elements.floating) return initialStyles;
			const x = roundByDPR(elements.floating, data.x);
			const y = roundByDPR(elements.floating, data.y);
			if (transform) return {
				...initialStyles,
				transform: "translate(" + x + "px, " + y + "px)",
				...getDPR(elements.floating) >= 1.5 && { willChange: "transform" }
			};
			return {
				position: strategy,
				left: x,
				top: y
			};
		}, [
			strategy,
			transform,
			elements.floating,
			data.x,
			data.y
		]);
		return react.useMemo(() => ({
			...data,
			update,
			refs,
			elements,
			floatingStyles
		}), [
			data,
			update,
			refs,
			elements,
			floatingStyles
		]);
	}
	/**
	* Modifies the placement by translating the floating element along the
	* specified axes.
	* A number (shorthand for `mainAxis` or distance), or an axes configuration
	* object may be passed.
	* @see https://floating-ui.com/docs/offset
	*/
	const offset = (options, deps) => {
		const result = offset$2(options);
		return {
			name: result.name,
			fn: result.fn,
			options: [options, deps]
		};
	};
	/**
	* Optimizes the visibility of the floating element by shifting it in order to
	* keep it in view when it will overflow the clipping boundary.
	* @see https://floating-ui.com/docs/shift
	*/
	const shift = (options, deps) => {
		const result = shift$2(options);
		return {
			name: result.name,
			fn: result.fn,
			options: [options, deps]
		};
	};
	/**
	* Built-in `limiter` that will stop `shift()` at a certain point.
	*/
	const limitShift = (options, deps) => {
		return {
			fn: limitShift$2(options).fn,
			options: [options, deps]
		};
	};
	/**
	* Optimizes the visibility of the floating element by flipping the `placement`
	* in order to keep it in view when the preferred placement(s) will overflow the
	* clipping boundary. Alternative to `autoPlacement`.
	* @see https://floating-ui.com/docs/flip
	*/
	const flip = (options, deps) => {
		const result = flip$2(options);
		return {
			name: result.name,
			fn: result.fn,
			options: [options, deps]
		};
	};
	/**
	* Provides data that allows you to change the size of the floating element —
	* for instance, prevent it from overflowing the clipping boundary or match the
	* width of the reference element.
	* @see https://floating-ui.com/docs/size
	*/
	const size = (options, deps) => {
		const result = size$2(options);
		return {
			name: result.name,
			fn: result.fn,
			options: [options, deps]
		};
	};

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/internals/composite/composite.mjs
	const ARROW_UP = "ArrowUp";
	const ARROW_DOWN = "ArrowDown";
	const ARROW_LEFT = "ArrowLeft";
	const ARROW_RIGHT = "ArrowRight";
	const HOME = "Home";
	const END = "End";
	const COMPOSITE_KEYS = /* @__PURE__ */ new Set([
		ARROW_UP,
		ARROW_DOWN,
		ARROW_LEFT,
		ARROW_RIGHT,
		HOME,
		"End"
	]);

// node_modules/.store/@base-ui/utils@0.5.0--7My7Lubseca8je9LSEweA/node_modules/@base-ui/utils/inertValue.mjs
	function inertValue(value) {
		if (isReactVersionAtLeast(19)) return value;
		return value ? "true" : void 0;
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/utils/InternalBackdrop.mjs
/**
	* @internal
	*/
	const InternalBackdrop = /*#__PURE__*/ react.forwardRef(function InternalBackdrop(props, ref) {
		const { cutout, ...otherProps } = props;
		let clipPath;
		if (cutout) {
			const rect = cutout.getBoundingClientRect();
			clipPath = `polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${rect.left}px ${rect.top}px,${rect.left}px ${rect.bottom}px,${rect.right}px ${rect.bottom}px,${rect.right}px ${rect.top}px,${rect.left}px ${rect.top}px)`;
		}
		return /*#__PURE__*/ (0, react_jsx_runtime.jsx)("div", {
			ref,
			role: "presentation",
			"data-base-ui-inert": "",
			...otherProps,
			style: {
				position: "fixed",
				inset: 0,
				userSelect: "none",
				WebkitUserSelect: "none",
				clipPath
			}
		});
	});
	InternalBackdrop.displayName = "InternalBackdrop";

// node_modules/.store/@base-ui/utils@0.5.0--7My7Lubseca8je9LSEweA/node_modules/@base-ui/utils/useEnhancedClickHandler.mjs
/**
	* Provides a cross-browser way to determine the type of the pointer used to click.
	* Safari and Firefox do not provide the PointerEvent to the click handler (they use MouseEvent) yet.
	* Additionally, this implementation detects if the click was triggered by the keyboard.
	*
	* @param handler The function to be called when the button is clicked. The first parameter is the original event and the second parameter is the pointer type.
	*/
	function useEnhancedClickHandler(handler) {
		const lastClickInteractionTypeRef = react.useRef("");
		const handlePointerDown = react.useCallback((event) => {
			if (event.defaultPrevented) return;
			lastClickInteractionTypeRef.current = event.pointerType;
			handler(event, event.pointerType);
		}, [handler]);
		return {
			onClick: react.useCallback((event) => {
				if (event.detail === 0) {
					handler(event, "keyboard");
					return;
				}
				if ("pointerType" in event) handler(event, event.pointerType);
				else handler(event, lastClickInteractionTypeRef.current);
				lastClickInteractionTypeRef.current = "";
			}, [handler]),
			onPointerDown: handlePointerDown
		};
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/internals/useValueChanged.mjs
	function useValueChanged(value, onChange) {
		const valueRef = react.useRef(value);
		const onChangeCallback = useStableCallback(onChange);
		useIsoLayoutEffect(() => {
			if (valueRef.current !== value) onChangeCallback(valueRef.current);
			valueRef.current = value;
		}, [value, onChangeCallback]);
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/utils/useOpenInteractionType.mjs
	function useOpenMethodTriggerProps(open, setOpenMethod) {
		const handleTriggerClick = useStableCallback((_, interactionType) => {
			if (!(typeof open === "function" ? open() : open)) setOpenMethod(interactionType || (ios ? "touch" : ""));
		});
		const { onClick, onPointerDown } = useEnhancedClickHandler(handleTriggerClick);
		return react.useMemo(() => ({
			onClick,
			onPointerDown
		}), [onClick, onPointerDown]);
	}
	/**
	* Determines the interaction type (keyboard, mouse, touch, etc.) that opened the component.
	*
	* @param open The open state of the component.
	*/
	function useOpenInteractionType(open) {
		const [openMethod, setOpenMethod] = react.useState(null);
		const triggerProps = useOpenMethodTriggerProps(open, setOpenMethod);
		useValueChanged(open, (previousOpen) => {
			if (previousOpen && !open) setOpenMethod(null);
		});
		return react.useMemo(() => ({
			openMethod,
			triggerProps
		}), [openMethod, triggerProps]);
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/utils/getHighlightReason.mjs
/**
	* The `onItemHighlighted` reason for a list navigation event, matching the event type that the
	* reason promises in its details.
	*/
	function getHighlightReason(event) {
		if (event == null) return none;
		if (event.type.startsWith("key")) return keyboard;
		if (event.type.startsWith("mouse") || event.type.startsWith("pointer")) return pointer;
		return none;
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/internals/direction-context/DirectionContext.mjs
	const DirectionContext = /*#__PURE__*/ react.createContext(void 0);
	DirectionContext.displayName = "DirectionContext";
	function useDirection() {
		return react.useContext(DirectionContext)?.direction ?? "ltr";
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/utils/getPseudoElementBounds.mjs
	const BOUNDARY_OFFSET = 5;
	/**
	* Determines if a mouse event occurred within the bounds of an element
	* (including its pseudo-elements), with a small tolerance for pointer drift.
	*/
	function isMouseWithinBounds(event, element) {
		const bounds = getPseudoElementBounds(element);
		return event.clientX >= bounds.left - BOUNDARY_OFFSET && event.clientX <= bounds.right + BOUNDARY_OFFSET && event.clientY >= bounds.top - BOUNDARY_OFFSET && event.clientY <= bounds.bottom + BOUNDARY_OFFSET;
	}
	function getPseudoElementBounds(element) {
		const elementRect = element.getBoundingClientRect();
		const win = getWindow(element);
		if (jsdom) return elementRect;
		const beforeStyles = win.getComputedStyle(element, "::before");
		const afterStyles = win.getComputedStyle(element, "::after");
		if (!(beforeStyles.content !== "none" || afterStyles.content !== "none")) return elementRect;
		const beforeWidth = parseFloat(beforeStyles.width) || 0;
		const beforeHeight = parseFloat(beforeStyles.height) || 0;
		const afterWidth = parseFloat(afterStyles.width) || 0;
		const afterHeight = parseFloat(afterStyles.height) || 0;
		const totalWidth = Math.max(elementRect.width, beforeWidth, afterWidth);
		const totalHeight = Math.max(elementRect.height, beforeHeight, afterHeight);
		const widthDiff = totalWidth - elementRect.width;
		const heightDiff = totalHeight - elementRect.height;
		return {
			left: elementRect.left - widthDiff / 2,
			right: elementRect.right + widthDiff / 2,
			top: elementRect.top - heightDiff / 2,
			bottom: elementRect.bottom + heightDiff / 2
		};
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/floating-ui-react/hooks/useFloating.mjs
/**
	* Provides data to position a floating element and context to add interactions.
	* The caller supplies the root store, which owns the reference and floating elements.
	* @see https://floating-ui.com/docs/useFloating
	*/
	function useBaseUIFloating(options) {
		const { nodeId, externalTree, rootContext: store } = options;
		const referenceElement = store.useState("referenceElement");
		const floatingElement = store.useState("floatingElement");
		const domReferenceElement = store.useState("domReferenceElement");
		const open = store.useState("open");
		const floatingId = store.useState("floatingId");
		const [positionReference, setPositionReferenceRaw] = react.useState(null);
		const domReferenceRef = react.useRef(null);
		const tree = useFloatingTree(externalTree);
		const storeElements = react.useMemo(() => ({
			reference: referenceElement,
			floating: floatingElement,
			domReference: domReferenceElement
		}), [
			referenceElement,
			floatingElement,
			domReferenceElement
		]);
		const position = useFloating({
			...options,
			elements: {
				...storeElements,
				...positionReference && { reference: positionReference }
			}
		});
		const setPositionReference = react.useCallback((node) => {
			const computedPositionReference = isElement(node) ? {
				getBoundingClientRect: () => node.getBoundingClientRect(),
				getClientRects: () => node.getClientRects(),
				contextElement: node
			} : node;
			setPositionReferenceRaw(computedPositionReference);
			position.refs.setReference(computedPositionReference);
		}, [position.refs]);
		const refs = react.useMemo(() => ({
			...position.refs,
			setPositionReference,
			domReference: domReferenceRef
		}), [position.refs, setPositionReference]);
		const elements = react.useMemo(() => ({
			...position.elements,
			domReference: domReferenceElement
		}), [position.elements, domReferenceElement]);
		const context = react.useMemo(() => ({
			...position,
			dataRef: store.context.dataRef,
			open,
			onOpenChange: store.setOpen,
			events: store.context.events,
			floatingId,
			refs,
			elements,
			nodeId,
			rootStore: store
		}), [
			position,
			refs,
			elements,
			nodeId,
			store,
			open,
			floatingId
		]);
		useIsoLayoutEffect(() => {
			if (domReferenceElement) domReferenceRef.current = domReferenceElement;
		}, [domReferenceElement]);
		useIsoLayoutEffect(() => {
			store.context.dataRef.current.floatingContext = context;
			const node = tree?.nodesRef.current.find((n) => n.id === nodeId);
			if (node) node.context = context;
		});
		return react.useMemo(() => ({
			...position,
			context,
			refs,
			elements,
			rootStore: store
		}), [
			position,
			refs,
			elements,
			context,
			store
		]);
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/floating-ui-react/middleware/arrow.mjs
/**
	* Fork of the original `arrow` middleware from Floating UI that always uses the floating element
	* as the arrow's offset parent.
	*/
	const baseArrow = (options) => ({
		name: "arrow",
		options,
		async fn(state) {
			const { x, y, placement, rects, platform, elements, middlewareData } = state;
			const { element, padding = 0 } = evaluate(options, state) || {};
			if (element == null) return {};
			const paddingObject = getPaddingObject(padding);
			const coords = {
				x,
				y
			};
			const axis = getAlignmentAxis(placement);
			const length = getAxisLength(axis);
			const arrowDimensions = await platform.getDimensions(element);
			const isYAxis = axis === "y";
			const minProp = isYAxis ? "top" : "left";
			const maxProp = isYAxis ? "bottom" : "right";
			const clientProp = isYAxis ? "clientHeight" : "clientWidth";
			const endDiff = rects.reference[length] + rects.reference[axis] - coords[axis] - rects.floating[length];
			const startDiff = coords[axis] - rects.reference[axis];
			const clientSize = elements.floating[clientProp] || rects.floating[length];
			const centerToReference = endDiff / 2 - startDiff / 2;
			const largestPossiblePadding = clientSize / 2 - arrowDimensions[length] / 2 - 1;
			const minPadding = Math.min(paddingObject[minProp], largestPossiblePadding);
			const maxPadding = Math.min(paddingObject[maxProp], largestPossiblePadding);
			const min = minPadding;
			const max = clientSize - arrowDimensions[length] - maxPadding;
			const center = clientSize / 2 - arrowDimensions[length] / 2 + centerToReference;
			const offset = clamp(min, center, max);
			const shouldAddOffset = !middlewareData.arrow && getAlignment(placement) != null && center !== offset && rects.reference[length] / 2 - (center < min ? minPadding : maxPadding) - arrowDimensions[length] / 2 < 0;
			const alignmentOffset = shouldAddOffset ? center < min ? center - min : center - max : 0;
			return {
				[axis]: coords[axis] + alignmentOffset,
				data: {
					[axis]: offset,
					centerOffset: center - offset - alignmentOffset,
					...shouldAddOffset && { alignmentOffset }
				},
				reset: shouldAddOffset
			};
		}
	});
	/**
	* Provides data to position an inner element of the floating element so that it
	* appears centered to the reference element.
	* This wraps the core `arrow` middleware to allow React refs as the element.
	* @see https://floating-ui.com/docs/arrow
	*/
	const arrow = (options, deps) => {
		const { name, fn } = baseArrow(options);
		return {
			name,
			fn,
			options: [options, deps]
		};
	};

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/utils/hideMiddleware.mjs
	const hide = {
		name: "hide",
		async fn(state) {
			const { width, height, x, y } = state.rects.reference;
			const anchorHidden = width === 0 && height === 0 && x === 0 && y === 0;
			const overflow = await state.platform.detectOverflow(state, { elementContext: "reference" });
			return { data: { referenceHidden: overflow.top - height >= 0 || overflow.right - width >= 0 || overflow.bottom - height >= 0 || overflow.left - width >= 0 || anchorHidden } };
		}
	};

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/utils/adaptiveOriginConstants.mjs
	const DEFAULT_SIDES = {
		sideX: "left",
		sideY: "top"
	};

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/utils/CommonPositionerCssVars.mjs
/**
	* The available width between the trigger and the edge of the viewport.
	* @type {number}
	*/
	const availableWidth = "--available-width";
	/**
	* The available height between the trigger and the edge of the viewport.
	* @type {number}
	*/
	const availableHeight = "--available-height";
	/**
	* The anchor's width.
	* @type {number}
	*/
	const anchorWidth = "--anchor-width";
	/**
	* The anchor's height.
	* @type {number}
	*/
	const anchorHeight = "--anchor-height";
	/**
	* The coordinates that this element is anchored to. Used for animations and transitions.
	* @type {string}
	*/
	const transformOrigin = "--transform-origin";

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/internals/useAnchorPositioning.mjs
	const AVAILABLE_WIDTH_VAR = availableWidth;
	const AVAILABLE_HEIGHT_VAR = availableHeight;
	function getLogicalSide(sideParam, renderedSide, isRtl) {
		const isLogicalSideParam = sideParam === "inline-start" || sideParam === "inline-end";
		return {
			top: "top",
			right: isLogicalSideParam ? isRtl ? "inline-start" : "inline-end" : "right",
			bottom: "bottom",
			left: isLogicalSideParam ? isRtl ? "inline-end" : "inline-start" : "left"
		}[renderedSide];
	}
	function getOffsetData(state, sideParam, isRtl) {
		const { rects, placement } = state;
		return {
			side: getLogicalSide(sideParam, getSide(placement), isRtl),
			align: getAlignment(placement) || "center",
			anchor: {
				width: rects.reference.width,
				height: rects.reference.height
			},
			positioner: {
				width: rects.floating.width,
				height: rects.floating.height
			}
		};
	}
	/**
	* Provides standardized anchor positioning behavior for floating elements. Wraps Floating UI's
	* `useFloating` hook.
	*/
	function useAnchorPositioning(params) {
		return useAnchorPositioningWithHook(params, useBaseUIFloating);
	}
	function useAnchorPositioningWithHook(params, useFloatingHook) {
		const { anchor, positionMethod = "absolute", side: sideParam = "bottom", sideOffset = 0, align = "center", alignOffset = 0, collisionBoundary, collisionPadding: collisionPaddingParam = 5, sticky = false, arrowPadding = 5, disableAnchorTracking = false, inline: inlineMiddleware, keepMounted = false, floatingRootContext, mounted, collisionAvoidance, shift: shift$3, nodeId, adaptiveOrigin, lazyFlip = false, externalTree } = params;
		const collisionAvoidanceSide = collisionAvoidance.side || "flip";
		const collisionAvoidanceAlign = collisionAvoidance.align || "flip";
		const collisionAvoidanceFallbackAxisSide = collisionAvoidance.fallbackAxisSide || "end";
		const shiftCrossAxis = shift$3?.crossAxis ?? false;
		const shiftRootBoundary = shift$3?.rootBoundary;
		const anchorFn = typeof anchor === "function" ? anchor : void 0;
		const anchorFnCallback = useStableCallback(anchorFn);
		const anchorDep = anchorFn ? anchorFnCallback : anchor;
		const anchorValueRef = useValueAsRef(anchor);
		const mountedRef = useValueAsRef(mounted);
		const isRtl = useDirection() === "rtl";
		const [mountPlacement, setMountPlacement] = react.useState(null);
		if (!mounted && mountPlacement !== null) setMountPlacement(null);
		const lockAlign = lazyFlip === "placement";
		const mountSide = mountPlacement ? getSide(mountPlacement) : null;
		const mountAlign = mountPlacement && lockAlign ? getAlignment(mountPlacement) || "center" : null;
		const side = mountSide || {
			top: "top",
			right: "right",
			bottom: "bottom",
			left: "left",
			"inline-end": isRtl ? "left" : "right",
			"inline-start": isRtl ? "right" : "left"
		}[sideParam];
		const placementAlign = mountAlign || align;
		const placement = placementAlign === "center" ? side : `${side}-${placementAlign}`;
		let collisionPadding = collisionPaddingParam;
		if (typeof collisionPadding === "number") collisionPadding = {
			top: collisionPadding,
			right: collisionPadding,
			bottom: collisionPadding,
			left: collisionPadding
		};
		else if (collisionPadding) collisionPadding = {
			top: collisionPadding.top || 0,
			right: collisionPadding.right || 0,
			bottom: collisionPadding.bottom || 0,
			left: collisionPadding.left || 0
		};
		const bias = 1;
		const biasTop = sideParam === "bottom" ? bias : 0;
		const biasBottom = sideParam === "top" ? bias : 0;
		const biasLeft = sideParam === "right" ? bias : 0;
		const biasRight = sideParam === "left" ? bias : 0;
		const commonCollisionProps = {
			boundary: collisionBoundary === "clipping-ancestors" ? "clippingAncestors" : collisionBoundary,
			padding: collisionPadding
		};
		const arrowRef = react.useRef(null);
		const sideOffsetRef = useValueAsRef(sideOffset);
		const alignOffsetRef = useValueAsRef(alignOffset);
		const sideOffsetDep = typeof sideOffset !== "function" ? sideOffset : 0;
		const alignOffsetDep = typeof alignOffset !== "function" ? alignOffset : 0;
		const middleware = [];
		if (inlineMiddleware) middleware.push(inlineMiddleware);
		middleware.push(offset((state) => {
			const data = getOffsetData(state, sideParam, isRtl);
			const sideAxis = typeof sideOffsetRef.current === "function" ? sideOffsetRef.current(data) : sideOffsetRef.current;
			const alignAxis = typeof alignOffsetRef.current === "function" ? alignOffsetRef.current(data) : alignOffsetRef.current;
			return {
				mainAxis: sideAxis,
				crossAxis: alignAxis,
				alignmentAxis: alignAxis
			};
		}, [
			sideOffsetDep,
			alignOffsetDep,
			isRtl,
			sideParam
		]));
		const shiftDisabled = collisionAvoidanceAlign === "none" && collisionAvoidanceSide !== "shift";
		const crossAxisShiftEnabled = !shiftDisabled && (sticky || shiftCrossAxis || collisionAvoidanceSide === "shift");
		const flipMiddleware = collisionAvoidanceSide === "none" ? null : flip({
			...commonCollisionProps,
			padding: {
				top: collisionPadding.top + bias + biasTop,
				right: collisionPadding.right + bias + biasRight,
				bottom: collisionPadding.bottom + bias + biasBottom,
				left: collisionPadding.left + bias + biasLeft
			},
			mainAxis: !shiftCrossAxis && collisionAvoidanceSide === "flip",
			crossAxis: collisionAvoidanceAlign === "flip" ? "alignment" : false,
			fallbackAxisSideDirection: collisionAvoidanceFallbackAxisSide
		});
		const shiftMiddleware = shiftDisabled ? null : shift({
			...commonCollisionProps,
			rootBoundary: shiftRootBoundary,
			mainAxis: collisionAvoidanceAlign !== "none",
			crossAxis: crossAxisShiftEnabled,
			limiter: sticky || shiftCrossAxis ? void 0 : limitShift((limitData) => {
				if (!arrowRef.current) return {};
				const { width, height } = arrowRef.current.getBoundingClientRect();
				const sideAxis = getSideAxis(getSide(limitData.placement));
				const arrowSize = sideAxis === "y" ? width : height;
				const offsetAmount = sideAxis === "y" ? collisionPadding.left + collisionPadding.right : collisionPadding.top + collisionPadding.bottom;
				return { offset: arrowSize / 2 + offsetAmount / 2 };
			})
		}, [
			commonCollisionProps,
			sticky,
			shiftCrossAxis,
			shiftRootBoundary,
			collisionPadding,
			collisionAvoidanceAlign
		]);
		if (collisionAvoidanceSide === "shift" || collisionAvoidanceAlign === "shift" || placementAlign === "center") middleware.push(shiftMiddleware, flipMiddleware);
		else middleware.push(flipMiddleware, shiftMiddleware);
		middleware.push(size({
			...commonCollisionProps,
			apply({ elements: { floating }, availableWidth, availableHeight, rects }) {
				if (!mountedRef.current) return;
				const floatingStyle = floating.style;
				floatingStyle.setProperty(AVAILABLE_WIDTH_VAR, `${availableWidth}px`);
				floatingStyle.setProperty(AVAILABLE_HEIGHT_VAR, `${availableHeight}px`);
				const dpr = getWindow(floating).devicePixelRatio || 1;
				const { x, y, width, height } = rects.reference;
				const anchorWidth$1 = (Math.round((x + width) * dpr) - Math.round(x * dpr)) / dpr;
				const anchorHeight$1 = (Math.round((y + height) * dpr) - Math.round(y * dpr)) / dpr;
				floatingStyle.setProperty(anchorWidth, `${anchorWidth$1}px`);
				floatingStyle.setProperty(anchorHeight, `${anchorHeight$1}px`);
			}
		}), arrow((state) => ({
			element: arrowRef.current || ownerDocument(state.elements.floating).createElement("div"),
			padding: arrowRef.current ? arrowPadding : 0
		}), [arrowPadding]), {
			name: "transformOrigin",
			fn(state) {
				const { elements: { floating }, middlewareData, placement: renderedPlacement, platform, rects, y } = state;
				const renderedSide = getSide(renderedPlacement);
				const renderedAlign = getAlignment(renderedPlacement);
				const isVertical = getSideAxis(renderedSide) === "y";
				const arrowEl = arrowRef.current;
				const sideOffsetValue = typeof sideOffset === "function" ? sideOffset(getOffsetData(state, sideParam, isRtl)) : sideOffset;
				let crossOrigin;
				if (!arrowEl && renderedAlign && Math.abs(isVertical ? middlewareData.shift?.x || 0 : middlewareData.shift?.y || 0) <= 1) crossOrigin = renderedAlign === "start" === (isVertical && platform.isRTL?.(floating) === true) ? "100%" : "0%";
				else crossOrigin = `${(isVertical ? middlewareData.arrow?.x || 0 : middlewareData.arrow?.y || 0) + (isVertical ? arrowEl?.clientWidth || 0 : arrowEl?.clientHeight || 0) / 2}px`;
				let sideOrigin = renderedSide === "top" || renderedSide === "left" ? `calc(100% + ${sideOffsetValue}px)` : `${-sideOffsetValue}px`;
				if (crossAxisShiftEnabled && isVertical && Math.abs(middlewareData.shift?.y || 0) > sideOffsetValue) sideOrigin = `${rects.reference.y + rects.reference.height / 2 - y}px`;
				floating.style.setProperty(transformOrigin, isVertical ? `${crossOrigin} ${sideOrigin}` : `${sideOrigin} ${crossOrigin}`);
				return {};
			}
		}, hide, adaptiveOrigin);
		useIsoLayoutEffect(() => {
			if (!mounted && floatingRootContext) floatingRootContext.update({
				referenceElement: null,
				floatingElement: null,
				domReferenceElement: null,
				positionReference: null
			});
		}, [mounted, floatingRootContext]);
		const autoUpdateOptions = react.useMemo(() => ({
			ancestorScroll: !disableAnchorTracking,
			elementResize: !disableAnchorTracking && typeof ResizeObserver !== "undefined",
			layoutShift: !disableAnchorTracking && typeof IntersectionObserver !== "undefined"
		}), [disableAnchorTracking]);
		const { refs, elements, x, y, middlewareData, update, placement: renderedPlacement, context, isPositioned, floatingStyles: originalFloatingStyles } = useFloatingHook({
			rootContext: floatingRootContext,
			open: keepMounted ? mounted : void 0,
			placement,
			middleware,
			strategy: positionMethod,
			whileElementsMounted: keepMounted ? void 0 : (...args) => autoUpdate(...args, autoUpdateOptions),
			nodeId,
			externalTree
		});
		const { sideX, sideY } = middlewareData.adaptiveOrigin || DEFAULT_SIDES;
		const resolvedPosition = isPositioned ? positionMethod : "fixed";
		const floatingStyles = react.useMemo(() => {
			let base;
			if (!isPositioned) base = {
				position: resolvedPosition,
				top: 0,
				left: 0
			};
			else if (adaptiveOrigin) base = {
				position: resolvedPosition,
				[sideX]: x,
				[sideY]: y
			};
			else base = {
				...originalFloatingStyles,
				position: resolvedPosition
			};
			base[AVAILABLE_WIDTH_VAR] = "100vw";
			base[AVAILABLE_HEIGHT_VAR] = "100vh";
			if (!isPositioned) base.opacity = 0;
			return base;
		}, [
			adaptiveOrigin,
			resolvedPosition,
			sideX,
			x,
			sideY,
			y,
			originalFloatingStyles,
			isPositioned
		]);
		const registeredPositionReferenceRef = react.useRef(null);
		useIsoLayoutEffect(() => {
			if (!mounted) return;
			const anchorValue = anchorValueRef.current;
			const resolvedAnchor = typeof anchorValue === "function" ? anchorValue() : anchorValue;
			const finalAnchor = (isRef(resolvedAnchor) ? resolvedAnchor.current : resolvedAnchor) || null;
			if (finalAnchor !== registeredPositionReferenceRef.current) {
				refs.setPositionReference(finalAnchor);
				registeredPositionReferenceRef.current = finalAnchor;
			}
		}, [
			mounted,
			refs,
			anchorDep,
			anchorValueRef
		]);
		react.useEffect(() => {
			if (!mounted) return;
			const anchorValue = anchorValueRef.current;
			if (typeof anchorValue === "function") return;
			if (isRef(anchorValue) && anchorValue.current !== registeredPositionReferenceRef.current) {
				refs.setPositionReference(anchorValue.current);
				registeredPositionReferenceRef.current = anchorValue.current;
			}
		}, [
			mounted,
			refs,
			anchorDep,
			anchorValueRef
		]);
		react.useEffect(() => {
			if (keepMounted && mounted && elements.reference && elements.floating) return autoUpdate(elements.reference, elements.floating, update, autoUpdateOptions);
		}, [
			keepMounted,
			mounted,
			elements,
			update,
			autoUpdateOptions
		]);
		const renderedSide = getSide(renderedPlacement);
		const logicalRenderedSide = getLogicalSide(sideParam, renderedSide, isRtl);
		const renderedAlign = getAlignment(renderedPlacement) || "center";
		const anchorHidden = Boolean(middlewareData.hide?.referenceHidden);
		useIsoLayoutEffect(() => {
			if (lazyFlip && mounted && isPositioned && (renderedSide !== side || lockAlign && renderedAlign !== placementAlign)) setMountPlacement(renderedPlacement);
		}, [
			lazyFlip,
			lockAlign,
			mounted,
			isPositioned,
			renderedPlacement,
			renderedSide,
			renderedAlign,
			side,
			placementAlign
		]);
		const arrowStyles = react.useMemo(() => ({
			position: "absolute",
			top: middlewareData.arrow?.y,
			left: middlewareData.arrow?.x
		}), [middlewareData.arrow]);
		const arrowUncentered = middlewareData.arrow?.centerOffset !== 0;
		return react.useMemo(() => ({
			positionerStyles: floatingStyles,
			arrowStyles,
			arrowRef,
			arrowUncentered,
			side: logicalRenderedSide,
			align: renderedAlign,
			physicalSide: renderedSide,
			anchorHidden,
			refs,
			context,
			isPositioned,
			update
		}), [
			floatingStyles,
			arrowStyles,
			arrowRef,
			arrowUncentered,
			logicalRenderedSide,
			renderedAlign,
			renderedSide,
			anchorHidden,
			refs,
			context,
			isPositioned,
			update
		]);
	}
	function isRef(param) {
		return param != null && "current" in param;
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/internals/getDisabledMountTransitionStyles.mjs
	function getDisabledMountTransitionStyles(transitionStatus) {
		return transitionStatus === "starting" ? DISABLED_TRANSITIONS_STYLE : EMPTY_OBJECT;
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/utils/usePositioner.mjs
/**
	* Renders the shared outer Positioner element used by popup components.
	* Applies the common role, hidden state, transition styles, state attributes, and optional inert styling.
	*/
	function usePositioner(componentProps, state, { styles, transitionStatus, props, refs, hidden, inert = false }) {
		const style = { ...styles };
		if (inert) style.pointerEvents = "none";
		return useRenderElement("div", componentProps, {
			state,
			ref: refs,
			props: [
				{
					role: "presentation",
					hidden,
					style
				},
				getDisabledMountTransitionStyles(transitionStatus),
				props
			],
			stateAttributesMapping: popupStateMapping
		});
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/utils/useAnchoredPopupScrollLock.mjs
	const VIEWPORT_WIDTH_TOLERANCE_PX = 20;
	/**
	* Manages scroll lock for anchored popups. For non-touch opens, scroll lock is applied when
	* enabled. For touch opens, scroll lock is applied only when the positioner width is effectively
	* viewport-sized.
	*/
	function useAnchoredPopupScrollLock(enabled, touchOpen, positionerElement, referenceElement) {
		const [touchOpenShouldLockScroll, setTouchOpenShouldLockScroll] = react.useState(false);
		useIsoLayoutEffect(() => {
			if (!enabled || !touchOpen || positionerElement == null) {
				setTouchOpenShouldLockScroll(false);
				return;
			}
			const viewportWidth = ownerDocument(positionerElement).documentElement.clientWidth;
			const popupWidth = positionerElement.offsetWidth;
			setTouchOpenShouldLockScroll(viewportWidth > 0 && popupWidth > 0 && popupWidth >= viewportWidth - VIEWPORT_WIDTH_TOLERANCE_PX);
		}, [
			enabled,
			touchOpen,
			positionerElement
		]);
		useScrollLock(enabled && (!touchOpen || touchOpenShouldLockScroll), referenceElement);
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/button/Button.mjs
/**
	* A button component that can be used to trigger actions.
	* Renders a `<button>` element.
	*
	* Documentation: [Base UI Button](https://base-ui.com/react/components/button)
	*/
	const Button$9 = /*#__PURE__*/ react.forwardRef(function Button(componentProps, forwardedRef) {
		const { render, className, disabled = false, focusableWhenDisabled = false, nativeButton = true, style, ...elementProps } = componentProps;
		const { getButtonProps, buttonRef } = useButton({
			disabled,
			focusableWhenDisabled,
			native: nativeButton
		});
		return useRenderElement("button", componentProps, {
			state: { disabled },
			ref: [forwardedRef, buttonRef],
			props: [elementProps, getButtonProps]
		});
	});
	Button$9.displayName = "Button";

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/collapsible/root/stateAttributesMapping.mjs
	const collapsibleStateAttributesMapping = {
		...collapsibleOpenStateMapping,
		...transitionStatusMapping
	};

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/collapsible/root/CollapsibleRoot.mjs
/**
	* Groups all parts of the collapsible.
	* Renders a `<div>` element.
	*
	* Documentation: [Base UI Collapsible](https://base-ui.com/react/components/collapsible)
	*/
	const CollapsibleRoot = /*#__PURE__*/ react.forwardRef(function CollapsibleRoot(componentProps, forwardedRef) {
		const { render, className, defaultOpen = false, disabled = false, onOpenChange: onOpenChangeProp, open, style, ...elementProps } = componentProps;
		const onOpenChange = useStableCallback(onOpenChangeProp);
		const collapsible = useCollapsibleRoot({
			open,
			defaultOpen,
			onOpenChange,
			disabled
		});
		const state = react.useMemo(() => ({
			open: collapsible.open,
			disabled: collapsible.disabled,
			transitionStatus: collapsible.transitionStatus
		}), [
			collapsible.open,
			collapsible.disabled,
			collapsible.transitionStatus
		]);
		const contextValue = react.useMemo(() => ({
			...collapsible,
			onOpenChange,
			state
		}), [
			collapsible,
			onOpenChange,
			state
		]);
		const element = useRenderElement("div", componentProps, {
			state,
			ref: forwardedRef,
			props: elementProps,
			stateAttributesMapping: collapsibleStateAttributesMapping
		});
		return /*#__PURE__*/ (0, react_jsx_runtime.jsx)(CollapsibleRootContext.Provider, {
			value: contextValue,
			children: element
		});
	});
	CollapsibleRoot.displayName = "CollapsibleRoot";

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/collapsible/trigger/CollapsibleTrigger.mjs
	const stateAttributesMapping = {
		...triggerOpenStateMapping,
		...transitionStatusMapping
	};
	/**
	* A button that opens and closes the collapsible panel.
	* Renders a `<button>` element.
	*
	* Documentation: [Base UI Collapsible](https://base-ui.com/react/components/collapsible)
	*/
	const CollapsibleTrigger = /*#__PURE__*/ react.forwardRef(function CollapsibleTrigger(componentProps, forwardedRef) {
		const { panelId, open, handleTrigger, state, disabled: contextDisabled } = useCollapsibleRootContext();
		const { className, disabled = contextDisabled, render, nativeButton = true, style, ...elementProps } = componentProps;
		const { getButtonProps, buttonRef } = useButton({
			disabled,
			native: nativeButton
		});
		return useRenderElement("button", componentProps, {
			state,
			ref: [forwardedRef, buttonRef],
			props: [
				{
					"aria-controls": open ? panelId : void 0,
					"aria-expanded": open,
					onClick: handleTrigger
				},
				elementProps,
				getButtonProps
			],
			stateAttributesMapping
		});
	});
	CollapsibleTrigger.displayName = "CollapsibleTrigger";

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/collapsible/panel/CollapsiblePanelCssVars.mjs
/**
	* The collapsible panel's height.
	* @type {number}
	*/
	const collapsiblePanelHeight = "--collapsible-panel-height";
	/**
	* The collapsible panel's width.
	* @type {number}
	*/
	const collapsiblePanelWidth = "--collapsible-panel-width";

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/collapsible/panel/CollapsiblePanel.mjs
/**
	* A panel with the collapsible contents.
	* Renders a `<div>` element.
	*
	* Documentation: [Base UI Collapsible](https://base-ui.com/react/components/collapsible)
	*/
	const CollapsiblePanel = /*#__PURE__*/ react.forwardRef(function CollapsiblePanel(componentProps, forwardedRef) {
		const { className, hiddenUntilFound: hiddenUntilFoundProp, keepMounted: keepMountedProp, render, id: idProp, style, ...elementProps } = componentProps;
		react.useEffect(() => {
			if (hiddenUntilFoundProp && keepMountedProp === false) warn("The `keepMounted={false}` prop on `Collapsible.Panel` is ignored when `hiddenUntilFound` is enabled, since the panel must remain mounted while closed.");
		}, [hiddenUntilFoundProp, keepMountedProp]);
		const { defaultPanelId, mounted, onOpenChange, open, setMounted, setPanelIdState, setOpen, state, transitionStatus } = useCollapsibleRootContext();
		const hiddenUntilFound = hiddenUntilFoundProp ?? false;
		const keepMounted = keepMountedProp ?? false;
		const registeredId = idProp || void 0;
		const id = registeredId ?? defaultPanelId;
		useIsoLayoutEffect(() => {
			setPanelIdState((currentId) => registeredId ?? (currentId === null ? void 0 : currentId));
			return () => {
				setPanelIdState((currentId) => currentId === registeredId ? null : currentId);
			};
		}, [registeredId, setPanelIdState]);
		const { height, props, ref, shouldPreventOpenAnimation, shouldRender, transitionStatus: panelTransitionStatus, width } = useCollapsiblePanel({
			externalRef: forwardedRef,
			hiddenUntilFound,
			id,
			keepMounted,
			mounted,
			onOpenChange,
			open,
			setMounted,
			setOpen,
			transitionStatus
		});
		const panelState = {
			...state,
			transitionStatus: panelTransitionStatus
		};
		const resolvedStyle = resolveStyle(style, panelState);
		const element = useRenderElement("div", {
			...componentProps,
			style: void 0
		}, {
			state: panelState,
			ref,
			props: [
				props,
				{ style: {
					[collapsiblePanelHeight]: height === void 0 ? "auto" : `${height}px`,
					[collapsiblePanelWidth]: width === void 0 ? "auto" : `${width}px`
				} },
				elementProps,
				resolvedStyle ? { style: resolvedStyle } : void 0,
				shouldPreventOpenAnimation ? { style: { animationName: "none" } } : void 0
			],
			stateAttributesMapping: collapsibleStateAttributesMapping
		});
		if (!shouldRender) return null;
		return element;
	});
	CollapsiblePanel.displayName = "CollapsiblePanel";

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/context-menu/root/ContextMenuRootContext.mjs
	const ContextMenuRootContext = /*#__PURE__*/ react.createContext(void 0);
	ContextMenuRootContext.displayName = "ContextMenuRootContext";
	function useContextMenuRootContext(optional = true) {
		const context = react.useContext(ContextMenuRootContext);
		if (context === void 0 && !optional) throw new Error("Base UI: ContextMenuRootContext is missing. ContextMenu parts must be placed within <ContextMenu.Root>.");
		return context;
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/menu/positioner/MenuPositionerContext.mjs
	const MenuPositionerContext = /*#__PURE__*/ react.createContext(void 0);
	MenuPositionerContext.displayName = "MenuPositionerContext";
	function useMenuPositionerContext(optional) {
		const context = react.useContext(MenuPositionerContext);
		if (context === void 0 && !optional) throw new Error("Base UI: MenuPositionerContext is missing. MenuPositioner parts must be placed within <Menu.Positioner>.");
		return context;
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/menu/root/MenuRootContext.mjs
	const MenuRootContext = /*#__PURE__*/ react.createContext(void 0);
	MenuRootContext.displayName = "MenuRootContext";
	function useMenuRootContext(optional) {
		const context = react.useContext(MenuRootContext);
		if (context === void 0 && !optional) throw new Error("Base UI: MenuRootContext is missing. Menu parts must be placed within <Menu.Root>.");
		return context;
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/menu/filter-root/MenuFilterContext.mjs
/**
	* The filter implementation that a filterable root hands to the parts below it. Only the roots
	* `Menu.FilterProvider` renders import it, so a plain menu never bundles it. Parts whose whole
	* structure differs are swapped as components; parts that only register with the filter call an
	* injected hook, so a menu that never renders them doesn't bundle a second implementation.
	*/
	/** Static below a filter root: the implementation never changes, so subscribers never re-render. */
	const MenuFilterImplContext = /*#__PURE__*/ react.createContext(null);
	MenuFilterImplContext.displayName = "MenuFilterImplContext";
	/**
	* The filter implementation when the menu this part belongs to is filterable, otherwise `null`.
	* `virtualFocus` marks a filter root; a plain `Menu.Root` never sets it. The result is fixed for
	* a mounted part: a filter root can't appear above it without remounting it.
	*/
	function useMenuFilterImpl(scope = "root") {
		const impl = react.useContext(MenuFilterImplContext);
		const root = react.useContext(MenuRootContext);
		if (impl === null || root === void 0) return null;
		return (scope === "submenu-trigger" ? root.virtualFocus || root.parentVirtualFocus : root.virtualFocus) ? impl : null;
	}
	const UNFILTERED = {
		visible: true,
		ref: null
	};
	function useUnfilteredItem() {
		return UNFILTERED;
	}
	/**
	* Registers an item part with the filter of the menu it belongs to. A plain menu's items are
	* always visible.
	*/
	function useMenuFilterItem(props, forwardedRef, scope = "root") {
		const impl = useMenuFilterImpl(scope);
		const item = ((scope === "submenu-trigger" ? impl?.useSubmenuTrigger : impl?.useItem) ?? useUnfilteredItem)({
			label: props.label,
			children: props.children,
			render: props.render
		});
		const ref = useMergedRefs(forwardedRef, item.ref);
		return {
			visible: item.visible,
			ref,
			props: item.props
		};
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/menu/checkbox-item/MenuCheckboxItemContext.mjs
	const MenuCheckboxItemContext = /*#__PURE__*/ react.createContext(void 0);
	MenuCheckboxItemContext.displayName = "MenuCheckboxItemContext";
	function useMenuCheckboxItemContext() {
		const context = react.useContext(MenuCheckboxItemContext);
		if (context === void 0) throw new Error("Base UI: MenuCheckboxItemContext is missing. MenuCheckboxItem parts must be placed within <Menu.CheckboxItem>.");
		return context;
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/menu/item/useMenuItemCommonProps.mjs
	function preventMouseDownDefault(event) {
		event.preventDefault();
	}
	/**
	* Returns common props shared by all menu item types.
	* This hook extracts the shared logic for id, role, tabIndex, and interaction handlers.
	*/
	function useMenuItemCommonProps(params) {
		const { closeOnClick, highlighted, id, nodeId, store, typingRef, itemRef, itemMetadata } = params;
		const rootContext = useMenuRootContext();
		const contextMenuContext = useContextMenuRootContext(true);
		const isSubmenuTrigger = itemMetadata.type === "submenu-trigger";
		const virtualFocus = isSubmenuTrigger ? rootContext.parentVirtualFocus : rootContext.virtualFocus;
		const ariaSelected = (isSubmenuTrigger && rootContext.parent.type === "menu" ? rootContext.parent.store : rootContext.store).useState("webkitAriaSelected", highlighted);
		const { events: menuEvents } = store.useState("floatingTreeRoot");
		const open = store.useState("open");
		const isContextMenu = contextMenuContext !== void 0;
		const tabIndex = !virtualFocus && open && highlighted ? 0 : -1;
		return react.useMemo(() => ({
			id,
			role: "menuitem",
			tabIndex,
			"aria-selected": ariaSelected,
			onMouseDown: virtualFocus ? preventMouseDownDefault : void 0,
			onKeyDown(event) {
				if (event.key === " " && typingRef?.current) event.preventDefault();
			},
			onMouseMove(event) {
				if (!nodeId) return;
				menuEvents.emit("itemhover", {
					nodeId,
					target: event.currentTarget
				});
			},
			onClick(event) {
				if (closeOnClick) menuEvents.emit("close", {
					domEvent: event.nativeEvent,
					reason: itemPress
				});
			},
			onMouseUp(event) {
				if (contextMenuContext) {
					const initialCursorPoint = contextMenuContext.initialCursorPointRef.current;
					contextMenuContext.initialCursorPointRef.current = null;
					if (isContextMenu && initialCursorPoint && Math.abs(event.clientX - initialCursorPoint.x) <= 1 && Math.abs(event.clientY - initialCursorPoint.y) <= 1) return;
					if (isContextMenu && !mac && event.button === 2) return;
				}
				if (itemRef.current && store.context.allowMouseUpTriggerRef.current && (!isContextMenu || event.button === 2)) {
					if (itemMetadata.type === "regular-item") dispatchClickWithModifiers(itemRef.current, event, {
						detail: 1,
						pointerType: "mouse"
					});
				}
			}
		}), [
			closeOnClick,
			tabIndex,
			id,
			menuEvents,
			nodeId,
			store.context.allowMouseUpTriggerRef,
			typingRef,
			itemRef,
			contextMenuContext,
			isContextMenu,
			itemMetadata.type,
			ariaSelected,
			virtualFocus
		]);
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/menu/item/useMenuItem.mjs
	const REGULAR_ITEM = { type: "regular-item" };
	function useMenuItem(params) {
		const { closeOnClick, disabled, highlighted, id, store, typingRef = store.context.typingRef, nativeButton, itemMetadata, nodeId } = params;
		const itemRef = react.useRef(null);
		const { getButtonProps, buttonRef } = useButton({
			disabled,
			focusableWhenDisabled: true,
			native: nativeButton,
			composite: true
		});
		const commonProps = useMenuItemCommonProps({
			closeOnClick,
			highlighted,
			id,
			nodeId,
			store,
			typingRef,
			itemRef,
			itemMetadata
		});
		const getItemProps = react.useCallback((externalProps) => {
			return mergeProps(commonProps, { onMouseEnter(event) {
				if (itemMetadata.type !== "submenu-trigger") return;
				itemMetadata.setActive(event.nativeEvent);
			} }, externalProps, getButtonProps);
		}, [
			commonProps,
			getButtonProps,
			itemMetadata
		]);
		const mergedRef = useMergedRefs(itemRef, buttonRef);
		return react.useMemo(() => ({
			getItemProps,
			itemRef: mergedRef
		}), [getItemProps, mergedRef]);
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/menu/checkbox-item/MenuCheckboxItemDataAttributes.mjs
/**
	* Present when the menu checkbox item is checked.
	*/
	const checked = "data-checked";
	/**
	* Present when the menu checkbox item is not checked.
	*/
	const unchecked = "data-unchecked";

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/menu/utils/stateAttributesMapping.mjs
	const itemMapping = {
		checked(value) {
			if (value) return { [checked]: "" };
			return { [unchecked]: "" };
		},
		...transitionStatusMapping
	};

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/menu/checkbox-item/MenuCheckboxItem.mjs
	const MenuCheckboxItemPlain = /*#__PURE__*/ react.forwardRef(function MenuCheckboxItemPlain(componentProps, forwardedRef) {
		const { render, className, id: idProp, label, nativeButton = false, disabled: disabledProp = false, closeOnClick = false, checked = false, onCheckedChange, style, ...elementProps } = componentProps;
		const { store } = useMenuRootContext();
		const listItem = useCompositeListItem({
			guess: true,
			label
		});
		const id = useBaseUiId(idProp);
		const rootDisabled = store.useState("disabled");
		const highlighted = store.useState("isActive", listItem.index);
		const nodeId = store.useState("floatingNodeId");
		const itemProps = store.useState("itemProps");
		const disabled = disabledProp || rootDisabled;
		const { getItemProps, itemRef } = useMenuItem({
			closeOnClick,
			disabled,
			highlighted,
			id,
			store,
			nativeButton,
			nodeId,
			itemMetadata: REGULAR_ITEM
		});
		const state = react.useMemo(() => ({
			disabled,
			highlighted,
			checked
		}), [
			disabled,
			highlighted,
			checked
		]);
		function handleClick(event) {
			const details = createChangeEventDetails(itemPress, event.nativeEvent, void 0, { preventUnmountOnClose: NOOP });
			onCheckedChange?.(!checked, details);
		}
		const element = useRenderElement("div", componentProps, {
			state,
			stateAttributesMapping: itemMapping,
			props: [
				itemProps,
				{
					role: "menuitemcheckbox",
					"aria-checked": checked,
					onClick: handleClick
				},
				elementProps,
				getItemProps
			],
			ref: [
				itemRef,
				forwardedRef,
				listItem.ref
			]
		});
		return /*#__PURE__*/ (0, react_jsx_runtime.jsx)(MenuCheckboxItemContext.Provider, {
			value: state,
			children: element
		});
	});
	MenuCheckboxItemPlain.displayName = "MenuCheckboxItemPlain";
	const MenuCheckboxItem = /*#__PURE__*/ react.forwardRef(function MenuCheckboxItem(props, forwardedRef) {
		const { checked: checkedProp, defaultChecked, onCheckedChange, ...plainProps } = props;
		const [checked, setChecked] = useControlled({
			controlled: checkedProp,
			default: defaultChecked ?? false,
			name: "MenuCheckboxItem",
			state: "checked"
		});
		const filterItem = useMenuFilterItem(props, forwardedRef);
		function handleCheckedChange(nextChecked, eventDetails) {
			onCheckedChange?.(nextChecked, eventDetails);
			if (!eventDetails.isCanceled) setChecked(nextChecked);
		}
		if (!filterItem.visible) return null;
		return /*#__PURE__*/ (0, react_jsx_runtime.jsx)(MenuCheckboxItemPlain, {
			...plainProps,
			checked,
			onCheckedChange: handleCheckedChange,
			ref: filterItem.ref
		});
	});
	MenuCheckboxItem.displayName = "MenuCheckboxItem";

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/menu/checkbox-item-indicator/MenuCheckboxItemIndicator.mjs
/**
	* Indicates whether the checkbox item is ticked.
	* Renders a `<span>` element.
	*
	* Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
	*/
	const MenuCheckboxItemIndicator = /*#__PURE__*/ react.forwardRef(function MenuCheckboxItemIndicator(componentProps, forwardedRef) {
		const { render, className, style, keepMounted = false, ...elementProps } = componentProps;
		const item = useMenuCheckboxItemContext();
		const indicatorRef = react.useRef(null);
		const { transitionStatus, mounted, setMounted } = useTransitionStatus(item.checked);
		useOpenChangeComplete({
			batch: true,
			enabled: !item.checked,
			open: item.checked,
			ref: indicatorRef,
			onComplete() {
				if (!item.checked) setMounted(false);
			}
		});
		const state = {
			checked: item.checked,
			disabled: item.disabled,
			highlighted: item.highlighted,
			transitionStatus
		};
		return useRenderElement("span", componentProps, {
			state,
			ref: [forwardedRef, indicatorRef],
			stateAttributesMapping: itemMapping,
			props: {
				"aria-hidden": true,
				...elementProps
			},
			enabled: keepMounted || mounted
		});
	});
	MenuCheckboxItemIndicator.displayName = "MenuCheckboxItemIndicator";

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/menu/group/MenuGroupContext.mjs
	const MenuGroupContext$1 = /*#__PURE__*/ react.createContext(void 0);
	MenuGroupContext$1.displayName = "MenuGroupContext";
	function useMenuGroupRootContext() {
		const context = react.useContext(MenuGroupContext$1);
		if (context === void 0) throw new Error("Base UI: MenuGroupContext is missing. Menu group parts must be used within <Menu.Group> or <Menu.RadioGroup>.");
		return context;
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/menu/group/MenuGroup.mjs
/**
	* @internal
	*/
	const MenuGroupPlain = /*#__PURE__*/ react.forwardRef(function MenuGroupPlain(componentProps, forwardedRef) {
		const { render, className, style, ...elementProps } = componentProps;
		const [labelId, setLabelId] = react.useState(void 0);
		const element = useRenderElement("div", componentProps, {
			ref: forwardedRef,
			props: {
				role: "group",
				"aria-labelledby": labelId,
				...elementProps
			}
		});
		return /*#__PURE__*/ (0, react_jsx_runtime.jsx)(MenuGroupContext$1.Provider, {
			value: setLabelId,
			children: element
		});
	});
	MenuGroupPlain.displayName = "MenuGroupPlain";
	const MenuGroup = /*#__PURE__*/ react.forwardRef(function MenuGroup(props, forwardedRef) {
		const Group = useMenuFilterImpl()?.Group ?? MenuGroupPlain;
		return /*#__PURE__*/ (0, react_jsx_runtime.jsx)(Group, {
			...props,
			ref: forwardedRef
		});
	});
	MenuGroup.displayName = "MenuGroup";

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/menu/group-label/MenuGroupLabel.mjs
/**
	* An accessible label that is automatically associated with its parent group.
	* Renders a `<div>` element.
	*
	* Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
	*/
	const MenuGroupLabel = /*#__PURE__*/ react.forwardRef(function MenuGroupLabel(componentProps, forwardedRef) {
		const { render, className, style, id: idProp, ...elementProps } = componentProps;
		const id = useBaseUiId(idProp);
		const setLabelId = useMenuGroupRootContext();
		useIsoLayoutEffect(() => {
			setLabelId(id);
			return () => {
				setLabelId((currentId) => currentId === id ? void 0 : currentId);
			};
		}, [setLabelId, id]);
		return useRenderElement("div", componentProps, {
			ref: forwardedRef,
			props: {
				id,
				"aria-hidden": true,
				...elementProps
			}
		});
	});
	MenuGroupLabel.displayName = "MenuGroupLabel";

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/menu/item/MenuItem.mjs
	const MenuItemPlain = /*#__PURE__*/ react.forwardRef(function MenuItemPlain(componentProps, forwardedRef) {
		const { render, className, id: idProp, label, nativeButton = false, disabled: disabledProp = false, closeOnClick = true, style, ...elementProps } = componentProps;
		const { store } = useMenuRootContext();
		const listItem = useCompositeListItem({
			guess: true,
			label
		});
		const id = useBaseUiId(idProp);
		const rootDisabled = store.useState("disabled");
		const highlighted = store.useState("isActive", listItem.index);
		const nodeId = store.useState("floatingNodeId");
		const itemProps = store.useState("itemProps");
		const disabled = disabledProp || rootDisabled;
		const { getItemProps, itemRef } = useMenuItem({
			closeOnClick,
			disabled,
			highlighted,
			id,
			store,
			nativeButton,
			nodeId,
			itemMetadata: REGULAR_ITEM
		});
		return useRenderElement("div", componentProps, {
			state: {
				disabled,
				highlighted
			},
			props: [
				itemProps,
				elementProps,
				getItemProps
			],
			ref: [
				itemRef,
				forwardedRef,
				listItem.ref
			]
		});
	});
	MenuItemPlain.displayName = "MenuItemPlain";
	const MenuItem = /*#__PURE__*/ react.forwardRef(function MenuItem(props, forwardedRef) {
		const filterItem = useMenuFilterItem(props, forwardedRef);
		if (!filterItem.visible) return null;
		return /*#__PURE__*/ (0, react_jsx_runtime.jsx)(MenuItemPlain, {
			...props,
			ref: filterItem.ref
		});
	});
	MenuItem.displayName = "MenuItem";

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/menu/link-item/MenuLinkItem.mjs
	const MenuLinkItemPlain = /*#__PURE__*/ react.forwardRef(function MenuLinkItemPlain(componentProps, forwardedRef) {
		const { render, className, id: idProp, label, closeOnClick = false, style, ...elementProps } = componentProps;
		const { store } = useMenuRootContext();
		const linkRef = react.useRef(null);
		const listItem = useCompositeListItem({
			guess: true,
			label
		});
		const id = useBaseUiId(idProp);
		const highlighted = store.useState("isActive", listItem.index);
		const nodeId = store.useState("floatingNodeId");
		const itemProps = store.useState("itemProps");
		const typingRef = store.context.typingRef;
		const { getButtonProps, buttonRef } = useButton({
			native: false,
			composite: true
		});
		const commonProps = useMenuItemCommonProps({
			closeOnClick,
			highlighted,
			id,
			nodeId,
			store,
			typingRef,
			itemRef: linkRef,
			itemMetadata: REGULAR_ITEM
		});
		function getItemProps(externalProps) {
			return mergeProps(commonProps, externalProps, getButtonProps);
		}
		return useRenderElement("a", componentProps, {
			state: { highlighted },
			props: [
				itemProps,
				elementProps,
				getItemProps
			],
			ref: [
				linkRef,
				buttonRef,
				forwardedRef,
				listItem.ref
			]
		});
	});
	MenuLinkItemPlain.displayName = "MenuLinkItemPlain";
	const MenuLinkItem = /*#__PURE__*/ react.forwardRef(function MenuLinkItem(props, forwardedRef) {
		const filterItem = useMenuFilterItem(props, forwardedRef);
		if (!filterItem.visible) return null;
		return /*#__PURE__*/ (0, react_jsx_runtime.jsx)(MenuLinkItemPlain, {
			...props,
			ref: filterItem.ref
		});
	});
	MenuLinkItem.displayName = "MenuLinkItem";

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/toolbar/root/ToolbarRootContext.mjs
	const ToolbarRootContext = /*#__PURE__*/ react.createContext(void 0);
	ToolbarRootContext.displayName = "ToolbarRootContext";
	function useToolbarRootContext(optional) {
		const context = react.useContext(ToolbarRootContext);
		if (context === void 0 && !optional) throw new Error("Base UI: ToolbarRootContext is missing. Toolbar parts must be placed within <Toolbar.Root>.");
		return context;
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/menu/submenu-root/MenuSubmenuRootContext.mjs
	const MenuSubmenuRootContext = /*#__PURE__*/ react.createContext(void 0);
	MenuSubmenuRootContext.displayName = "MenuSubmenuRootContext";
	function useMenuSubmenuRootContext() {
		return react.useContext(MenuSubmenuRootContext);
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/internals/resolveRenderedId.mjs
/**
	* Resolves an element's id using the same precedence as `useRenderElement`.
	* Returns `''` when the element renders with an explicitly empty id, which consumers must treat
	* as "no id" rather than falling back to the generated one, so ARIA relationships never reference
	* an id no element carries. Render callbacks are opaque and are expected to use the id passed to
	* them.
	*
	* @internal
	*/
	function resolveRenderedId(props, fallbackId) {
		const render = unwrapLazyRenderProp(props.render);
		if (/*#__PURE__*/ react.isValidElement(render)) {
			const renderProps = render.props;
			if (Object.hasOwn(renderProps, "id")) return renderProps.id ?? "";
		}
		return props.id ?? fallbackId;
	}
	/**
	* Resolves the element's id and returns a ref that publishes it to the owner while mounted.
	* A generated fallback is never published as an override, so removing an explicit id lets the
	* element return to the generated one.
	*
	* @internal
	*/
	function useRenderedId(props, defaultId, setId) {
		const id = resolveRenderedId(props, defaultId);
		const registeredId = id === defaultId ? void 0 : id;
		return [id, react.useCallback((element) => setId?.(element ? registeredId : void 0), [registeredId, setId])];
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/internals/resolvePopupLabel.mjs
	function resolvePopupLabel(props, activeTriggerElement, activeTriggerId) {
		const render = unwrapLazyRenderProp(props.render);
		const renderedElementProps = /*#__PURE__*/ react.isValidElement(render) ? render.props : void 0;
		const ariaLabel = props["aria-label"] ?? renderedElementProps?.["aria-label"];
		let ariaLabelledBy = props["aria-labelledby"] ?? renderedElementProps?.["aria-labelledby"];
		if (ariaLabelledBy == null && !ariaLabel) ariaLabelledBy = activeTriggerElement ? activeTriggerElement.id || void 0 : activeTriggerId || void 0;
		return ariaLabelledBy;
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/menu/popup/MenuPopup.mjs
/**
	* @internal
	*/
	const MenuPopupPlain = /*#__PURE__*/ react.forwardRef(function MenuPopupPlain(componentProps, forwardedRef) {
		const { render, className, style, finalFocus, id: idProp, initialFocus: initialFocusProp, ...elementProps } = componentProps;
		const { store, defaultFloatingId, setRenderedFloatingId, virtualFocus, orientation } = useMenuRootContext();
		const inheritedSubmenuRootContext = useMenuSubmenuRootContext();
		const { side, align } = useMenuPositionerContext();
		const insideToolbar = useToolbarRootContext(true) != null;
		const open = store.useState("open");
		const transitionStatus = store.useState("transitionStatus");
		const popupProps = store.useState("popupProps");
		const mounted = store.useState("mounted");
		const instantType = store.useState("instantType");
		const activeTriggerElement = store.useState("activeTriggerElement");
		const parent = store.useState("parent");
		const lastOpenChangeReason = store.useState("lastOpenChangeReason");
		const rootId = store.useState("rootId");
		const floatingContext = store.useState("floatingRootContext");
		const floatingTreeRoot = store.useState("floatingTreeRoot");
		const closeDelay = store.useState("closeDelay");
		const hoverEnabled = store.useState("hoverEnabled");
		const disabled = store.useState("disabled");
		const openMethod = store.useState("openMethod");
		const activeTriggerId = store.useState("activeTriggerId");
		const listElement = store.useState("listElement");
		const [id, registerIdRef] = useRenderedId(componentProps, defaultFloatingId, setRenderedFloatingId);
		const ariaLabelledBy = resolvePopupLabel(componentProps, activeTriggerElement, activeTriggerId);
		const submenuRootContext = parent.type === "menu" ? inheritedSubmenuRootContext : void 0;
		const isContextMenu = parent.type === "context-menu";
		let initialFocus = initialFocusProp ?? parent.type !== "menu";
		if (initialFocusProp === void 0 && listElement && parent.type !== "menu") initialFocus = () => {
			if (store.state.activeIndex !== null) return false;
			return listElement;
		};
		useOpenChangeComplete({
			open,
			ref: store.context.popupRef,
			onComplete() {
				if (open) store.context.onOpenChangeComplete?.(true);
			}
		});
		react.useEffect(() => {
			function handleClose(event) {
				store.setOpen(false, createChangeEventDetails(event.reason, event.domEvent));
			}
			floatingTreeRoot.events.on("close", handleClose);
			return () => {
				floatingTreeRoot.events.off("close", handleClose);
			};
		}, [floatingTreeRoot.events, store]);
		useHoverFloatingInteraction(floatingContext, {
			enabled: hoverEnabled && !disabled && !isContextMenu && parent.type !== "menubar",
			closeDelay
		});
		const setPopupElement = store.useStateSetter("popupElement");
		const { parentVirtualFocusRef, handleFocus } = (react.useContext(MenuFilterImplContext)?.useParentHandoff ?? useNoParentHandoff)(store, parent, open, virtualFocus);
		const state = {
			transitionStatus,
			side,
			align,
			open,
			nested: parent.type === "menu",
			instant: instantType
		};
		const element = useRenderElement("div", componentProps, {
			state,
			ref: [
				forwardedRef,
				store.context.popupRef,
				setPopupElement,
				registerIdRef
			],
			stateAttributesMapping: popupTransitionStateMapping,
			props: [
				popupProps,
				{
					id,
					...listElement ? { role: "presentation" } : {
						role: "menu",
						"aria-orientation": orientation === "horizontal" ? "horizontal" : void 0,
						"aria-labelledby": ariaLabelledBy
					},
					onKeyDown(event) {
						submenuRootContext?.onPopupKeyDown?.(event);
						if (insideToolbar && COMPOSITE_KEYS.has(event.key)) event.stopPropagation();
					},
					onFocus: handleFocus
				},
				getDisabledMountTransitionStyles(transitionStatus),
				elementProps,
				{ "data-rootownerid": rootId }
			]
		});
		let returnFocus = parent.type === void 0 || isContextMenu;
		if (activeTriggerElement || parent.type === "menubar" && lastOpenChangeReason !== "outside-press") returnFocus = true;
		const dynamicReturnFocus = submenuRootContext?.getReturnElement ?? parentVirtualFocusRef;
		return /*#__PURE__*/ (0, react_jsx_runtime.jsx)(FloatingFocusManager, {
			context: floatingContext,
			openInteractionType: openMethod,
			modal: isContextMenu,
			disabled: !mounted,
			returnFocus: finalFocus ?? dynamicReturnFocus ?? returnFocus,
			explicitReturnFocus: finalFocus === void 0 && dynamicReturnFocus ? false : void 0,
			initialFocus,
			restoreFocus: true,
			getInsideElements: parent.type === void 0 ? () => [store.context.beforeTriggerFocusGuardRef.current] : void 0,
			externalTree: parent.type !== "menubar" ? floatingTreeRoot : void 0,
			previousFocusableElement: activeTriggerElement,
			nextFocusableElement: parent.type === void 0 ? store.context.triggerFocusTargetRef : void 0,
			beforeContentFocusGuardRef: store.context.beforeContentFocusGuardRef,
			children: element
		});
	});
	MenuPopupPlain.displayName = "MenuPopupPlain";
	const NO_PARENT_HANDOFF = {
		parentVirtualFocusRef: void 0,
		handleFocus: void 0
	};
	function useNoParentHandoff() {
		return NO_PARENT_HANDOFF;
	}
	/**
	* A container for the menu items.
	* Renders a `<div>` element.
	*
	* Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
	*/
	const MenuPopup = /*#__PURE__*/ react.forwardRef(function MenuPopup(props, forwardedRef) {
		const Popup = useMenuFilterImpl()?.Popup ?? MenuPopupPlain;
		return /*#__PURE__*/ (0, react_jsx_runtime.jsx)(Popup, {
			...props,
			ref: forwardedRef
		});
	});
	MenuPopup.displayName = "MenuPopup";

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/menu/portal/MenuPortalContext.mjs
	const MenuPortalContext = /*#__PURE__*/ react.createContext(void 0);
	MenuPortalContext.displayName = "MenuPortalContext";
	function useMenuPortalContext() {
		const value = react.useContext(MenuPortalContext);
		if (value === void 0) throw new Error("Base UI: <Menu.Portal> is missing.");
		return value;
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/menu/portal/MenuPortal.mjs
/**
	* A portal element that moves the popup to a different part of the DOM.
	* By default, the portal element is appended to `<body>`.
	* Renders a `<div>` element.
	*
	* Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
	*/
	const MenuPortal = /*#__PURE__*/ react.forwardRef(function MenuPortal(props, forwardedRef) {
		const { keepMounted = false, ...portalProps } = props;
		const { store, parent } = useMenuRootContext();
		if (!(store.useState("mounted") || keepMounted)) return null;
		const portalOwnerRole = parent.type === "menu" || parent.type === "menubar" ? "group" : void 0;
		return /*#__PURE__*/ (0, react_jsx_runtime.jsx)(MenuPortalContext.Provider, {
			value: keepMounted,
			children: /*#__PURE__*/ (0, react_jsx_runtime.jsx)(FloatingPortal, {
				ref: forwardedRef,
				...portalProps,
				portalOwnerRole
			})
		});
	});
	MenuPortal.displayName = "MenuPortal";

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/internals/useTriggerSwitchTransition.mjs
/**
	* Popover and Menu declare different `instantType` unions, so only the members
	* this hook touches are typed.
	*/
	/**
	* Lets the positioner animate while a popup moves between detached triggers.
	*
	* The positioner is normally marked instant, so a hand-off from one trigger to
	* another would teleport. Clearing `instantType` for the duration of the move
	* lets it transition, and `trigger-change` is restored once the move finishes.
	*
	* The restoration is deferred until the move's animations finish, so it can
	* outlive the move that scheduled it. The trigger element is retained through
	* the exit transition, so a close alone does not change `domReference` and
	* nothing would otherwise re-run this effect to abort it — a popup that closes
	* and reopens on the same trigger mid-exit would inherit the stale callback and
	* lose its own transition. Closing therefore cancels the pending restoration
	* explicitly.
	*
	* Applying `trigger-change` to a closed popup is prevented separately, by the
	* stores' `instantType` selector, since a controlled `open={false}` commit
	* reaches the popup without passing through `setOpen`.
	*/
	function useTriggerSwitchTransition(parameters) {
		const { store, domReference, positionerElement, open } = parameters;
		const previousTriggerRef = react.useRef(null);
		const pendingSwitchRef = react.useRef(null);
		const runOnceAnimationsFinish = useAnimationsFinished(positionerElement);
		useIsoLayoutEffect(() => {
			if (open) return;
			pendingSwitchRef.current?.abort();
			pendingSwitchRef.current = null;
			if (store.state.instantType === "trigger-change") store.set("instantType", void 0);
		}, [open, store]);
		useIsoLayoutEffect(() => {
			const currentTrigger = domReference;
			const previousTrigger = previousTriggerRef.current;
			if (currentTrigger) previousTriggerRef.current = currentTrigger;
			if (!previousTrigger || !currentTrigger || currentTrigger === previousTrigger) return;
			if (!store.select("open")) return;
			store.set("instantType", void 0);
			const abortController = new AbortController();
			pendingSwitchRef.current = abortController;
			runOnceAnimationsFinish(() => {
				if (store.select("open")) store.set("instantType", "trigger-change");
			}, abortController.signal);
			return () => {
				abortController.abort();
			};
		}, [
			domReference,
			runOnceAnimationsFinish,
			store
		]);
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/menu/positioner/MenuPositioner.mjs
/**
	* Positions the menu popup against the trigger.
	* Renders a `<div>` element.
	*
	* Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
	*/
	const MenuPositioner = /*#__PURE__*/ react.forwardRef(function MenuPositioner(componentProps, forwardedRef) {
		const { anchor: anchorProp, positionMethod: positionMethodProp = "absolute", className, render, side, align: alignProp, sideOffset: sideOffsetProp = 0, alignOffset: alignOffsetProp = 0, collisionBoundary = "clipping-ancestors", collisionPadding = 5, arrowPadding = 5, sticky = false, disableAnchorTracking = false, collisionAvoidance: collisionAvoidanceProp = DROPDOWN_COLLISION_AVOIDANCE, style, ...elementProps } = componentProps;
		const { store, virtualFocus, syncHighlightedItem } = useMenuRootContext();
		const keepMounted = useMenuPortalContext();
		const contextMenuContext = useContextMenuRootContext(true);
		const parent = store.useState("parent");
		const floatingRootContext = store.useState("floatingRootContext");
		const floatingTreeRoot = store.useState("floatingTreeRoot");
		const mounted = store.useState("mounted");
		const open = store.useState("open");
		const modal = store.useState("modal");
		const openMethod = store.useState("openMethod");
		const triggerElement = store.useState("activeTriggerElement");
		const transitionStatus = store.useState("transitionStatus");
		const positionerElement = store.useState("positionerElement");
		const instantType = store.useState("instantType");
		const adaptiveOrigin = store.useState("adaptiveOrigin");
		const lastOpenChangeReason = store.useState("lastOpenChangeReason");
		const floatingNodeId = store.useState("floatingNodeId");
		const floatingParentNodeId = store.useState("floatingParentNodeId");
		const domReference = floatingRootContext.useState("domReferenceElement");
		let anchor = anchorProp;
		let sideOffset = sideOffsetProp;
		let alignOffset = alignOffsetProp;
		let align = alignProp;
		let collisionAvoidance = collisionAvoidanceProp;
		if (parent.type === "context-menu") {
			anchor = anchorProp ?? parent.context?.anchor;
			align = align ?? "start";
			if (!side && align !== "center") {
				alignOffset = componentProps.alignOffset ?? 2;
				sideOffset = componentProps.sideOffset ?? -5;
			}
		}
		let computedSide = side;
		let computedAlign = align;
		if (parent.type === "menu") {
			computedSide = computedSide ?? "inline-end";
			computedAlign = computedAlign ?? "start";
			collisionAvoidance = componentProps.collisionAvoidance ?? POPUP_COLLISION_AVOIDANCE;
		} else if (parent.type === "menubar") {
			computedSide = computedSide ?? (parent.context.orientation === "vertical" ? "inline-end" : "bottom");
			computedAlign = computedAlign ?? "start";
		}
		const contextMenu = parent.type === "context-menu";
		const positioner = useAnchorPositioning({
			anchor,
			floatingRootContext,
			positionMethod: contextMenuContext ? "fixed" : positionMethodProp,
			mounted,
			side: computedSide,
			sideOffset,
			align: computedAlign,
			alignOffset,
			arrowPadding: contextMenu ? 0 : arrowPadding,
			collisionBoundary,
			collisionPadding,
			sticky,
			nodeId: floatingNodeId,
			keepMounted,
			disableAnchorTracking,
			collisionAvoidance,
			shift: contextMenu ? {
				crossAxis: !("side" in collisionAvoidance && collisionAvoidance.side === "flip"),
				rootBoundary: "layoutViewport"
			} : void 0,
			externalTree: floatingTreeRoot,
			adaptiveOrigin,
			lazyFlip: virtualFocus ? "placement" : false
		});
		react.useEffect(() => {
			function onMenuOpenChange(details) {
				if (details.open) {
					if (details.parentNodeId === floatingNodeId) store.set("hoverEnabled", false);
					if (details.nodeId !== floatingNodeId && details.parentNodeId === store.select("floatingParentNodeId")) store.setOpen(false, createChangeEventDetails(siblingOpen));
				}
			}
			floatingTreeRoot.events.on("menuopenchange", onMenuOpenChange);
			return () => {
				floatingTreeRoot.events.off("menuopenchange", onMenuOpenChange);
			};
		}, [
			store,
			floatingTreeRoot.events,
			floatingNodeId
		]);
		react.useEffect(() => {
			if (store.select("floatingParentNodeId") == null) return;
			function onParentClose(details) {
				if (details.open || details.nodeId !== store.select("floatingParentNodeId")) return;
				const reason = details.reason ?? "sibling-open";
				store.setOpen(false, createChangeEventDetails(reason));
			}
			floatingTreeRoot.events.on("menuopenchange", onParentClose);
			return () => {
				floatingTreeRoot.events.off("menuopenchange", onParentClose);
			};
		}, [floatingTreeRoot.events, store]);
		const closeTimeout = useTimeout();
		react.useEffect(() => {
			if (!open) closeTimeout.clear();
		}, [open, closeTimeout]);
		react.useEffect(() => {
			function onItemHover(event) {
				if (!open || event.nodeId !== store.select("floatingParentNodeId")) return;
				if (event.target && triggerElement && triggerElement !== event.target) {
					const delay = store.select("closeDelay");
					if (delay > 0) {
						if (!closeTimeout.isStarted()) closeTimeout.start(delay, () => {
							store.setOpen(false, createChangeEventDetails(siblingOpen));
						});
					} else store.setOpen(false, createChangeEventDetails(siblingOpen));
				} else closeTimeout.clear();
			}
			floatingTreeRoot.events.on("itemhover", onItemHover);
			return () => {
				floatingTreeRoot.events.off("itemhover", onItemHover);
			};
		}, [
			floatingTreeRoot.events,
			open,
			triggerElement,
			store,
			closeTimeout
		]);
		react.useEffect(() => {
			const eventDetails = {
				open,
				nodeId: floatingNodeId,
				parentNodeId: floatingParentNodeId,
				reason: store.select("lastOpenChangeReason")
			};
			floatingTreeRoot.events.emit("menuopenchange", eventDetails);
		}, [
			floatingTreeRoot.events,
			open,
			store,
			floatingNodeId,
			floatingParentNodeId
		]);
		useTriggerSwitchTransition({
			store,
			domReference,
			positionerElement,
			open
		});
		const state = {
			open,
			side: positioner.side,
			align: positioner.align,
			anchorHidden: positioner.anchorHidden,
			nested: parent.type === "menu",
			instant: instantType
		};
		const menubarModal = parent.type === "menubar" && parent.context.modal;
		const popupModal = modal && lastOpenChangeReason !== "trigger-hover";
		useAnchoredPopupScrollLock(open && (menubarModal || popupModal), openMethod === "touch", positionerElement, triggerElement);
		const element = usePositioner(componentProps, state, {
			styles: positioner.positionerStyles,
			transitionStatus,
			props: elementProps,
			refs: [forwardedRef, store.useStateSetter("positionerElement")],
			hidden: !mounted,
			inert: !open
		});
		const shouldRenderBackdrop = mounted && parent.type !== "menu" && (parent.type !== "menubar" && modal && lastOpenChangeReason !== "trigger-hover" || parent.type === "menubar" && parent.context.modal);
		let backdropCutout = null;
		if (parent.type === "menubar") backdropCutout = parent.context.contentElement;
		else if (parent.type === void 0) backdropCutout = triggerElement;
		return /*#__PURE__*/ (0, react_jsx_runtime.jsxs)(MenuPositionerContext.Provider, {
			value: positioner,
			children: [shouldRenderBackdrop && /*#__PURE__*/ (0, react_jsx_runtime.jsx)(InternalBackdrop, {
				ref: parent.type === "context-menu" || parent.type === "nested-context-menu" ? parent.context.internalBackdropRef : null,
				inert: inertValue(!open),
				cutout: backdropCutout
			}), /*#__PURE__*/ (0, react_jsx_runtime.jsx)(FloatingNode, {
				id: floatingNodeId,
				children: /*#__PURE__*/ (0, react_jsx_runtime.jsx)(CompositeList, {
					elementsRef: store.context.itemDomElements,
					labelsRef: store.context.itemLabels,
					onMapChange: syncHighlightedItem,
					children: element
				})
			})]
		});
	});
	MenuPositioner.displayName = "MenuPositioner";

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/menubar/MenubarContext.mjs
	const MenubarContext = /*#__PURE__*/ react.createContext(null);
	MenubarContext.displayName = "MenubarContext";
	function useMenubarContext(optional) {
		const context = react.useContext(MenubarContext);
		if (context === null && !optional) throw new Error("Base UI: MenubarContext is missing. Menubar parts must be placed within <Menubar>.");
		return context;
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/menu/store/MenuStore.mjs
	const selectors = {
		...popupStoreSelectors,
		disabled: (state) => state.parent.type === "menubar" ? state.parent.context.disabled || state.disabled : state.disabled,
		modal: (state) => (state.parent.type === void 0 || state.parent.type === "context-menu") && (state.modal ?? true),
		openMethod: (state) => state.openMethod,
		keyboardOpen: (state) => state.keyboardOpen,
		allowMouseEnter: (state) => state.allowMouseEnter,
		highlightItemOnHover: (state) => state.highlightItemOnHover,
		parent: (state) => state.parent,
		rootId: (state) => {
			if (state.parent.type === "menu") return state.parent.store.select("rootId");
			return state.parent.type !== void 0 ? state.parent.context.rootId : state.rootId;
		},
		activeIndex: (state) => state.activeIndex,
		listElement: (state) => state.listElement,
		/** The trigger's `aria-controls`: the list when one holds the `menu` role, else the popup. */
		triggerControlsId: (state, triggerId) => {
			const popupId = popupStoreSelectors.triggerPopupId(state, triggerId);
			return popupId ? state.listElement?.id || popupId : void 0;
		},
		filterTriggerProps: (state) => state.filterTriggerProps,
		inputProps: (state) => state.inputProps,
		webkitAriaSelected: (state, highlighted) => webkit && state.inputFocused && highlighted ? true : void 0,
		highlightedItemId: (state) => state.highlightedItem?.id || void 0,
		isActive: (state, itemIndex) => state.activeIndex === itemIndex,
		hoverEnabled: (state) => state.hoverEnabled,
		instantType: (state) => state.instantType === "trigger-change" && !popupStoreSelectors.open(state) ? void 0 : state.instantType,
		lastOpenChangeReason: (state) => state.openChangeReason,
		floatingTreeRoot: (state) => {
			if (state.parent.type === "menu") return state.parent.store.select("floatingTreeRoot");
			return state.floatingTreeRoot;
		},
		floatingNodeId: (state) => state.floatingNodeId,
		floatingParentNodeId: (state) => state.floatingParentNodeId,
		itemProps: (state) => state.itemProps,
		closeDelay: (state) => state.closeDelay,
		adaptiveOrigin: (state) => state.adaptiveOrigin,
		keyboardEventRelay: (state) => {
			if (state.keyboardEventRelay) return state.keyboardEventRelay;
			if (state.parent.type === "menu") return state.parent.store.select("keyboardEventRelay");
		}
	};
	/**
	* The store view that detached handle-backed triggers read from. Both the real `MenuStore` and the
	* inert fallback store satisfy it, so a trigger can read from whichever store the handle currently
	* exposes. Narrowed to the members a trigger actually uses — the trigger-data members plus `setOpen`
	* (called by the focus guards) — so the exposed surface can't bypass the open-change pipeline; on
	* the detached fallback store every one of these mutations is a no-op.
	*/
	var MenuStore = class extends ReactStore {
		constructor(initialState, floatingId, nested = false) {
			const triggerElements = new PopupTriggerMap();
			const state = createInitialState(triggerElements, floatingId, nested, initialState);
			super(state, createInitialContext(triggerElements), selectors);
			this.observe("parent", (parent) => {
				if (parent.type === "menu") this.context.allowMouseUpTriggerRef = parent.store.context.allowMouseUpTriggerRef;
				else if (parent.type !== void 0) this.context.allowMouseUpTriggerRef = parent.context.allowMouseUpTriggerRef;
			});
		}
		/**
		* Propagates changes of the parent menu's shared tree state to this store's subscribers.
		* The owning `Menu.Root` calls it from an effect so the parent store subscription is released
		* when the submenu unmounts.
		* @returns A function that removes the parent store subscription.
		*/
		subscribeToParentMenu() {
			const parent = this.state.parent;
			if (parent.type !== "menu") return;
			let rootId = parent.store.select("rootId");
			let floatingTreeRoot = parent.store.select("floatingTreeRoot");
			let keyboardEventRelay = parent.store.select("keyboardEventRelay");
			return parent.store.subscribe(() => {
				const nextRootId = parent.store.select("rootId");
				const nextFloatingTreeRoot = parent.store.select("floatingTreeRoot");
				const nextKeyboardEventRelay = parent.store.select("keyboardEventRelay");
				if (rootId === nextRootId && floatingTreeRoot === nextFloatingTreeRoot && keyboardEventRelay === nextKeyboardEventRelay) return;
				rootId = nextRootId;
				floatingTreeRoot = nextFloatingTreeRoot;
				keyboardEventRelay = nextKeyboardEventRelay;
				this.notifyAll();
			});
		}
		setOpen(open, eventDetails) {
			this.state.floatingRootContext.context.events.emit("setOpen", {
				open,
				eventDetails
			});
		}
		setActiveIndex(activeIndex, reason, event) {
			if (this.state.activeIndex !== activeIndex) {
				const isWriteBack = (activeIndex === null ? void 0 : this.context.itemDomElements.current[activeIndex]) === this.context.reportedItem;
				this.context.highlightReason = isWriteBack ? "none" : reason;
				this.context.highlightEvent = isWriteBack ? void 0 : event;
			}
			this.set("activeIndex", activeIndex);
		}
		highlightItem(element, reason, event) {
			const index = this.context.itemDomElements.current.indexOf(element);
			if (index > -1) this.setActiveIndex(index, reason, event);
		}
	};
	function createInitialContext(triggerElements) {
		return {
			positionerRef: /*#__PURE__*/ react.createRef(),
			popupRef: /*#__PURE__*/ react.createRef(),
			typingRef: { current: false },
			itemDomElements: { current: [] },
			itemLabels: { current: [] },
			highlightReason: "none",
			highlightEvent: void 0,
			reportedItem: void 0,
			allowMouseUpTriggerRef: { current: false },
			virtualFocusRef: void 0,
			triggerFocusTargetRef: /*#__PURE__*/ react.createRef(),
			beforeTriggerFocusGuardRef: /*#__PURE__*/ react.createRef(),
			beforeContentFocusGuardRef: /*#__PURE__*/ react.createRef(),
			onOpenChangeComplete: void 0,
			triggerElements
		};
	}
	function createInitialState(triggerElements, floatingId, nested = false, initialState) {
		return {
			...createInitialPopupStoreState(triggerElements, floatingId, nested),
			disabled: false,
			modal: true,
			openMethod: null,
			keyboardOpen: false,
			allowMouseEnter: false,
			highlightItemOnHover: true,
			parent: { type: void 0 },
			rootId: void 0,
			activeIndex: null,
			listElement: null,
			filterTriggerProps: EMPTY_OBJECT,
			inputProps: EMPTY_OBJECT,
			inputFocused: false,
			highlightedItem: void 0,
			hoverEnabled: true,
			instantType: void 0,
			openChangeReason: null,
			floatingTreeRoot: new FloatingTreeStore(),
			floatingNodeId: void 0,
			floatingParentNodeId: null,
			itemProps: EMPTY_OBJECT,
			keyboardEventRelay: void 0,
			closeDelay: 0,
			adaptiveOrigin: void 0,
			...initialState
		};
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/menu/filter-provider/MenuFilterProviderContext.mjs
/**
	* What `Menu.FilterProvider` hands to the root directly inside it: the filterable root
	* implementations (the provider is their only importer) and the filter props.
	*/
	/**
	* Non-null only directly below a provider. The root that consumes it resets it, so a plain
	* `Menu.SubmenuRoot` inside a filterable menu stays plain.
	*/
	const MenuFilterProviderContext = /*#__PURE__*/ react.createContext(null);
	MenuFilterProviderContext.displayName = "MenuFilterProviderContext";

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/menu/utils/isKeyboardOpen.mjs
/**
	* Keyboard and assistive-technology activations produce `detail === 0` clicks; mouse-gesture
	* clicks (including the synthesized drag-release click from `useMenuItemCommonProps`) carry
	* `detail >= 1`.
	*/
	function isKeyboardClick(reason, event) {
		return (reason === "trigger-press" || reason === "item-press") && event?.detail === 0;
	}
	/**
	* Whether a menu opens from the keyboard, which lands focus in the popup. Arrow keys report
	* `list-navigation`; Enter and Space dispatch a click carrying no pointer detail.
	*/
	function isKeyboardOpen(reason, event) {
		return reason === "list-navigation" || isKeyboardClick(reason, event);
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/menu/root/MenuRoot.mjs
/**
	* @internal
	*/
	const MenuRootInternal = fastComponent(function MenuRootInternal(props) {
		const { children, open: openProp, onOpenChange, onOpenChangeComplete, onItemHighlighted: onItemHighlightedProp, defaultOpen = false, disabled: disabledProp = false, modal: modalProp, loopFocus = true, orientation = "vertical", actionsRef, closeParentOnEsc = false, handle, triggerId: triggerIdProp, defaultTriggerId: defaultTriggerIdProp = null, highlightItemOnHover = true, isSubmenu = false, virtualFocus = false, virtualFocusRef, allowEscape = true, resetOnPointerLeave = true } = props;
		const contextMenuContext = useContextMenuRootContext(true);
		const parentMenuRootContext = useMenuRootContext(true);
		const menubarContext = useMenubarContext(true);
		const enclosingMenuStore = parentMenuRootContext?.store;
		const parentVirtualFocus = parentMenuRootContext?.virtualFocus ?? false;
		const parentFromContext = react.useMemo(() => {
			if (isSubmenu && enclosingMenuStore) return {
				type: "menu",
				store: enclosingMenuStore
			};
			if (menubarContext) return {
				type: "menubar",
				context: menubarContext
			};
			if (contextMenuContext && !enclosingMenuStore) return {
				type: "context-menu",
				context: contextMenuContext
			};
			return { type: void 0 };
		}, [
			contextMenuContext,
			enclosingMenuStore,
			menubarContext,
			isSubmenu
		]);
		const rootId = useBaseUiId();
		const defaultFloatingId = useBaseUiId();
		const [renderedFloatingId, setRenderedFloatingId] = react.useState(void 0);
		const floatingId = (renderedFloatingId ?? defaultFloatingId) || void 0;
		const floatingParentNodeIdFromContext = useFloatingParentNodeId();
		const parentMenuStore = parentFromContext.type === "menu" ? parentFromContext.store : void 0;
		const animateInitialOpen = (openProp ?? defaultOpen) && parentMenuStore?.state.transitionStatus === "starting";
		const seededInstantType = useRefWithInit(() => animateInitialOpen ? parentMenuStore?.state.instantType : void 0).current;
		const store = useRefWithInit(() => {
			const menuStore = new MenuStore({
				open: defaultOpen,
				openProp,
				activeTriggerId: defaultTriggerIdProp,
				triggerIdProp,
				parent: parentFromContext,
				disabled: disabledProp,
				highlightItemOnHover,
				modal: parentFromContext.type === void 0 ? modalProp : void 0,
				rootId,
				instantType: seededInstantType
			}, floatingId, floatingParentNodeIdFromContext != null);
			menuStore.context.virtualFocusRef = virtualFocusRef;
			return menuStore;
		}).current;
		store.useControlledProp("openProp", openProp);
		store.useControlledProp("triggerIdProp", triggerIdProp);
		store.useContextCallback("onOpenChangeComplete", onOpenChangeComplete);
		const floatingTreeRoot = store.useState("floatingTreeRoot");
		const floatingNodeIdFromContext = useFloatingNodeId(floatingTreeRoot);
		const open = store.useState("open");
		const activeTriggerElement = store.useState("activeTriggerElement");
		const positionerElement = store.useState("positionerElement");
		const hoverEnabled = store.useState("hoverEnabled");
		const disabled = store.useState("disabled");
		const lastOpenChangeReason = store.useState("lastOpenChangeReason");
		const parent = store.useState("parent");
		const activeIndex = store.useState("activeIndex");
		const keyboardOpen = store.useState("keyboardOpen");
		const payload = store.useState("payload");
		const floatingParentNodeId = store.useState("floatingParentNodeId");
		const openEventRef = react.useRef(null);
		const allowOutsidePressDismissalRef = react.useRef(parent.type !== "context-menu");
		const allowOutsidePressDismissalTimeout = useTimeout();
		const allowTouchToCloseRef = react.useRef(true);
		const allowTouchToCloseTimeout = useTimeout();
		const nested = floatingParentNodeId != null;
		if (parent.type !== void 0 && modalProp !== void 0) console.warn("Base UI: The `modal` prop is not supported on nested menus. It will be ignored.");
		const { openMethod, triggerProps: interactionTypeProps } = useOpenInteractionType(open);
		store.useSyncedValues({
			disabled: disabledProp,
			highlightItemOnHover,
			modal: parent.type === void 0 ? modalProp : void 0,
			openMethod,
			rootId
		});
		useImplicitActiveTrigger(store);
		const { forceUnmount, transitionStatus } = useOpenStateTransitions(open, store, () => {
			store.set("allowMouseEnter", false);
		}, animateInitialOpen);
		const runOnceAnimationsFinish = useAnimationsFinished(store.context.popupRef);
		react.useEffect(() => {
			if (seededInstantType === void 0) return;
			const clearSeededInstantType = () => {
				if (store.state.instantType === seededInstantType) store.set("instantType", void 0);
			};
			if (!open) {
				clearSeededInstantType();
				return;
			}
			if (transitionStatus !== void 0) return;
			if (store.context.popupRef.current == null) {
				clearSeededInstantType();
				return;
			}
			const abortController = new AbortController();
			runOnceAnimationsFinish(clearSeededInstantType, abortController.signal);
			return () => {
				abortController.abort();
			};
		}, [
			seededInstantType,
			open,
			transitionStatus,
			runOnceAnimationsFinish,
			store
		]);
		useIsoLayoutEffect(() => {
			if (contextMenuContext && !parentMenuRootContext) store.update({
				parent: {
					type: "context-menu",
					context: contextMenuContext
				},
				floatingNodeId: floatingNodeIdFromContext,
				floatingParentNodeId: floatingParentNodeIdFromContext
			});
			else if (parentMenuRootContext || !store.select("activeTriggerElement")) store.update({
				floatingNodeId: floatingNodeIdFromContext,
				floatingParentNodeId: floatingParentNodeIdFromContext
			});
		}, [
			contextMenuContext,
			parentMenuRootContext,
			floatingNodeIdFromContext,
			floatingParentNodeIdFromContext,
			activeTriggerElement,
			store
		]);
		react.useEffect(() => {
			if (!open) openEventRef.current = null;
			if (parent.type !== "context-menu") return;
			if (!open) {
				allowOutsidePressDismissalTimeout.clear();
				allowOutsidePressDismissalRef.current = false;
				return;
			}
			allowOutsidePressDismissalTimeout.start(500, () => {
				allowOutsidePressDismissalRef.current = true;
			});
		}, [
			allowOutsidePressDismissalTimeout,
			open,
			parent.type
		]);
		useIsoLayoutEffect(() => {
			if (!open && !hoverEnabled) store.set("hoverEnabled", true);
		}, [
			open,
			hoverEnabled,
			store
		]);
		const setOpen = useStableCallback((nextOpen, eventDetails) => {
			const reason = eventDetails.reason;
			if (!nextOpen && !store.select("open")) return;
			if (open === nextOpen && eventDetails.trigger === activeTriggerElement && lastOpenChangeReason === reason) return;
			const shouldPreventUnmountOnClose = attachPreventUnmountOnClose(eventDetails);
			if (!nextOpen && eventDetails.trigger == null) eventDetails.trigger = activeTriggerElement ?? void 0;
			onOpenChange?.(nextOpen, eventDetails);
			if (eventDetails.isCanceled) return;
			store.state.floatingRootContext.dispatchOpenChange(nextOpen, eventDetails);
			const nativeEvent = eventDetails.event;
			if (nextOpen === false && reason !== "item-press" && nativeEvent?.type === "click" && nativeEvent.pointerType === "touch" && !allowTouchToCloseRef.current) return;
			if (nextOpen && reason === "trigger-focus") {
				allowTouchToCloseRef.current = false;
				allowTouchToCloseTimeout.start(300, () => {
					allowTouchToCloseRef.current = true;
				});
			} else {
				allowTouchToCloseRef.current = true;
				allowTouchToCloseTimeout.clear();
			}
			const isDismissClose = !nextOpen && (reason === "escape-key" || reason == null);
			openEventRef.current = eventDetails.event;
			const popupOpenState = createPopupOpenState(store.state, nextOpen, eventDetails.trigger, shouldPreventUnmountOnClose());
			popupOpenState.openChangeReason = reason;
			popupOpenState.keyboardOpen = nextOpen && isKeyboardOpen(reason, nativeEvent);
			if (parent.type === "menubar" && (reason === "trigger-focus" || reason === "focus-out" || reason === "trigger-hover" || reason === "list-navigation" || reason === "sibling-open")) popupOpenState.instantType = "group";
			else if (isKeyboardClick(reason, nativeEvent)) popupOpenState.instantType = "click";
			else if (isDismissClose) popupOpenState.instantType = "dismiss";
			else popupOpenState.instantType = void 0;
			store.update(popupOpenState);
		});
		const floatingRootContext = useSyncedFloatingRootContext({
			popupStore: store,
			floatingRootContext: store.state.floatingRootContext,
			floatingId,
			nested: floatingParentNodeIdFromContext != null,
			onOpenChange: setOpen
		});
		const floatingEvents = floatingRootContext.context.events;
		useIsoLayoutEffect(() => {
			const handleSetOpenEvent = ({ open: nextOpen, eventDetails }) => setOpen(nextOpen, eventDetails);
			floatingEvents.on("setOpen", handleSetOpenEvent);
			return () => {
				floatingEvents?.off("setOpen", handleSetOpenEvent);
			};
		}, [floatingEvents, setOpen]);
		useIsoLayoutEffect(() => store.subscribeToParentMenu(), [store]);
		const handleImperativeClose = react.useCallback(() => {
			store.setOpen(false, createChangeEventDetails(imperativeAction));
		}, [store]);
		react.useImperativeHandle(actionsRef, () => ({
			unmount: forceUnmount,
			close: handleImperativeClose
		}), [forceUnmount, handleImperativeClose]);
		let ctx;
		if (parent.type === "context-menu") ctx = parent.context;
		react.useImperativeHandle(ctx?.positionerRef, () => positionerElement, [positionerElement]);
		react.useImperativeHandle(ctx?.actionsRef, () => ({ setOpen }), [setOpen]);
		const dismiss = useDismiss(floatingRootContext, {
			enabled: !disabled,
			bubbles: { escapeKey: closeParentOnEsc && parent.type === "menu" },
			outsidePress() {
				if (parent.type !== "context-menu" || openEventRef.current?.type === "contextmenu") return true;
				return allowOutsidePressDismissalRef.current;
			},
			externalTree: nested ? floatingTreeRoot : void 0
		});
		const direction = useDirection();
		const listNavigation$1 = useListNavigation(floatingRootContext, {
			enabled: !disabled,
			listRef: store.context.itemDomElements,
			activeIndex,
			virtual: virtualFocus,
			nested: parent.type === "menubar" || !virtualFocus && parent.type !== void 0,
			parentOrientation: parent.type === "menubar" ? parent.context.orientation : void 0,
			loopFocus,
			focusItemOnOpen: virtualFocus ? keyboardOpen : void 0,
			allowEscape: virtualFocus && loopFocus && allowEscape,
			orientation,
			triggerOrientation: virtualFocus ? "vertical" : orientation,
			rtl: direction === "rtl",
			disabledIndices: EMPTY_ARRAY$1,
			onNavigate(nextActiveIndex, event) {
				store.setActiveIndex(nextActiveIndex, getHighlightReason(event), event?.nativeEvent);
			},
			openOnArrowKeyDown: parent.type !== "context-menu" && !(virtualFocus && isSubmenu),
			externalTree: !virtualFocus && nested ? floatingTreeRoot : void 0,
			nestedReturnFocusRef: parentMenuStore?.context.virtualFocusRef,
			focusItemOnHover: highlightItemOnHover,
			resetOnPointerLeave
		});
		const onTyping = react.useCallback((nextTyping) => {
			store.context.typingRef.current = nextTyping;
		}, [store]);
		const typeahead = useTypeahead(floatingRootContext, {
			enabled: !disabled && !virtualFocus,
			listRef: store.context.itemLabels,
			elementsRef: store.context.itemDomElements,
			activeIndex,
			resetMs: 500,
			onMatch: (index, event) => {
				if (open && index !== activeIndex) store.setActiveIndex(index, keyboard, event.nativeEvent);
			},
			onTyping
		});
		const onItemHighlighted = useStableCallback(onItemHighlightedProp);
		const lastHighlightIndexRef = react.useRef(-1);
		const syncHighlightedItem = useStableCallback(() => {
			const index = store.state.activeIndex;
			const item = index === null ? void 0 : store.context.itemDomElements.current[index] ?? void 0;
			if (item?.isConnected === false) return;
			const itemIndex = item === void 0 ? -1 : index;
			if (lastHighlightIndexRef.current === itemIndex && store.context.reportedItem === item) return;
			lastHighlightIndexRef.current = itemIndex;
			store.context.reportedItem = item;
			if (virtualFocus) store.set("highlightedItem", item);
			const { highlightReason, highlightEvent } = store.context;
			store.context.highlightReason = none;
			store.context.highlightEvent = void 0;
			if (!onItemHighlightedProp) return;
			onItemHighlighted(item, createGenericEventDetails(highlightReason, highlightEvent, { label: item === void 0 ? void 0 : store.context.itemLabels.current[itemIndex] ?? void 0 }));
		});
		useIsoLayoutEffect(() => {
			syncHighlightedItem();
		}, [activeIndex, syncHighlightedItem]);
		const openTriggerProps = react.useMemo(() => {
			if (!virtualFocus) return listNavigation$1.reference;
			if (!listNavigation$1.trigger) return EMPTY_OBJECT;
			const { onFocus, ...rest } = listNavigation$1.trigger;
			return rest;
		}, [
			virtualFocus,
			listNavigation$1.reference,
			listNavigation$1.trigger
		]);
		store.useSyncedValue("inputProps", virtualFocus ? listNavigation$1.reference ?? EMPTY_OBJECT : EMPTY_OBJECT);
		const activeTriggerProps = react.useMemo(() => {
			const mergedProps = mergeProps(typeahead.reference, openTriggerProps, dismiss.reference, { onMouseMove() {
				store.set("allowMouseEnter", true);
			} }, interactionTypeProps);
			mergedProps["aria-haspopup"] = "menu";
			mergedProps["aria-expanded"] = open;
			return mergedProps;
		}, [
			store,
			typeahead.reference,
			openTriggerProps,
			dismiss.reference,
			interactionTypeProps,
			open
		]);
		const inactiveTriggerProps = react.useMemo(() => {
			const mergedProps = mergeProps(listNavigation$1.trigger, dismiss.trigger, interactionTypeProps);
			mergedProps["aria-haspopup"] = "menu";
			mergedProps["aria-expanded"] = false;
			return mergedProps;
		}, [
			listNavigation$1.trigger,
			dismiss.trigger,
			interactionTypeProps
		]);
		useRefWithInit(() => {
			store.update({ inactiveTriggerProps });
			return null;
		});
		const popupProps = react.useMemo(() => mergeProps(FOCUSABLE_POPUP_PROPS, {
			onMouseMove() {
				store.set("allowMouseEnter", true);
				if (parent.type === "menu") store.set("hoverEnabled", false);
			},
			onClick() {
				if (store.select("hoverEnabled")) store.set("hoverEnabled", false);
			},
			onKeyDown(event) {
				const relay = store.select("keyboardEventRelay");
				if (relay && !event.isPropagationStopped()) relay(event);
			}
		}, typeahead.floating, listNavigation$1.floating, dismiss.floating), [
			parent.type,
			store,
			typeahead.floating,
			listNavigation$1.floating,
			dismiss.floating
		]);
		const itemProps = listNavigation$1.item ?? EMPTY_OBJECT;
		usePopupInteractionProps(store, {
			floatingRootContext,
			activeTriggerProps,
			inactiveTriggerProps,
			popupProps,
			itemProps
		});
		const context = react.useMemo(() => ({
			store,
			parent: parentFromContext,
			orientation,
			loopFocus,
			allowEscape,
			defaultFloatingId,
			setRenderedFloatingId,
			virtualFocus,
			parentVirtualFocus,
			syncHighlightedItem
		}), [
			store,
			parentFromContext,
			orientation,
			loopFocus,
			allowEscape,
			defaultFloatingId,
			virtualFocus,
			parentVirtualFocus,
			syncHighlightedItem
		]);
		const renderedChildren = typeof children === "function" ? children({ payload }) : children;
		let content = /*#__PURE__*/ (0, react_jsx_runtime.jsxs)(MenuRootContext.Provider, {
			value: context,
			children: [handle && /*#__PURE__*/ (0, react_jsx_runtime.jsx)(PopupHandleAttachment, {
				handle,
				store
			}), renderedChildren]
		});
		if (parent.type === void 0 || parent.type === "context-menu") content = /*#__PURE__*/ (0, react_jsx_runtime.jsx)(FloatingTree, {
			externalTree: floatingTreeRoot,
			children: content
		});
		return content;
	});
	MenuRootInternal.displayName = "MenuRootInternal";
	function MenuRoot(props) {
		const filterProvider = react.useContext(MenuFilterProviderContext);
		if (filterProvider === null) return /*#__PURE__*/ (0, react_jsx_runtime.jsx)(MenuRootInternal, { ...props });
		const FilterRoot = filterProvider.Root;
		return /*#__PURE__*/ (0, react_jsx_runtime.jsx)(MenuFilterProviderContext.Provider, {
			value: null,
			children: /*#__PURE__*/ (0, react_jsx_runtime.jsx)(FilterRoot, {
				...filterProvider.options,
				...props
			})
		});
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/internals/composite/item/useCompositeItem.mjs
	function useCompositeItem(params = {}) {
		const { highlightItemOnHover, highlightedIndex, onHighlightedIndexChange } = useCompositeRootContext();
		const { ref, index } = useCompositeListItem(params);
		const isHighlighted = highlightedIndex === index;
		const itemRef = react.useRef(null);
		const mergedRef = useMergedRefs(ref, itemRef);
		return {
			compositeProps: {
				tabIndex: isHighlighted ? 0 : -1,
				onFocus() {
					onHighlightedIndexChange(index);
				},
				onMouseMove() {
					const item = itemRef.current;
					if (!highlightItemOnHover || !item) return;
					const disabled = item.hasAttribute("disabled") || item.ariaDisabled === "true";
					if (!isHighlighted && !disabled) item.focus();
				}
			},
			compositeRef: mergedRef,
			index
		};
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/internals/composite/item/CompositeItem.mjs
	function CompositeItem(componentProps) {
		const { render, className, style, state = EMPTY_OBJECT, props = EMPTY_ARRAY$1, refs = EMPTY_ARRAY$1, metadata, stateAttributesMapping, tag = "div", ...elementProps } = componentProps;
		const { compositeProps, compositeRef } = useCompositeItem({ metadata });
		return useRenderElement(tag, componentProps, {
			state,
			ref: [compositeRef, ...refs],
			props: [
				compositeProps,
				...props,
				elementProps
			],
			stateAttributesMapping
		});
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/menu/utils/findRootOwnerId.mjs
	function findRootOwnerId(node) {
		if (isHTMLElement(node) && node.hasAttribute("data-rootownerid")) return node.getAttribute("data-rootownerid");
		if (isLastTraversableNode(node)) return;
		return findRootOwnerId(getParentNode(node));
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/utils/popups/useTriggerFocusGuards.mjs
/**
	* Minimal store interface required by the focus guard hook.
	* Both PopoverStore and MenuStore satisfy this interface.
	*/
	/**
	* Provides focus guard handlers for popup triggers (Popover, Menu).
	*
	* When the popup is open, invisible focus guard elements are placed before and after
	* the trigger. These handlers close the popup and move focus to the appropriate
	* tabbable element when the guards receive focus (i.e. when the user tabs out).
	*/
	function useTriggerFocusGuards(store, triggerElementRef) {
		function closeAndFocus(event, direction, positionerElement) {
			const guard = event.currentTarget;
			react_dom.flushSync(() => {
				store.setOpen(false, createChangeEventDetails(focusOut, event.nativeEvent, guard));
			});
			getTabbableNearElement(guard.isConnected ? guard : triggerElementRef.current, direction, positionerElement)?.focus();
		}
		function handlePreFocusGuardFocus(event) {
			closeAndFocus(event, -1, store.select("positionerElement"));
		}
		function handleFocusTargetFocus(event) {
			const positionerElement = store.select("positionerElement");
			if (positionerElement && isOutsideEvent(event, positionerElement)) store.context.beforeContentFocusGuardRef.current?.focus();
			else closeAndFocus(event, 1, positionerElement);
		}
		return {
			handlePreFocusGuardFocus,
			handleFocusTargetFocus
		};
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/utils/useMixedToggleClickHandler.mjs
/**
	* Returns `click` and `mousedown` handlers that fix the behavior of triggers of popups that are toggled by different events.
	* For example, a button that opens a popup on mousedown and closes it on click.
	* This hook prevents the popup from closing immediately after the mouse button is released.
	*/
	function useMixedToggleClickHandler(params) {
		const { enabled = true, mouseDownAction, open } = params;
		const ignoreClickRef = react.useRef(false);
		return react.useMemo(() => {
			if (!enabled) return EMPTY_OBJECT;
			return {
				onMouseDown: (event) => {
					if (mouseDownAction === "open" && !open || mouseDownAction === "close" && open) {
						ignoreClickRef.current = true;
						ownerDocument(event.currentTarget).addEventListener("click", () => {
							ignoreClickRef.current = false;
						}, { once: true });
					}
				},
				onClick: (event) => {
					if (ignoreClickRef.current) {
						ignoreClickRef.current = false;
						event.preventBaseUIHandler();
					}
				}
			};
		}, [
			enabled,
			mouseDownAction,
			open
		]);
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/menu/trigger/MenuTrigger.mjs
/**
	* A button that opens the menu.
	* Renders a `<button>` element.
	*
	* Documentation: [Base UI Menu](https://base-ui.com/react/components/menu)
	*/
	const MenuTrigger = fastComponentRef(function MenuTrigger(componentProps, forwardedRef) {
		const { render, className, style, disabled: disabledProp = false, nativeButton = true, id: idProp, openOnHover: openOnHoverProp, delay = 100, closeDelay = 0, handle, payload, ...elementProps } = componentProps;
		const rootContext = useMenuRootContext(true);
		const store = usePopupHandleStore(handle) ?? rootContext?.store;
		if (!store) throw new Error("Base UI: <Menu.Trigger> must be either used within a <Menu.Root> component or provided with a handle.");
		const thisTriggerId = useBaseUiId(idProp);
		const isTriggerActive = store.useState("isTriggerActive", thisTriggerId);
		const floatingRootContext = store.useState("floatingRootContext");
		const isOpenedByThisTrigger = store.useState("isOpenedByTrigger", thisTriggerId);
		const controlsId = store.useState("triggerControlsId", thisTriggerId);
		const triggerElementRef = react.useRef(null);
		const parent = useMenuParent();
		const compositeRootContext = useCompositeRootContext(true);
		const floatingTreeRootFromContext = useFloatingTree();
		const floatingTreeRoot = react.useMemo(() => {
			return floatingTreeRootFromContext ?? new FloatingTreeStore();
		}, [floatingTreeRootFromContext]);
		const floatingNodeId = useFloatingNodeId(floatingTreeRoot);
		const floatingParentNodeId = useFloatingParentNodeId();
		const { registerTrigger, isMountedByThisTrigger } = useTriggerDataForwarding(thisTriggerId, triggerElementRef, store, {
			payload,
			closeDelay,
			parent,
			floatingTreeRoot,
			floatingNodeId,
			floatingParentNodeId,
			keyboardEventRelay: compositeRootContext?.relayKeyboardEvent
		});
		const isInMenubar = parent.type === "menubar";
		const rootDisabled = store.useState("disabled");
		const disabled = disabledProp || rootDisabled || isInMenubar && parent.context.disabled;
		const { getButtonProps, buttonRef } = useButton({
			disabled,
			native: nativeButton
		});
		react.useEffect(() => {
			if (!isOpenedByThisTrigger && parent.type === void 0) store.context.allowMouseUpTriggerRef.current = false;
		}, [
			store,
			isOpenedByThisTrigger,
			parent.type
		]);
		const triggerRef = react.useRef(null);
		const allowMouseUpTriggerTimeout = useTimeout();
		const handleDocumentMouseUp = useStableCallback((mouseEvent) => {
			if (!triggerRef.current) return;
			allowMouseUpTriggerTimeout.clear();
			store.context.allowMouseUpTriggerRef.current = false;
			const mouseUpTarget = mouseEvent.target;
			if (contains(triggerRef.current, mouseUpTarget) || contains(store.select("positionerElement"), mouseUpTarget) || mouseUpTarget === triggerRef.current) return;
			if (mouseUpTarget != null && findRootOwnerId(mouseUpTarget) === store.select("rootId")) return;
			if (isMouseWithinBounds(mouseEvent, triggerRef.current)) return;
			floatingTreeRoot.events.emit("close", {
				domEvent: mouseEvent,
				reason: cancelOpen
			});
		});
		react.useEffect(() => {
			const doc = ownerDocument(triggerRef.current);
			if (isOpenedByThisTrigger && store.select("lastOpenChangeReason") === "trigger-hover") {
				doc.addEventListener("mouseup", handleDocumentMouseUp, { once: true });
				return () => {
					doc.removeEventListener("mouseup", handleDocumentMouseUp);
				};
			}
		}, [
			isOpenedByThisTrigger,
			handleDocumentMouseUp,
			store
		]);
		const parentMenubarHasSubmenuOpen = isInMenubar && parent.context.hasSubmenuOpen;
		const hoverProps = useHoverReferenceInteraction(floatingRootContext, {
			enabled: (openOnHoverProp ?? parentMenubarHasSubmenuOpen) && !disabled && (!isInMenubar || parentMenubarHasSubmenuOpen && !isMountedByThisTrigger),
			handleClose: safePolygon({ blockPointerEvents: !isInMenubar }),
			mouseOnly: true,
			move: false,
			restMs: parent.type === void 0 ? delay : void 0,
			delay: { close: closeDelay },
			triggerElementRef,
			externalTree: floatingTreeRoot,
			isActiveTrigger: isTriggerActive,
			isClosing: () => store.select("transitionStatus") === "ending"
		});
		const stickIfOpen = useStickIfOpen(isOpenedByThisTrigger, store.select("lastOpenChangeReason"));
		const click = useClick(floatingRootContext, {
			enabled: !disabled,
			event: isOpenedByThisTrigger && isInMenubar ? "click" : "mousedown",
			toggle: true,
			ignoreMouse: false,
			stickIfOpen: parent.type === void 0 ? stickIfOpen : false
		});
		const focus = useFocus(floatingRootContext, { enabled: !disabled && parentMenubarHasSubmenuOpen });
		const mixedToggleHandlers = useMixedToggleClickHandler({
			open: isOpenedByThisTrigger,
			enabled: isInMenubar,
			mouseDownAction: "open"
		});
		const localInteractionProps = react.useMemo(() => mergeProps(focus.reference, click.reference), [focus.reference, click.reference]);
		const rootTriggerProps = store.useState("triggerProps", isMountedByThisTrigger);
		const filterTriggerProps = store.useState("filterTriggerProps");
		const { handlePreFocusGuardFocus, handleFocusTargetFocus } = useTriggerFocusGuards(store, triggerElementRef);
		const state = {
			disabled,
			open: isOpenedByThisTrigger
		};
		const ref = [
			triggerRef,
			forwardedRef,
			buttonRef,
			registerTrigger,
			triggerElementRef
		];
		const props = [
			localInteractionProps,
			hoverProps ?? EMPTY_OBJECT,
			rootTriggerProps,
			{
				"aria-haspopup": "menu",
				"aria-controls": controlsId,
				id: thisTriggerId,
				onMouseDown: (event) => {
					if (store.select("open")) return;
					allowMouseUpTriggerTimeout.start(200, () => {
						store.context.allowMouseUpTriggerRef.current = true;
					});
					ownerDocument(event.currentTarget).addEventListener("mouseup", handleDocumentMouseUp, { once: true });
				}
			},
			filterTriggerProps,
			isInMenubar ? { role: "menuitem" } : {},
			mixedToggleHandlers,
			elementProps,
			getButtonProps
		];
		const element = useRenderElement("button", componentProps, {
			enabled: !isInMenubar,
			stateAttributesMapping: pressableTriggerOpenStateMapping,
			state,
			ref,
			props
		});
		if (isInMenubar) return /*#__PURE__*/ (0, react_jsx_runtime.jsx)(CompositeItem, {
			tag: "button",
			render,
			className,
			style,
			state,
			refs: ref,
			props,
			stateAttributesMapping: pressableTriggerOpenStateMapping
		});
		if (isOpenedByThisTrigger) return /*#__PURE__*/ (0, react_jsx_runtime.jsxs)(react.Fragment, { children: [
			/*#__PURE__*/ (0, react_jsx_runtime.jsx)(FocusGuard, {
				ref: store.context.beforeTriggerFocusGuardRef,
				onFocus: handlePreFocusGuardFocus
			}, `${thisTriggerId}-pre-focus-guard`),
			/*#__PURE__*/ (0, react_jsx_runtime.jsx)(react.Fragment, { children: element }, thisTriggerId),
			/*#__PURE__*/ (0, react_jsx_runtime.jsx)(FocusGuard, {
				ref: store.context.triggerFocusTargetRef,
				onFocus: handleFocusTargetFocus
			}, `${thisTriggerId}-post-focus-guard`)
		] });
		return /*#__PURE__*/ (0, react_jsx_runtime.jsx)(react.Fragment, { children: element }, thisTriggerId);
	});
	MenuTrigger.displayName = "MenuTrigger";
	/**
	* Determines whether to ignore clicks after a hover-open.
	*/
	function useStickIfOpen(open, openReason) {
		const stickIfOpenTimeout = useTimeout();
		const [stickIfOpen, setStickIfOpen] = react.useState(false);
		useIsoLayoutEffect(() => {
			if (open && openReason === "trigger-hover") {
				setStickIfOpen(true);
				stickIfOpenTimeout.start(500, () => {
					setStickIfOpen(false);
				});
			} else if (!open) {
				stickIfOpenTimeout.clear();
				setStickIfOpen(false);
			}
		}, [
			open,
			openReason,
			stickIfOpenTimeout
		]);
		return stickIfOpen;
	}
	function useMenuParent() {
		const menubarContext = useMenubarContext(true);
		return react.useMemo(() => {
			if (menubarContext) return {
				type: "menubar",
				context: menubarContext
			};
			return { type: void 0 };
		}, [menubarContext]);
	}

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/direction-provider/DirectionProvider.mjs
/**
	* Enables RTL behavior for Base UI components.
	*
	* Documentation: [Base UI Direction Provider](https://base-ui.com/react/utils/direction-provider)
	*/
	const DirectionProvider$1 = function DirectionProvider(props) {
		const { direction = "ltr" } = props;
		const contextValue = react.useMemo(() => ({ direction }), [direction]);
		return /*#__PURE__*/ (0, react_jsx_runtime.jsx)(DirectionContext.Provider, {
			value: contextValue,
			children: props.children
		});
	};
	DirectionProvider$1.displayName = "DirectionProvider";

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/separator/Separator.mjs
/**
	* A separator element accessible to screen readers.
	* Renders a `<div>` element.
	*
	* Documentation: [Base UI Separator](https://base-ui.com/react/components/separator)
	*/
	const Separator$1 = /*#__PURE__*/ react.forwardRef(function SeparatorComponent(componentProps, forwardedRef) {
		const { className, render, orientation = "horizontal", style, ...elementProps } = componentProps;
		return useRenderElement("div", componentProps, {
			state: { orientation },
			ref: forwardedRef,
			props: [{
				role: "separator",
				"aria-orientation": orientation
			}, elementProps]
		});
	});
	Separator$1.displayName = "Separator";

// node_modules/.store/@base-ui/react@1.9.0-uHNeM94OdjIeOtpyYGvL0A/node_modules/@base-ui/react/use-render/useRender.mjs
/**
	* Renders a Base UI element.
	*
	* @public
	*/
	function useRender(params) {
		return useRenderElement(params.defaultTagName ?? "div", params, params);
	}

// packages/ui/build-module/spinner/spinner.mjs
	const STYLE_HASH_ATTRIBUTE$27 = "data-wp-hash";
	/**
	* Returns the shared style runtime registry.
	*
	* The registry is stored on `globalThis` so separately bundled copies of this
	* package can coordinate through the same document and style maps.
	*
	* @return The shared runtime registry.
	*/
	function getRuntime$27() {
		const globalScope = globalThis;
		if (globalScope.__wpStyleRuntime) return globalScope.__wpStyleRuntime;
		globalScope.__wpStyleRuntime = {
			documents: /* @__PURE__ */ new Map(),
			styles: /* @__PURE__ */ new Map(),
			injectedStyles: /* @__PURE__ */ new WeakMap()
		};
		if (typeof document !== "undefined") registerDocument$27(document);
		return globalScope.__wpStyleRuntime;
	}
	/**
	* Checks whether a document already contains a style tag for a hash.
	*
	* @param targetDocument Document to inspect.
	* @param hash           Stable hash for the transformed CSS.
	*
	* @return Whether the style hash already exists in the document.
	*/
	function documentContainsStyleHash$27(targetDocument, hash) {
		if (!targetDocument.head) return false;
		for (const style of targetDocument.head.querySelectorAll(`style[${STYLE_HASH_ATTRIBUTE$27}]`)) if (style.getAttribute(STYLE_HASH_ATTRIBUTE$27) === hash) return true;
		return false;
	}
	/**
	* Injects a registered style into a document, unless that document already
	* contains a style tag for the same hash.
	*
	* @param targetDocument Document to inject the style into.
	* @param hash           Stable hash for the transformed CSS.
	* @param css            CSS text to inject.
	*/
	function injectStyle$27(targetDocument, hash, css) {
		if (!targetDocument.head) return;
		const runtime = getRuntime$27();
		let injectedStyles = runtime.injectedStyles.get(targetDocument);
		if (!injectedStyles) {
			injectedStyles = /* @__PURE__ */ new Set();
			runtime.injectedStyles.set(targetDocument, injectedStyles);
		}
		if (injectedStyles.has(hash)) return;
		if (documentContainsStyleHash$27(targetDocument, hash)) {
			injectedStyles.add(hash);
			return;
		}
		const style = targetDocument.createElement("style");
		style.setAttribute(STYLE_HASH_ATTRIBUTE$27, hash);
		style.appendChild(targetDocument.createTextNode(css));
		targetDocument.head.appendChild(style);
		injectedStyles.add(hash);
	}
	/**
	* Registers a document as a style injection target.
	*
	* Existing registered styles are replayed into the document immediately.
	* Documents are reference-counted so multiple providers can safely register the
	* same document without one cleanup removing it while another registration is
	* still active.
	*
	* @param targetDocument Document to receive registered styles.
	* @return Cleanup function that unregisters this document registration.
	*/
	function registerDocument$27(targetDocument) {
		const runtime = getRuntime$27();
		runtime.documents.set(targetDocument, (runtime.documents.get(targetDocument) ?? 0) + 1);
		for (const [hash, css] of runtime.styles) injectStyle$27(targetDocument, hash, css);
		return () => {
			const count = runtime.documents.get(targetDocument);
			if (count === void 0) return;
			if (count <= 1) {
				runtime.documents.delete(targetDocument);
				return;
			}
			runtime.documents.set(targetDocument, count - 1);
		};
	}
	/**
	* Registers a style and injects it into all registered documents.
	*
	* The hash is used as the deduplication key, so calling this repeatedly with
	* the same hash will not add duplicate style tags to a document.
	* Registered styles are retained for the lifetime of the page so they can be
	* replayed into documents that are registered later.
	*
	* @param hash Stable hash for the transformed CSS.
	* @param css  CSS text to inject.
	*/
	function registerStyle$27(hash, css) {
		const runtime = getRuntime$27();
		runtime.styles.set(hash, css);
		for (const targetDocument of runtime.documents.keys()) injectStyle$27(targetDocument, hash, css);
	}
	registerStyle$27("8d3ad0fa8c", "@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc513d8c819a6f3__spinner{background-color:transparent;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:inline-block;height:var(--wpds-dimension-size-2xs,16px);opacity:1;overflow:visible;position:relative;width:var(--wpds-dimension-size-2xs,16px)}._18b112dcf48ad1fb__indicator{fill:transparent;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;transform-origin:50% 50%;@media (forced-colors:active){stroke:CanvasText}animation:_27b4a74cc694fdcd__spinner-spin 1.4s linear infinite both}@keyframes _27b4a74cc694fdcd__spinner-spin{0%{transform:rotate(0deg)}to{transform:rotate(1turn)}}}}");
	var style_module_default$25 = {
		"spinner": "_8bc513d8c819a6f3__spinner",
		"indicator": "_18b112dcf48ad1fb__indicator",
		"spinner-spin": "_27b4a74cc694fdcd__spinner-spin"
	};
	/**
	* A component used to notify users that their action is being processed.
	*/
	const Spinner = (0, _wordpress_element.forwardRef)(function UnforwardedSpinner({ className, color, style, ...props }, ref) {
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
			className: clsx(style_module_default$25.spinner, className),
			style: color === void 0 ? style : {
				...style,
				color
			},
			viewBox: "0 0 24 24",
			xmlns: "http://www.w3.org/2000/svg",
			role: "presentation",
			focusable: "false",
			...props,
			ref,
			children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
				className: style_module_default$25.indicator,
				d: "m 12 0 a 12 12 0 0 1 0 24"
			})
		});
	});

// packages/ui/build-module/button/button.mjs
	const STYLE_HASH_ATTRIBUTE$26 = "data-wp-hash";
	/**
	* Returns the shared style runtime registry.
	*
	* The registry is stored on `globalThis` so separately bundled copies of this
	* package can coordinate through the same document and style maps.
	*
	* @return The shared runtime registry.
	*/
	function getRuntime$26() {
		const globalScope = globalThis;
		if (globalScope.__wpStyleRuntime) return globalScope.__wpStyleRuntime;
		globalScope.__wpStyleRuntime = {
			documents: /* @__PURE__ */ new Map(),
			styles: /* @__PURE__ */ new Map(),
			injectedStyles: /* @__PURE__ */ new WeakMap()
		};
		if (typeof document !== "undefined") registerDocument$26(document);
		return globalScope.__wpStyleRuntime;
	}
	/**
	* Checks whether a document already contains a style tag for a hash.
	*
	* @param targetDocument Document to inspect.
	* @param hash           Stable hash for the transformed CSS.
	*
	* @return Whether the style hash already exists in the document.
	*/
	function documentContainsStyleHash$26(targetDocument, hash) {
		if (!targetDocument.head) return false;
		for (const style of targetDocument.head.querySelectorAll(`style[${STYLE_HASH_ATTRIBUTE$26}]`)) if (style.getAttribute(STYLE_HASH_ATTRIBUTE$26) === hash) return true;
		return false;
	}
	/**
	* Injects a registered style into a document, unless that document already
	* contains a style tag for the same hash.
	*
	* @param targetDocument Document to inject the style into.
	* @param hash           Stable hash for the transformed CSS.
	* @param css            CSS text to inject.
	*/
	function injectStyle$26(targetDocument, hash, css) {
		if (!targetDocument.head) return;
		const runtime = getRuntime$26();
		let injectedStyles = runtime.injectedStyles.get(targetDocument);
		if (!injectedStyles) {
			injectedStyles = /* @__PURE__ */ new Set();
			runtime.injectedStyles.set(targetDocument, injectedStyles);
		}
		if (injectedStyles.has(hash)) return;
		if (documentContainsStyleHash$26(targetDocument, hash)) {
			injectedStyles.add(hash);
			return;
		}
		const style = targetDocument.createElement("style");
		style.setAttribute(STYLE_HASH_ATTRIBUTE$26, hash);
		style.appendChild(targetDocument.createTextNode(css));
		targetDocument.head.appendChild(style);
		injectedStyles.add(hash);
	}
	/**
	* Registers a document as a style injection target.
	*
	* Existing registered styles are replayed into the document immediately.
	* Documents are reference-counted so multiple providers can safely register the
	* same document without one cleanup removing it while another registration is
	* still active.
	*
	* @param targetDocument Document to receive registered styles.
	* @return Cleanup function that unregisters this document registration.
	*/
	function registerDocument$26(targetDocument) {
		const runtime = getRuntime$26();
		runtime.documents.set(targetDocument, (runtime.documents.get(targetDocument) ?? 0) + 1);
		for (const [hash, css] of runtime.styles) injectStyle$26(targetDocument, hash, css);
		return () => {
			const count = runtime.documents.get(targetDocument);
			if (count === void 0) return;
			if (count <= 1) {
				runtime.documents.delete(targetDocument);
				return;
			}
			runtime.documents.set(targetDocument, count - 1);
		};
	}
	/**
	* Registers a style and injects it into all registered documents.
	*
	* The hash is used as the deduplication key, so calling this repeatedly with
	* the same hash will not add duplicate style tags to a document.
	* Registered styles are retained for the lifetime of the page so they can be
	* replayed into documents that are registered later.
	*
	* @param hash Stable hash for the transformed CSS.
	* @param css  CSS text to inject.
	*/
	function registerStyle$26(hash, css) {
		const runtime = getRuntime$26();
		runtime.styles.set(hash, css);
		for (const targetDocument of runtime.documents.keys()) injectStyle$26(targetDocument, hash, css);
	}
	registerStyle$26("56597e4013", "@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._1b33e44880367f47__is-unstyled,._9c4494f15d7c2fd1__button{appearance:none;padding:0}._9c4494f15d7c2fd1__button{--wp-ui-button-font-weight:var(--wpds-typography-font-weight-emphasis,600);--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand-strong,#fff);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-strong-disabled,#8b8b8b);--wp-ui-button-padding-block:var(--wpds-dimension-padding-xs,4px);--wp-ui-button-padding-inline:var(--wpds-dimension-padding-md,12px);--wp-ui-button-height:var(--wpds-dimension-size-lg,40px);--wp-ui-button-aspect-ratio:auto;--wp-ui-button-font-size:var(--wpds-typography-font-size-md,13px);--wp-ui-button-min-width:calc(4ch + var(--wp-ui-button-padding-inline)*2);--wp-ui-button-icon-margin:calc((var(--wpds-dimension-size-2xs, 16px) - var(--wpds-dimension-size-sm, 24px))/2);--wp-ui-button-border-color:var(--wp-ui-button-background-color);--wp-ui-button-border-color-active:var(--wp-ui-button-background-color-active);--wp-ui-button-border-color-disabled:var(--wp-ui-button-background-color-disabled);--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);--_gcd-button-font-size:var(--wp-ui-button-font-size);--_gcd-button-font-weight:var(--wp-ui-button-font-weight);align-items:center;aspect-ratio:var(--wp-ui-button-aspect-ratio);background-clip:border-box;background-color:var(--wp-ui-button-background-color);border-color:var(--wp-ui-button-border-color);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:1px;color:var(--wp-ui-button-foreground-color);display:inline-flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);font-size:var(--wp-ui-button-font-size);font-weight:var(--wp-ui-button-font-weight);gap:var(--wpds-dimension-gap-sm,8px);justify-content:center;line-height:var(--wpds-typography-line-height-sm,20px);max-width:100%;min-height:var(--wp-ui-button-height);min-width:var(--wp-ui-button-min-width);overflow-wrap:anywhere;padding-block:var(--wp-ui-button-padding-block);padding-inline:var(--wp-ui-button-padding-inline);position:relative;text-align:center;text-decoration:none;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}@media not (prefers-reduced-motion){transition:color .1s ease-out;*{transition:opacity .1s ease-out}}&[href]{cursor:pointer}[href]{color:inherit;text-decoration:inherit}&:not([data-disabled]):is(:hover,:active,:focus){background-color:var(--wp-ui-button-background-color-active);border-color:var(--wp-ui-button-border-color-active);color:var(--wp-ui-button-foreground-color-active)}&[data-disabled]:not(._0e4175020775cd0d__is-loading){background-color:var(--wp-ui-button-background-color-disabled);border-color:var(--wp-ui-button-border-color-disabled);color:var(--wp-ui-button-foreground-color-disabled);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText;color:GrayText}}}._69c086920836f4ec__is-small{--wp-ui-button-padding-block:0px;--wp-ui-button-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-button-height:var(--wpds-dimension-size-sm,24px)}._68f43ada43bd1757__icon{flex-shrink:0;margin:var(--wp-ui-button-icon-margin)}._004a7767d702d085__is-brand{&._5bd78ad3f3dd2f46__is-minimal,&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 84%,#000));--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-brand-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000)}}.c547d85e87174e1f__is-neutral{&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true],&._9b748346f174b159__is-solid{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-strong,#1e1e1e);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-strong-active,#2e2e2e);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral-strong,#f0f0f0);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-strong-active,#f0f0f0);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-strong-disabled,#8b8b8b)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]),&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c);--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]){--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000)}&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true]:not(._0e4175020775cd0d__is-loading){@media (forced-colors:active){background-color:Highlight;border-bottom-color:ButtonBorder;border-left-color:ButtonBorder;border-right-color:ButtonBorder;border-top-color:ButtonBorder;color:HighlightText;forced-color-adjust:none;outline-color:CanvasText;&[data-disabled]{background-color:GrayText;border-color:GrayText;color:Canvas}}}}._1b33e44880367f47__is-unstyled{background:none;border:none;min-width:unset}.a0af31f2ba898b87__is-compact{--wp-ui-button-height:var(--wpds-dimension-size-md,32px)}._0e4175020775cd0d__is-loading:not(._1b33e44880367f47__is-unstyled){color:transparent;&:not([data-disabled]):is(:hover,:active,:focus){color:transparent}@media (forced-colors:active){color:ButtonFace}>:not(._8379197ecc038a01__spinner){opacity:0}}}@layer compositions{._8379197ecc038a01__spinner{color:var(--wp-ui-button-foreground-color);height:var(--wp-ui-button-font-size);inset:0;margin:auto;pointer-events:none;position:absolute;width:var(--wp-ui-button-font-size);>*{stroke-width:2.75}@media (prefers-reduced-motion){>*{animation:none}}@media (forced-colors:active){>*{stroke:ButtonText}}}}}");
	var style_module_default$24 = {
		"button": "_9c4494f15d7c2fd1__button",
		"is-unstyled": "_1b33e44880367f47__is-unstyled",
		"is-loading": "_0e4175020775cd0d__is-loading",
		"is-small": "_69c086920836f4ec__is-small",
		"icon": "_68f43ada43bd1757__icon",
		"is-brand": "_004a7767d702d085__is-brand",
		"is-outline": "df379c8522fef856__is-outline",
		"is-minimal": "_5bd78ad3f3dd2f46__is-minimal",
		"is-neutral": "c547d85e87174e1f__is-neutral",
		"is-solid": "_9b748346f174b159__is-solid",
		"is-compact": "a0af31f2ba898b87__is-compact",
		"spinner": "_8379197ecc038a01__spinner"
	};
	registerStyle$26("37477070fb", "@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");
	var resets_module_default$6 = { "box-sizing": "ccc29f9575c4c758__box-sizing" };
	registerStyle$26("c13e206e92", "@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._0f52be5f1d4ce686__outset-ring--focus-within:focus-within,._8f922cee854f2408__outset-ring--focus-visible:focus-visible,.accedd6ae8fd878e__outset-ring--focus:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within,.c20f61b115485a7f__outset-ring--focus-except-active:focus{outline:none}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within:not(:has(:active)),.c20f61b115485a7f__outset-ring--focus-except-active:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}}}");
	var focus_module_default = {
		"outset-ring--focus": "accedd6ae8fd878e__outset-ring--focus",
		"outset-ring--focus-visible": "_8f922cee854f2408__outset-ring--focus-visible",
		"outset-ring--focus-within": "_0f52be5f1d4ce686__outset-ring--focus-within",
		"outset-ring--focus-except-active": "c20f61b115485a7f__outset-ring--focus-except-active",
		"outset-ring--focus-within-except-active": "_3ad2c88c126f2bdd__outset-ring--focus-within-except-active"
	};
	registerStyle$26("b92a7a208a", ".b09f93ca9db3975d__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._3b1f4d7ae484fd26__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}.fb17c95f73a15f65__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:\"*\";inherits:false}@property --_gcd-a-outline{syntax:\"*\";inherits:false}._9accb800c6690ecb__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._34eaa4d831dd080e__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._582c55aabf0291c9__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}.ff54babdded157be__a,.ff54babdded157be__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}.a975f2dfdaa36915__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}.b653a0298d3bb01d__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span.af98d421cd1131bd__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}");
	var global_css_defense_module_default$5 = {
		"button": "b09f93ca9db3975d__button",
		"input": "_3b1f4d7ae484fd26__input",
		"textarea": "fb17c95f73a15f65__textarea",
		"div": "_9accb800c6690ecb__div",
		"p": "_34eaa4d831dd080e__p",
		"heading": "_582c55aabf0291c9__heading",
		"a": "ff54babdded157be__a",
		"ol": "a975f2dfdaa36915__ol",
		"li": "b653a0298d3bb01d__li",
		"span": "af98d421cd1131bd__span"
	};
	/**
	* A versatile button component with multiple variants, tones, and sizes.
	*
	* See the [Usage Guidelines](https://wordpress.github.io/gutenberg/?path=/docs/design-system-components-button-usage-guidelines--docs)
	* for when to use `Button`, `IconButton`, `Link`, or `ButtonLink`.
	*/
	const Button$8 = (0, _wordpress_element.forwardRef)(function UnforwardedButton({ tone = "brand", variant = "solid", size = "default", className, focusableWhenDisabled = true, disabled, loading, loadingAnnouncement = (0, _wordpress_i18n.__)("Loading"), children, ...props }, ref) {
		const mergedClassName = clsx(global_css_defense_module_default$5.button, resets_module_default$6["box-sizing"], focus_module_default["outset-ring--focus-except-active"], variant !== "unstyled" && style_module_default$24.button, style_module_default$24[`is-${tone}`], style_module_default$24[`is-${variant}`], style_module_default$24[`is-${size}`], loading && style_module_default$24["is-loading"], className);
		(0, _wordpress_element.useEffect)(() => {
			if (loading && loadingAnnouncement) (0, _wordpress_a11y.speak)(loadingAnnouncement);
		}, [loading, loadingAnnouncement]);
		return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Button$9, {
			ref,
			className: mergedClassName,
			focusableWhenDisabled,
			disabled: disabled ?? loading,
			...props,
			children: [children, loading && variant !== "unstyled" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Spinner, { className: style_module_default$24.spinner })]
		});
	});

// packages/ui/build-module/icon/icon.mjs
/**
	* Renders an SVG icon with a 24px default size.
	*
	* ```jsx
	* import { wordpress } from '@wordpress/icons';
	*
	* <Icon icon={ wordpress } />
	* ```
	*/
	const Icon = (0, _wordpress_element.forwardRef)(function UnforwardedIcon({ icon, size = 24, style, ...restProps }, ref) {
		const mergedStyle = icon.props.style || style ? {
			...icon.props.style,
			...style
		} : void 0;
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_primitives.SVG, {
			ref,
			...icon.props,
			...restProps,
			...mergedStyle ? { style: mergedStyle } : {},
			width: size,
			height: size
		});
	});

// packages/ui/build-module/button/icon.mjs
	const STYLE_HASH_ATTRIBUTE$25 = "data-wp-hash";
	/**
	* Returns the shared style runtime registry.
	*
	* The registry is stored on `globalThis` so separately bundled copies of this
	* package can coordinate through the same document and style maps.
	*
	* @return The shared runtime registry.
	*/
	function getRuntime$25() {
		const globalScope = globalThis;
		if (globalScope.__wpStyleRuntime) return globalScope.__wpStyleRuntime;
		globalScope.__wpStyleRuntime = {
			documents: /* @__PURE__ */ new Map(),
			styles: /* @__PURE__ */ new Map(),
			injectedStyles: /* @__PURE__ */ new WeakMap()
		};
		if (typeof document !== "undefined") registerDocument$25(document);
		return globalScope.__wpStyleRuntime;
	}
	/**
	* Checks whether a document already contains a style tag for a hash.
	*
	* @param targetDocument Document to inspect.
	* @param hash           Stable hash for the transformed CSS.
	*
	* @return Whether the style hash already exists in the document.
	*/
	function documentContainsStyleHash$25(targetDocument, hash) {
		if (!targetDocument.head) return false;
		for (const style of targetDocument.head.querySelectorAll(`style[${STYLE_HASH_ATTRIBUTE$25}]`)) if (style.getAttribute(STYLE_HASH_ATTRIBUTE$25) === hash) return true;
		return false;
	}
	/**
	* Injects a registered style into a document, unless that document already
	* contains a style tag for the same hash.
	*
	* @param targetDocument Document to inject the style into.
	* @param hash           Stable hash for the transformed CSS.
	* @param css            CSS text to inject.
	*/
	function injectStyle$25(targetDocument, hash, css) {
		if (!targetDocument.head) return;
		const runtime = getRuntime$25();
		let injectedStyles = runtime.injectedStyles.get(targetDocument);
		if (!injectedStyles) {
			injectedStyles = /* @__PURE__ */ new Set();
			runtime.injectedStyles.set(targetDocument, injectedStyles);
		}
		if (injectedStyles.has(hash)) return;
		if (documentContainsStyleHash$25(targetDocument, hash)) {
			injectedStyles.add(hash);
			return;
		}
		const style = targetDocument.createElement("style");
		style.setAttribute(STYLE_HASH_ATTRIBUTE$25, hash);
		style.appendChild(targetDocument.createTextNode(css));
		targetDocument.head.appendChild(style);
		injectedStyles.add(hash);
	}
	/**
	* Registers a document as a style injection target.
	*
	* Existing registered styles are replayed into the document immediately.
	* Documents are reference-counted so multiple providers can safely register the
	* same document without one cleanup removing it while another registration is
	* still active.
	*
	* @param targetDocument Document to receive registered styles.
	* @return Cleanup function that unregisters this document registration.
	*/
	function registerDocument$25(targetDocument) {
		const runtime = getRuntime$25();
		runtime.documents.set(targetDocument, (runtime.documents.get(targetDocument) ?? 0) + 1);
		for (const [hash, css] of runtime.styles) injectStyle$25(targetDocument, hash, css);
		return () => {
			const count = runtime.documents.get(targetDocument);
			if (count === void 0) return;
			if (count <= 1) {
				runtime.documents.delete(targetDocument);
				return;
			}
			runtime.documents.set(targetDocument, count - 1);
		};
	}
	/**
	* Registers a style and injects it into all registered documents.
	*
	* The hash is used as the deduplication key, so calling this repeatedly with
	* the same hash will not add duplicate style tags to a document.
	* Registered styles are retained for the lifetime of the page so they can be
	* replayed into documents that are registered later.
	*
	* @param hash Stable hash for the transformed CSS.
	* @param css  CSS text to inject.
	*/
	function registerStyle$25(hash, css) {
		const runtime = getRuntime$25();
		runtime.styles.set(hash, css);
		for (const targetDocument of runtime.documents.keys()) injectStyle$25(targetDocument, hash, css);
	}
	registerStyle$25("56597e4013", "@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._1b33e44880367f47__is-unstyled,._9c4494f15d7c2fd1__button{appearance:none;padding:0}._9c4494f15d7c2fd1__button{--wp-ui-button-font-weight:var(--wpds-typography-font-weight-emphasis,600);--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand-strong,#fff);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-strong-disabled,#8b8b8b);--wp-ui-button-padding-block:var(--wpds-dimension-padding-xs,4px);--wp-ui-button-padding-inline:var(--wpds-dimension-padding-md,12px);--wp-ui-button-height:var(--wpds-dimension-size-lg,40px);--wp-ui-button-aspect-ratio:auto;--wp-ui-button-font-size:var(--wpds-typography-font-size-md,13px);--wp-ui-button-min-width:calc(4ch + var(--wp-ui-button-padding-inline)*2);--wp-ui-button-icon-margin:calc((var(--wpds-dimension-size-2xs, 16px) - var(--wpds-dimension-size-sm, 24px))/2);--wp-ui-button-border-color:var(--wp-ui-button-background-color);--wp-ui-button-border-color-active:var(--wp-ui-button-background-color-active);--wp-ui-button-border-color-disabled:var(--wp-ui-button-background-color-disabled);--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);--_gcd-button-font-size:var(--wp-ui-button-font-size);--_gcd-button-font-weight:var(--wp-ui-button-font-weight);align-items:center;aspect-ratio:var(--wp-ui-button-aspect-ratio);background-clip:border-box;background-color:var(--wp-ui-button-background-color);border-color:var(--wp-ui-button-border-color);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:1px;color:var(--wp-ui-button-foreground-color);display:inline-flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);font-size:var(--wp-ui-button-font-size);font-weight:var(--wp-ui-button-font-weight);gap:var(--wpds-dimension-gap-sm,8px);justify-content:center;line-height:var(--wpds-typography-line-height-sm,20px);max-width:100%;min-height:var(--wp-ui-button-height);min-width:var(--wp-ui-button-min-width);overflow-wrap:anywhere;padding-block:var(--wp-ui-button-padding-block);padding-inline:var(--wp-ui-button-padding-inline);position:relative;text-align:center;text-decoration:none;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}@media not (prefers-reduced-motion){transition:color .1s ease-out;*{transition:opacity .1s ease-out}}&[href]{cursor:pointer}[href]{color:inherit;text-decoration:inherit}&:not([data-disabled]):is(:hover,:active,:focus){background-color:var(--wp-ui-button-background-color-active);border-color:var(--wp-ui-button-border-color-active);color:var(--wp-ui-button-foreground-color-active)}&[data-disabled]:not(._0e4175020775cd0d__is-loading){background-color:var(--wp-ui-button-background-color-disabled);border-color:var(--wp-ui-button-border-color-disabled);color:var(--wp-ui-button-foreground-color-disabled);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText;color:GrayText}}}._69c086920836f4ec__is-small{--wp-ui-button-padding-block:0px;--wp-ui-button-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-button-height:var(--wpds-dimension-size-sm,24px)}._68f43ada43bd1757__icon{flex-shrink:0;margin:var(--wp-ui-button-icon-margin)}._004a7767d702d085__is-brand{&._5bd78ad3f3dd2f46__is-minimal,&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 84%,#000));--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-brand-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000)}}.c547d85e87174e1f__is-neutral{&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true],&._9b748346f174b159__is-solid{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-strong,#1e1e1e);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-strong-active,#2e2e2e);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral-strong,#f0f0f0);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-strong-active,#f0f0f0);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-strong-disabled,#8b8b8b)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]),&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c);--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]){--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000)}&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true]:not(._0e4175020775cd0d__is-loading){@media (forced-colors:active){background-color:Highlight;border-bottom-color:ButtonBorder;border-left-color:ButtonBorder;border-right-color:ButtonBorder;border-top-color:ButtonBorder;color:HighlightText;forced-color-adjust:none;outline-color:CanvasText;&[data-disabled]{background-color:GrayText;border-color:GrayText;color:Canvas}}}}._1b33e44880367f47__is-unstyled{background:none;border:none;min-width:unset}.a0af31f2ba898b87__is-compact{--wp-ui-button-height:var(--wpds-dimension-size-md,32px)}._0e4175020775cd0d__is-loading:not(._1b33e44880367f47__is-unstyled){color:transparent;&:not([data-disabled]):is(:hover,:active,:focus){color:transparent}@media (forced-colors:active){color:ButtonFace}>:not(._8379197ecc038a01__spinner){opacity:0}}}@layer compositions{._8379197ecc038a01__spinner{color:var(--wp-ui-button-foreground-color);height:var(--wp-ui-button-font-size);inset:0;margin:auto;pointer-events:none;position:absolute;width:var(--wp-ui-button-font-size);>*{stroke-width:2.75}@media (prefers-reduced-motion){>*{animation:none}}@media (forced-colors:active){>*{stroke:ButtonText}}}}}");
	var style_module_default$23 = {
		"button": "_9c4494f15d7c2fd1__button",
		"is-unstyled": "_1b33e44880367f47__is-unstyled",
		"is-loading": "_0e4175020775cd0d__is-loading",
		"is-small": "_69c086920836f4ec__is-small",
		"icon": "_68f43ada43bd1757__icon",
		"is-brand": "_004a7767d702d085__is-brand",
		"is-outline": "df379c8522fef856__is-outline",
		"is-minimal": "_5bd78ad3f3dd2f46__is-minimal",
		"is-neutral": "c547d85e87174e1f__is-neutral",
		"is-solid": "_9b748346f174b159__is-solid",
		"is-compact": "a0af31f2ba898b87__is-compact",
		"spinner": "_8379197ecc038a01__spinner"
	};
	const ButtonIcon = (0, _wordpress_element.forwardRef)(function UnforwardedButtonIcon({ className, icon, ...props }, ref) {
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, {
			ref,
			icon,
			className: clsx(style_module_default$23.icon, className),
			size: 24,
			...props
		});
	});

// packages/ui/build-module/button/index.mjs
	ButtonIcon.displayName = "Button.Icon";
	/**
	* A versatile button component with multiple variants, tones, and sizes.
	*
	* See the [Usage Guidelines](https://wordpress.github.io/gutenberg/?path=/docs/design-system-components-button-usage-guidelines--docs)
	* for when to use `Button`, `IconButton`, `Link`, or `ButtonLink`.
	*/
	const Button$7 = Object.assign(Button$8, { 
	/**
	* An icon component specifically designed to work well when rendered inside
	* a `Button` component.
	*/
Icon: ButtonIcon });

// packages/ui/build-module/menu/context.mjs
	const MenuContext = (0, _wordpress_element.createContext)({ isSubmenu: false });
	const useMenuContext = () => (0, _wordpress_element.useContext)(MenuContext);
	const MenuGroupContext = (0, _wordpress_element.createContext)(null);
	const useMenuGroupContext = () => (0, _wordpress_element.useContext)(MenuGroupContext);
	const MenuItemContentContext = (0, _wordpress_element.createContext)(null);
	const useMenuItemContentContext = () => (0, _wordpress_element.useContext)(MenuItemContentContext);

// packages/ui/build-module/visually-hidden/visually-hidden.mjs
	const STYLE_HASH_ATTRIBUTE$24 = "data-wp-hash";
	/**
	* Returns the shared style runtime registry.
	*
	* The registry is stored on `globalThis` so separately bundled copies of this
	* package can coordinate through the same document and style maps.
	*
	* @return The shared runtime registry.
	*/
	function getRuntime$24() {
		const globalScope = globalThis;
		if (globalScope.__wpStyleRuntime) return globalScope.__wpStyleRuntime;
		globalScope.__wpStyleRuntime = {
			documents: /* @__PURE__ */ new Map(),
			styles: /* @__PURE__ */ new Map(),
			injectedStyles: /* @__PURE__ */ new WeakMap()
		};
		if (typeof document !== "undefined") registerDocument$24(document);
		return globalScope.__wpStyleRuntime;
	}
	/**
	* Checks whether a document already contains a style tag for a hash.
	*
	* @param targetDocument Document to inspect.
	* @param hash           Stable hash for the transformed CSS.
	*
	* @return Whether the style hash already exists in the document.
	*/
	function documentContainsStyleHash$24(targetDocument, hash) {
		if (!targetDocument.head) return false;
		for (const style of targetDocument.head.querySelectorAll(`style[${STYLE_HASH_ATTRIBUTE$24}]`)) if (style.getAttribute(STYLE_HASH_ATTRIBUTE$24) === hash) return true;
		return false;
	}
	/**
	* Injects a registered style into a document, unless that document already
	* contains a style tag for the same hash.
	*
	* @param targetDocument Document to inject the style into.
	* @param hash           Stable hash for the transformed CSS.
	* @param css            CSS text to inject.
	*/
	function injectStyle$24(targetDocument, hash, css) {
		if (!targetDocument.head) return;
		const runtime = getRuntime$24();
		let injectedStyles = runtime.injectedStyles.get(targetDocument);
		if (!injectedStyles) {
			injectedStyles = /* @__PURE__ */ new Set();
			runtime.injectedStyles.set(targetDocument, injectedStyles);
		}
		if (injectedStyles.has(hash)) return;
		if (documentContainsStyleHash$24(targetDocument, hash)) {
			injectedStyles.add(hash);
			return;
		}
		const style = targetDocument.createElement("style");
		style.setAttribute(STYLE_HASH_ATTRIBUTE$24, hash);
		style.appendChild(targetDocument.createTextNode(css));
		targetDocument.head.appendChild(style);
		injectedStyles.add(hash);
	}
	/**
	* Registers a document as a style injection target.
	*
	* Existing registered styles are replayed into the document immediately.
	* Documents are reference-counted so multiple providers can safely register the
	* same document without one cleanup removing it while another registration is
	* still active.
	*
	* @param targetDocument Document to receive registered styles.
	* @return Cleanup function that unregisters this document registration.
	*/
	function registerDocument$24(targetDocument) {
		const runtime = getRuntime$24();
		runtime.documents.set(targetDocument, (runtime.documents.get(targetDocument) ?? 0) + 1);
		for (const [hash, css] of runtime.styles) injectStyle$24(targetDocument, hash, css);
		return () => {
			const count = runtime.documents.get(targetDocument);
			if (count === void 0) return;
			if (count <= 1) {
				runtime.documents.delete(targetDocument);
				return;
			}
			runtime.documents.set(targetDocument, count - 1);
		};
	}
	/**
	* Registers a style and injects it into all registered documents.
	*
	* The hash is used as the deduplication key, so calling this repeatedly with
	* the same hash will not add duplicate style tags to a document.
	* Registered styles are retained for the lifetime of the page so they can be
	* replayed into documents that are registered later.
	*
	* @param hash Stable hash for the transformed CSS.
	* @param css  CSS text to inject.
	*/
	function registerStyle$24(hash, css) {
		const runtime = getRuntime$24();
		runtime.styles.set(hash, css);
		for (const targetDocument of runtime.documents.keys()) injectStyle$24(targetDocument, hash, css);
	}
	registerStyle$24("7caae29f9e", ".e2c3cbe6ada7d785__visually-hidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;overflow-wrap:normal;padding:0;position:absolute;width:1px;word-break:normal}");
	var style_module_default$22 = { "visually-hidden": "e2c3cbe6ada7d785__visually-hidden" };
	/**
	* Visually hides content while keeping it accessible to screen readers.
	* Useful when providing context that's only meaningful to assistive technology.
	*
	* Renders a `<div>` by default. Use the `render` prop to swap the
	* underlying element while preserving the visually-hidden behavior.
	*
	* When composing with another component that uses the `render` prop
	* pattern, keep `VisuallyHidden` as the **host** (outer component) and
	* pass the other component via `render`. This keeps the other
	* component's HTML element and semantics intact, while `VisuallyHidden`
	* only adds its hiding styles:
	*
	* ```jsx
	* // OtherComponent keeps its semantic element (e.g. <h2>).
	* <VisuallyHidden render={ <OtherComponent /> }>
	*   Accessible text
	* </VisuallyHidden>
	* ```
	*/
	const VisuallyHidden = (0, _wordpress_element.forwardRef)(function UnforwardedVisuallyHidden({ render, ...restProps }, ref) {
		return useRender({
			render,
			ref,
			props: mergeProps({ className: style_module_default$22["visually-hidden"] }, restProps, { "data-visually-hidden": "" })
		});
	});

// packages/ui/build-module/utils/keyboard-shortcut.mjs
/**
	* Returns shortcut accessibility metadata for an interactive element.
	*
	* Render `KeyboardShortcutDescription` with the returned `descriptionId` when
	* a shortcut is provided.
	*/
	function useKeyboardShortcutProps({ "aria-describedby": ariaDescribedBy, "aria-keyshortcuts": ariaKeyShortcuts, shortcut }) {
		const generatedDescriptionId = (0, _wordpress_element.useId)();
		const descriptionId = shortcut ? generatedDescriptionId : void 0;
		return {
			descriptionId,
			targetProps: {
				"aria-describedby": [ariaDescribedBy, descriptionId].filter(Boolean).join(" ") || void 0,
				"aria-keyshortcuts": shortcut?.ariaKeyShortcut ?? ariaKeyShortcuts
			}
		};
	}
	/**
	* Renders a localized, visually hidden description for a keyboard shortcut.
	*/
	const KeyboardShortcutDescription = (0, _wordpress_element.forwardRef)(function UnforwardedKeyboardShortcutDescription({ descriptionId, shortcut }, ref) {
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(VisuallyHidden, {
			id: descriptionId,
			"aria-hidden": "true",
			render: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { ref }),
			children: (0, _wordpress_i18n.sprintf)(
				/** translators: %s: keyboard shortcut. */
				(0, _wordpress_i18n.__)("Keyboard shortcut: %s"),
				shortcut.label ?? shortcut.ariaKeyShortcut
			)
		});
	});
	/**
	* Renders a visual keyboard shortcut while hiding it from assistive
	* technology.
	*/
	const KeyboardShortcutDisplay = (0, _wordpress_element.forwardRef)(function UnforwardedKeyboardShortcutDisplay({ className, shortcut }, ref) {
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
			ref,
			"aria-hidden": "true",
			className,
			dir: "ltr",
			children: shortcut.displayShortcut
		});
	});

// packages/ui/build-module/utils/item-popup/item-content.mjs
	function parseItemContent(children, { Label, Description, validationMessage }) {
		const [label, ...descriptions] = _wordpress_element.Children.toArray(children);
		const hasLabel = (0, _wordpress_element.isValidElement)(label) && label.type === Label;
		const descriptionElements = descriptions.filter((description) => (0, _wordpress_element.isValidElement)(description) && description.type === Description);
		if (!hasLabel || descriptionElements.length !== descriptions.length) throw new Error(validationMessage);
		return {
			descriptionIds: descriptionElements.map((description) => description.props.id),
			hasLabel,
			labelId: hasLabel ? label.props.id : void 0
		};
	}
	function useItemContent$1(children, components, { "aria-describedby": ariaDescribedBy, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy } = {}) {
		const generatedLabelId = (0, _wordpress_element.useId)();
		const generatedDescriptionId = (0, _wordpress_element.useId)();
		const { descriptionIds, hasLabel, labelId } = parseItemContent(children, components);
		const resolvedLabelId = hasLabel ? labelId ?? generatedLabelId : void 0;
		const resolvedDescriptionIds = descriptionIds.map((descriptionId, index) => descriptionId ?? `${generatedDescriptionId}-${index}`);
		const itemDescribedBy = Array.from(/* @__PURE__ */ new Set([...ariaDescribedBy?.split(/\s+/).filter(Boolean) ?? [], ...resolvedDescriptionIds])).join(" ");
		let descriptionIndex = 0;
		const { Label, Description, descriptionValidationToken } = components;
		return {
			contentChildren: _wordpress_element.Children.map(children, (child) => {
				if (!(0, _wordpress_element.isValidElement)(child)) return child;
				if (child.type === Label) return child.props.id === resolvedLabelId ? child : (0, _wordpress_element.cloneElement)(child, { id: resolvedLabelId });
				if (child.type !== Description) return child;
				const descriptionId = resolvedDescriptionIds[descriptionIndex++];
				if (!descriptionValidationToken && child.props.id === descriptionId) return child;
				return (0, _wordpress_element.cloneElement)(child, {
					id: descriptionId,
					...descriptionValidationToken && { validationToken: descriptionValidationToken }
				});
			}),
			resolvedLabelId,
			itemAriaProps: {
				"aria-describedby": itemDescribedBy || void 0,
				"aria-label": ariaLabel,
				"aria-labelledby": ariaLabelledBy ?? (ariaLabel ? void 0 : resolvedLabelId)
			}
		};
	}

// packages/ui/build-module/text/text.mjs
	const STYLE_HASH_ATTRIBUTE$23 = "data-wp-hash";
	/**
	* Returns the shared style runtime registry.
	*
	* The registry is stored on `globalThis` so separately bundled copies of this
	* package can coordinate through the same document and style maps.
	*
	* @return The shared runtime registry.
	*/
	function getRuntime$23() {
		const globalScope = globalThis;
		if (globalScope.__wpStyleRuntime) return globalScope.__wpStyleRuntime;
		globalScope.__wpStyleRuntime = {
			documents: /* @__PURE__ */ new Map(),
			styles: /* @__PURE__ */ new Map(),
			injectedStyles: /* @__PURE__ */ new WeakMap()
		};
		if (typeof document !== "undefined") registerDocument$23(document);
		return globalScope.__wpStyleRuntime;
	}
	/**
	* Checks whether a document already contains a style tag for a hash.
	*
	* @param targetDocument Document to inspect.
	* @param hash           Stable hash for the transformed CSS.
	*
	* @return Whether the style hash already exists in the document.
	*/
	function documentContainsStyleHash$23(targetDocument, hash) {
		if (!targetDocument.head) return false;
		for (const style of targetDocument.head.querySelectorAll(`style[${STYLE_HASH_ATTRIBUTE$23}]`)) if (style.getAttribute(STYLE_HASH_ATTRIBUTE$23) === hash) return true;
		return false;
	}
	/**
	* Injects a registered style into a document, unless that document already
	* contains a style tag for the same hash.
	*
	* @param targetDocument Document to inject the style into.
	* @param hash           Stable hash for the transformed CSS.
	* @param css            CSS text to inject.
	*/
	function injectStyle$23(targetDocument, hash, css) {
		if (!targetDocument.head) return;
		const runtime = getRuntime$23();
		let injectedStyles = runtime.injectedStyles.get(targetDocument);
		if (!injectedStyles) {
			injectedStyles = /* @__PURE__ */ new Set();
			runtime.injectedStyles.set(targetDocument, injectedStyles);
		}
		if (injectedStyles.has(hash)) return;
		if (documentContainsStyleHash$23(targetDocument, hash)) {
			injectedStyles.add(hash);
			return;
		}
		const style = targetDocument.createElement("style");
		style.setAttribute(STYLE_HASH_ATTRIBUTE$23, hash);
		style.appendChild(targetDocument.createTextNode(css));
		targetDocument.head.appendChild(style);
		injectedStyles.add(hash);
	}
	/**
	* Registers a document as a style injection target.
	*
	* Existing registered styles are replayed into the document immediately.
	* Documents are reference-counted so multiple providers can safely register the
	* same document without one cleanup removing it while another registration is
	* still active.
	*
	* @param targetDocument Document to receive registered styles.
	* @return Cleanup function that unregisters this document registration.
	*/
	function registerDocument$23(targetDocument) {
		const runtime = getRuntime$23();
		runtime.documents.set(targetDocument, (runtime.documents.get(targetDocument) ?? 0) + 1);
		for (const [hash, css] of runtime.styles) injectStyle$23(targetDocument, hash, css);
		return () => {
			const count = runtime.documents.get(targetDocument);
			if (count === void 0) return;
			if (count <= 1) {
				runtime.documents.delete(targetDocument);
				return;
			}
			runtime.documents.set(targetDocument, count - 1);
		};
	}
	/**
	* Registers a style and injects it into all registered documents.
	*
	* The hash is used as the deduplication key, so calling this repeatedly with
	* the same hash will not add duplicate style tags to a document.
	* Registered styles are retained for the lifetime of the page so they can be
	* replayed into documents that are registered later.
	*
	* @param hash Stable hash for the transformed CSS.
	* @param css  CSS text to inject.
	*/
	function registerStyle$23(hash, css) {
		const runtime = getRuntime$23();
		runtime.styles.set(hash, css);
		for (const targetDocument of runtime.documents.keys()) injectStyle$23(targetDocument, hash, css);
	}
	registerStyle$23("f1111e65b4", "@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._071bdd99bfd7971d__text{--_gcd-heading-font-size:var(--_wp-ui-text-font-size);--_gcd-heading-font-weight:var(--_wp-ui-text-font-weight);--_gcd-p-font-size:var(--_wp-ui-text-font-size);--_gcd-p-line-height:var(--_wp-ui-text-line-height);text-wrap:pretty;font-family:var(--_wp-ui-text-font-family);font-size:var(--_wp-ui-text-font-size);font-weight:var(--_wp-ui-text-font-weight);line-height:var(--_wp-ui-text-line-height);margin:0}._044639169be0ddc8__heading-2xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-2xl,32px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-2xl,40px)}._6d09f119bc9d4082__heading-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._91d66fab1e491589__heading-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.fa45095e6c448022__heading-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}._8005563893523539__heading-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xs,11px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px);text-transform:uppercase}._304c298de3ee1214__body-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xl,32px)}._739e6a8e329f4d6a__body-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._330441fcf3fa3e88__body-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.cf8040c939c453ff__body-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-sm,12px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px)}}}");
	var style_module_default$21 = {
		"text": "_071bdd99bfd7971d__text",
		"heading-2xl": "_044639169be0ddc8__heading-2xl",
		"heading-xl": "_6d09f119bc9d4082__heading-xl",
		"heading-lg": "_91d66fab1e491589__heading-lg",
		"heading-md": "fa45095e6c448022__heading-md",
		"heading-sm": "_8005563893523539__heading-sm",
		"body-xl": "_304c298de3ee1214__body-xl",
		"body-lg": "_739e6a8e329f4d6a__body-lg",
		"body-md": "_330441fcf3fa3e88__body-md",
		"body-sm": "cf8040c939c453ff__body-sm"
	};
	registerStyle$23("b92a7a208a", ".b09f93ca9db3975d__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._3b1f4d7ae484fd26__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}.fb17c95f73a15f65__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:\"*\";inherits:false}@property --_gcd-a-outline{syntax:\"*\";inherits:false}._9accb800c6690ecb__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._34eaa4d831dd080e__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._582c55aabf0291c9__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}.ff54babdded157be__a,.ff54babdded157be__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}.a975f2dfdaa36915__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}.b653a0298d3bb01d__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span.af98d421cd1131bd__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}");
	var global_css_defense_module_default$4 = {
		"button": "b09f93ca9db3975d__button",
		"input": "_3b1f4d7ae484fd26__input",
		"textarea": "fb17c95f73a15f65__textarea",
		"div": "_9accb800c6690ecb__div",
		"p": "_34eaa4d831dd080e__p",
		"heading": "_582c55aabf0291c9__heading",
		"a": "ff54babdded157be__a",
		"ol": "a975f2dfdaa36915__ol",
		"li": "b653a0298d3bb01d__li",
		"span": "af98d421cd1131bd__span"
	};
	/**
	* A text component for rendering content with predefined typographic variants.
	* Built on design tokens for consistent typography across the UI.
	*/
	const Text = (0, _wordpress_element.forwardRef)(function UnforwardedText({ variant = "body-md", render, className, ...props }, ref) {
		return useRender({
			render,
			defaultTagName: "span",
			ref,
			props: mergeProps(props, { className: clsx(style_module_default$21.text, global_css_defense_module_default$4.heading, global_css_defense_module_default$4.p, style_module_default$21[variant], className) })
		});
	});

// packages/ui/build-module/menu/item-description.mjs
	const STYLE_HASH_ATTRIBUTE$22 = "data-wp-hash";
	/**
	* Returns the shared style runtime registry.
	*
	* The registry is stored on `globalThis` so separately bundled copies of this
	* package can coordinate through the same document and style maps.
	*
	* @return The shared runtime registry.
	*/
	function getRuntime$22() {
		const globalScope = globalThis;
		if (globalScope.__wpStyleRuntime) return globalScope.__wpStyleRuntime;
		globalScope.__wpStyleRuntime = {
			documents: /* @__PURE__ */ new Map(),
			styles: /* @__PURE__ */ new Map(),
			injectedStyles: /* @__PURE__ */ new WeakMap()
		};
		if (typeof document !== "undefined") registerDocument$22(document);
		return globalScope.__wpStyleRuntime;
	}
	/**
	* Checks whether a document already contains a style tag for a hash.
	*
	* @param targetDocument Document to inspect.
	* @param hash           Stable hash for the transformed CSS.
	*
	* @return Whether the style hash already exists in the document.
	*/
	function documentContainsStyleHash$22(targetDocument, hash) {
		if (!targetDocument.head) return false;
		for (const style of targetDocument.head.querySelectorAll(`style[${STYLE_HASH_ATTRIBUTE$22}]`)) if (style.getAttribute(STYLE_HASH_ATTRIBUTE$22) === hash) return true;
		return false;
	}
	/**
	* Injects a registered style into a document, unless that document already
	* contains a style tag for the same hash.
	*
	* @param targetDocument Document to inject the style into.
	* @param hash           Stable hash for the transformed CSS.
	* @param css            CSS text to inject.
	*/
	function injectStyle$22(targetDocument, hash, css) {
		if (!targetDocument.head) return;
		const runtime = getRuntime$22();
		let injectedStyles = runtime.injectedStyles.get(targetDocument);
		if (!injectedStyles) {
			injectedStyles = /* @__PURE__ */ new Set();
			runtime.injectedStyles.set(targetDocument, injectedStyles);
		}
		if (injectedStyles.has(hash)) return;
		if (documentContainsStyleHash$22(targetDocument, hash)) {
			injectedStyles.add(hash);
			return;
		}
		const style = targetDocument.createElement("style");
		style.setAttribute(STYLE_HASH_ATTRIBUTE$22, hash);
		style.appendChild(targetDocument.createTextNode(css));
		targetDocument.head.appendChild(style);
		injectedStyles.add(hash);
	}
	/**
	* Registers a document as a style injection target.
	*
	* Existing registered styles are replayed into the document immediately.
	* Documents are reference-counted so multiple providers can safely register the
	* same document without one cleanup removing it while another registration is
	* still active.
	*
	* @param targetDocument Document to receive registered styles.
	* @return Cleanup function that unregisters this document registration.
	*/
	function registerDocument$22(targetDocument) {
		const runtime = getRuntime$22();
		runtime.documents.set(targetDocument, (runtime.documents.get(targetDocument) ?? 0) + 1);
		for (const [hash, css] of runtime.styles) injectStyle$22(targetDocument, hash, css);
		return () => {
			const count = runtime.documents.get(targetDocument);
			if (count === void 0) return;
			if (count <= 1) {
				runtime.documents.delete(targetDocument);
				return;
			}
			runtime.documents.set(targetDocument, count - 1);
		};
	}
	/**
	* Registers a style and injects it into all registered documents.
	*
	* The hash is used as the deduplication key, so calling this repeatedly with
	* the same hash will not add duplicate style tags to a document.
	* Registered styles are retained for the lifetime of the page so they can be
	* replayed into documents that are registered later.
	*
	* @param hash Stable hash for the transformed CSS.
	* @param css  CSS text to inject.
	*/
	function registerStyle$22(hash, css) {
		const runtime = getRuntime$22();
		runtime.styles.set(hash, css);
		for (const targetDocument of runtime.documents.keys()) injectStyle$22(targetDocument, hash, css);
	}
	registerStyle$22("eca8cf2c9c", "@charset \"UTF-8\";@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._069972d5e326bada__dropdown-motion,._66136bf671f00b1f__dropdown-motion--fade-only{--wp-ui-dropdown-slide-distance:4px;--wp-ui-dropdown-slide-duration:var(--wpds-motion-duration-md,200ms);--wp-ui-dropdown-slide-easing:var(--wpds-motion-easing-expressive,cubic-bezier(0.25,0,0,1));--wp-ui-dropdown-fade-duration:var(--wpds-motion-duration-sm,100ms);--wp-ui-dropdown-fade-easing:linear;@media not (prefers-reduced-motion){transition-duration:var(--wp-ui-dropdown-slide-duration),var(--wp-ui-dropdown-fade-duration);transition-property:transform,opacity;transition-timing-function:var(--wp-ui-dropdown-slide-easing),var(--wp-ui-dropdown-fade-easing);will-change:transform,opacity}opacity:1;&[data-instant]{transition:none}&[data-ending-style],&[data-starting-style]{opacity:0}}._069972d5e326bada__dropdown-motion{transform:translate(0);&[data-side=bottom][data-ending-style],&[data-side=bottom][data-starting-style]{transform:translateY(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=top][data-ending-style],&[data-side=top][data-starting-style]{transform:translateY(var(--wp-ui-dropdown-slide-distance))}&[data-side=left][data-ending-style],&[data-side=left][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=right][data-ending-style],&[data-side=right][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=inline-start][data-ending-style],&[data-side=inline-start][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=inline-end][data-ending-style],&[data-side=inline-end][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-start][data-ending-style],&:dir(rtl)[data-side=inline-start][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-end][data-ending-style],&:dir(rtl)[data-side=inline-end][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}}}}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.e1213f3ef6e3da3a__positioner{z-index:var(--wp-ui-menu-z-index,initial)}.cd46e66e166cbe19__popup{--wp-ui-menu-popup-padding:var(--wpds-dimension-padding-xs,4px);--wp-ui-menu-min-width:160px;--wp-ui-menu-max-width:var(--_wp-ui-item-popup-max-width,var(--available-width));--_wp-ui-menu-item-padding-inline-start:var(--wpds-dimension-padding-sm,8px);--_wp-ui-menu-item-padding-inline-end:var(--wpds-dimension-padding-sm,8px);--_wp-ui-menu-group-head-padding-base:var(--wpds-dimension-padding-sm,8px);--wp-ui-menu-group-head-padding-inline:var(--_wp-ui-menu-group-head-padding-base);--wp-ui-menu-selection-indicator-track-size:0px;--wp-ui-menu-selection-indicator-size:var(--wpds-dimension-size-2xs,16px);--wp-ui-menu-selection-indicator-gap:0px;background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-md,0 2px 3px #0000000d,0 4px 5px #0000000a,0 12px 12px #00000008,0 16px 16px #00000005);max-height:min(var(--available-height),480px,60dvh);max-width:min(var(--available-width),var(--wp-ui-menu-max-width));min-width:min(var(--available-width),var(--wp-ui-menu-min-width));outline:none;overflow-block:auto;overscroll-behavior:none;padding:var(--wp-ui-menu-popup-padding);scroll-padding:var(--wp-ui-menu-popup-padding)}.cd46e66e166cbe19__popup:has(._955d04cfa67b21cd__item-selection-indicator){--_wp-ui-menu-item-padding-inline-start:var(--wpds-dimension-padding-xs,4px);--wp-ui-menu-selection-indicator-track-size:var(--wpds-dimension-size-2xs,16px)}._8a84221d06e33c9f__list{--_wp-ui-menu-item-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--_wp-ui-menu-item-label-line-height)}._46df7e0b56cb9068__radio-group,._7062ece37a8d24ac__group,._8a84221d06e33c9f__list{--wp-ui-menu-group-prefix-gap:0px;display:grid;grid-template-columns:[item-padding-start] var(--wp-ui-menu-item-padding-inline,var(--_wp-ui-menu-item-padding-inline-start)) [selection-start] var(--wp-ui-menu-selection-indicator-track-size) [selection-end] var(--wp-ui-menu-selection-indicator-gap) [prefix-start] max-content [prefix-end] var(--wp-ui-menu-group-prefix-gap) [content-start] minmax(0,1fr) [content-end] var(--wp-ui-menu-item-padding-inline,var(--_wp-ui-menu-item-padding-inline-end)) [item-padding-end];min-width:0}._46df7e0b56cb9068__radio-group,._7062ece37a8d24ac__group{grid-column:1/-1}._46df7e0b56cb9068__radio-group:has(>._89882481a157cf79__item>._2d47a25cdef1addf__item-prefix),._7062ece37a8d24ac__group:has(>._89882481a157cf79__item>._2d47a25cdef1addf__item-prefix),._8a84221d06e33c9f__list:has(>._89882481a157cf79__item>._2d47a25cdef1addf__item-prefix){--wp-ui-menu-group-prefix-gap:var(--wpds-dimension-gap-xs,4px)}._64197a1f5dfaf53b__group-label{align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wpds-typography-line-height-xs,16px);min-height:var(--wpds-dimension-size-sm,24px);min-width:0;padding-block:var(--wpds-dimension-padding-xs,4px);text-transform:uppercase}._64197a1f5dfaf53b__group-label,._8f23904523387663__separator{grid-column:prefix-start/content-end;margin-inline:calc(var(--wp-ui-menu-group-head-padding-inline) - var(--_wp-ui-menu-group-head-padding-base))}._8f23904523387663__separator{background-color:var(--wpds-color-stroke-surface-neutral-weak,#f0f0f0);height:var(--wpds-border-width-xs,1px);margin-block:var(--wpds-dimension-gap-xs,4px)}@media (forced-colors:active){._8f23904523387663__separator{background-color:CanvasText}}._89882481a157cf79__item{--wp-ui-menu-item-height:var(--wpds-dimension-size-md,32px);--wp-ui-menu-item-padding-block:var(--wpds-dimension-padding-sm,8px);--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);align-content:center;align-items:first baseline;border-radius:var(--wpds-border-radius-sm,2px);column-gap:0;display:grid;grid-column:1/-1;grid-template-columns:[item-padding-start] var(--wp-ui-menu-item-padding-inline,var(--_wp-ui-menu-item-padding-inline-start)) [selection-start] var(--wp-ui-menu-selection-indicator-track-size) [selection-end] var(--wp-ui-menu-selection-indicator-gap) [prefix-start] max-content [prefix-end] var(--wp-ui-menu-group-prefix-gap) [content-start] minmax(0,1fr) [content-end] var(--wp-ui-menu-item-padding-inline,var(--_wp-ui-menu-item-padding-inline-end)) [item-padding-end];justify-content:stretch;min-height:var(--wp-ui-menu-item-height);min-width:0;padding-block:var(--wp-ui-menu-item-padding-block);row-gap:var(--wpds-dimension-gap-xs,4px);scroll-margin:var(--wp-ui-menu-popup-padding);text-decoration:none;user-select:none}._89882481a157cf79__item:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._89882481a157cf79__item[href]{cursor:pointer}@supports (grid-template-columns:subgrid){._89882481a157cf79__item{grid-template-columns:subgrid}}._89882481a157cf79__item[data-popup-open]:not([data-highlighted],[data-disabled],[aria-disabled=true]){background-color:var(--wpds-color-background-interactive-neutral-weak-active,#ececec)}@media (forced-colors:active){._89882481a157cf79__item[data-popup-open]:not([data-highlighted],[data-disabled],[aria-disabled=true]){--_gcd-div-outline:var(--wpds-border-width-xs,1px) solid GrayText}}._89882481a157cf79__item[data-highlighted]:not([data-disabled],[aria-disabled=true]){--_gcd-a-color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);background-color:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);outline:none}@media (forced-colors:active){._89882481a157cf79__item[data-highlighted]:not([data-disabled],[aria-disabled=true]){--_gcd-a-color:HighlightText;background-color:Highlight;color:HighlightText;forced-color-adjust:none}}._89882481a157cf79__item:is([data-disabled],[aria-disabled=true]){--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}._89882481a157cf79__item:is([data-disabled],[aria-disabled=true]):focus-visible{--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-a-outline:var(--_gcd-div-outline)}@media (forced-colors:active){._89882481a157cf79__item:is([data-disabled],[aria-disabled=true]){--_gcd-a-color:GrayText;color:GrayText}}._2d47a25cdef1addf__item-prefix,._955d04cfa67b21cd__item-selection-indicator,.ad745c3393f4fdca__item-content{grid-row:1}._2d47a25cdef1addf__item-prefix,._8028606eb25db58c__item-shortcut,._955d04cfa67b21cd__item-selection-indicator,.a8da907ad6fd910c__item-trailing,.f7479e9a031752c4__item-suffix{align-items:center;display:grid}._2d47a25cdef1addf__item-prefix:before,._8028606eb25db58c__item-shortcut:before,._955d04cfa67b21cd__item-selection-indicator:before,.a8da907ad6fd910c__item-trailing:before,.f7479e9a031752c4__item-suffix:before{content:\"​\";font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);grid-area:1/1;line-height:var(--_wp-ui-menu-item-label-line-height)}._731c3f4c24b37afc__accessory-content{align-items:center;display:flex;gap:var(--wpds-dimension-gap-xs,4px);grid-area:1/1}._955d04cfa67b21cd__item-selection-indicator{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);grid-column:selection-start/selection-end;justify-items:center;justify-self:center;margin-inline-end:var(--wpds-dimension-gap-xs,4px);pointer-events:none;position:relative;width:var(--wp-ui-menu-selection-indicator-size)}._955d04cfa67b21cd__item-selection-indicator[data-unchecked]{opacity:0}._54959f65c349221c__radio-selection-icon,._64dc78cc5d770af4__checkbox-selection-icon{grid-area:1/1}._64dc78cc5d770af4__checkbox-selection-icon{position:absolute}._54959f65c349221c__radio-selection-icon{fill:currentColor;height:var(--wpds-dimension-size-2xs,16px);width:var(--wpds-dimension-size-2xs,16px)}._2d47a25cdef1addf__item-prefix{grid-column:prefix-start/prefix-end;justify-content:center;min-width:0}.a2170b2da6c7f6ec__prefix-icon{flex-shrink:0}.ad745c3393f4fdca__item-content{align-items:first baseline;align-self:first baseline;box-sizing:border-box;display:grid;grid-column:prefix-start/content-end;grid-template-columns:[label-start] minmax(0,1fr) [label-end suffix-start] auto [suffix-end shortcut-start] auto [shortcut-end trailing-start] auto [trailing-end];min-width:0;pointer-events:none}.ad745c3393f4fdca__item-content._0261d9cdd25540c2__has-prefix{grid-column:content-start/content-end}.e9b3cbc9de50a43f__item-descriptions{align-self:start;display:flex;flex-direction:column;gap:var(--wpds-dimension-gap-xs,4px);grid-column:prefix-start/content-end;grid-row:2;min-width:0;pointer-events:none}._8ef0ddc726eef837__item-label{--_gcd-heading-color:currentColor;color:inherit;grid-column:label-start/label-end;min-width:0;overflow-wrap:anywhere}.e400f06e51151b6a__item-description{--_gcd-heading-color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);overflow-wrap:anywhere}.ad745c3393f4fdca__item-content>.f7479e9a031752c4__item-suffix{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);grid-column:suffix-start/suffix-end;margin-inline-start:var(--wpds-dimension-gap-md,12px)}.ad745c3393f4fdca__item-content>._8028606eb25db58c__item-shortcut{grid-column:shortcut-start/shortcut-end}.a8da907ad6fd910c__item-trailing,.ad745c3393f4fdca__item-content>._8028606eb25db58c__item-shortcut{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);margin-inline-start:var(--wpds-dimension-gap-md,12px)}.a8da907ad6fd910c__item-trailing{align-content:center;grid-column:trailing-start/trailing-end;height:var(--_wp-ui-menu-item-label-line-height)}._8ef0ddc726eef837__item-label+:is(.f7479e9a031752c4__item-suffix,._8028606eb25db58c__item-shortcut,.a8da907ad6fd910c__item-trailing){margin-inline-start:var(--wpds-dimension-gap-xl,24px)}._8028606eb25db58c__item-shortcut+.a8da907ad6fd910c__item-trailing{margin-inline-start:var(--wpds-dimension-gap-xs,4px)}.af0cb2a81407d830__submenu-chevron{margin-inline-end:calc(var(--wpds-dimension-gap-sm, 8px)*-1)}.af0cb2a81407d830__submenu-chevron:dir(rtl){transform:rotate(180deg)}._41a9e3ff812b9f2a__external-link-indicator{display:inline-block;font-weight:var(--wpds-typography-font-weight-default,400);line-height:1;margin-inline-start:var(--wpds-dimension-gap-xs,4px);text-decoration:none}._41a9e3ff812b9f2a__external-link-indicator:after{content:\"↗\"}._41a9e3ff812b9f2a__external-link-indicator:dir(rtl):after{content:\"↖\"}._89882481a157cf79__item:is([data-highlighted],[data-disabled],[aria-disabled=true]) ._955d04cfa67b21cd__item-selection-indicator,._89882481a157cf79__item:is([data-highlighted],[data-popup-open],[data-disabled],[aria-disabled=true]) :is(.e400f06e51151b6a__item-description,.f7479e9a031752c4__item-suffix,._8028606eb25db58c__item-shortcut,.a8da907ad6fd910c__item-trailing){--_gcd-heading-color:currentColor;color:inherit}}@layer compositions{._8ef0ddc726eef837__item-label,.e400f06e51151b6a__item-description{--_gcd-p-line-height:var(--_wp-ui-menu-item-label-line-height);line-height:var(--_wp-ui-menu-item-label-line-height)}}}");
	var style_module_default$20 = {
		"positioner": "e1213f3ef6e3da3a__positioner",
		"popup": "cd46e66e166cbe19__popup",
		"item-selection-indicator": "_955d04cfa67b21cd__item-selection-indicator",
		"is-root": "_2d74fa7f25b83675__is-root _069972d5e326bada__dropdown-motion",
		"is-submenu": "a6d422a593341b25__is-submenu _66136bf671f00b1f__dropdown-motion--fade-only",
		"list": "_8a84221d06e33c9f__list",
		"group": "_7062ece37a8d24ac__group",
		"radio-group": "_46df7e0b56cb9068__radio-group",
		"item": "_89882481a157cf79__item",
		"item-prefix": "_2d47a25cdef1addf__item-prefix",
		"group-label": "_64197a1f5dfaf53b__group-label",
		"separator": "_8f23904523387663__separator",
		"item-content": "ad745c3393f4fdca__item-content",
		"item-suffix": "f7479e9a031752c4__item-suffix",
		"item-shortcut": "_8028606eb25db58c__item-shortcut",
		"item-trailing": "a8da907ad6fd910c__item-trailing",
		"accessory-content": "_731c3f4c24b37afc__accessory-content",
		"checkbox-selection-icon": "_64dc78cc5d770af4__checkbox-selection-icon",
		"radio-selection-icon": "_54959f65c349221c__radio-selection-icon",
		"prefix-icon": "a2170b2da6c7f6ec__prefix-icon",
		"has-prefix": "_0261d9cdd25540c2__has-prefix",
		"item-descriptions": "e9b3cbc9de50a43f__item-descriptions",
		"item-label": "_8ef0ddc726eef837__item-label",
		"item-description": "e400f06e51151b6a__item-description",
		"submenu-chevron": "af0cb2a81407d830__submenu-chevron",
		"external-link-indicator": "_41a9e3ff812b9f2a__external-link-indicator"
	};
	const ITEM_DESCRIPTION_DIRECT_CHILD = Symbol();
	/**
	* Adds supporting text below a menu item label. Use it as a direct child
	* after `Menu.ItemLabel`.
	*
	* Keep labels clear on their own. Add a brief description only for essential
	* context the label cannot convey. Avoid combining a description and a prefix
	* icon in the same item.
	*/
	const ItemDescription = (0, _wordpress_element.forwardRef)(function MenuItemDescription(props, ref) {
		const { className, id, validationToken, ...restProps } = props;
		if (validationToken !== ITEM_DESCRIPTION_DIRECT_CHILD) throw new Error("Menu.ItemDescription: Missing direct menu item parent. Render <Menu.ItemDescription> as a direct child of a menu item.");
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Text, {
			ref,
			variant: "body-sm",
			...restProps,
			id,
			className: clsx(style_module_default$20["item-description"], className)
		});
	});

// packages/ui/build-module/menu/item-label.mjs
	const STYLE_HASH_ATTRIBUTE$21 = "data-wp-hash";
	/**
	* Returns the shared style runtime registry.
	*
	* The registry is stored on `globalThis` so separately bundled copies of this
	* package can coordinate through the same document and style maps.
	*
	* @return The shared runtime registry.
	*/
	function getRuntime$21() {
		const globalScope = globalThis;
		if (globalScope.__wpStyleRuntime) return globalScope.__wpStyleRuntime;
		globalScope.__wpStyleRuntime = {
			documents: /* @__PURE__ */ new Map(),
			styles: /* @__PURE__ */ new Map(),
			injectedStyles: /* @__PURE__ */ new WeakMap()
		};
		if (typeof document !== "undefined") registerDocument$21(document);
		return globalScope.__wpStyleRuntime;
	}
	/**
	* Checks whether a document already contains a style tag for a hash.
	*
	* @param targetDocument Document to inspect.
	* @param hash           Stable hash for the transformed CSS.
	*
	* @return Whether the style hash already exists in the document.
	*/
	function documentContainsStyleHash$21(targetDocument, hash) {
		if (!targetDocument.head) return false;
		for (const style of targetDocument.head.querySelectorAll(`style[${STYLE_HASH_ATTRIBUTE$21}]`)) if (style.getAttribute(STYLE_HASH_ATTRIBUTE$21) === hash) return true;
		return false;
	}
	/**
	* Injects a registered style into a document, unless that document already
	* contains a style tag for the same hash.
	*
	* @param targetDocument Document to inject the style into.
	* @param hash           Stable hash for the transformed CSS.
	* @param css            CSS text to inject.
	*/
	function injectStyle$21(targetDocument, hash, css) {
		if (!targetDocument.head) return;
		const runtime = getRuntime$21();
		let injectedStyles = runtime.injectedStyles.get(targetDocument);
		if (!injectedStyles) {
			injectedStyles = /* @__PURE__ */ new Set();
			runtime.injectedStyles.set(targetDocument, injectedStyles);
		}
		if (injectedStyles.has(hash)) return;
		if (documentContainsStyleHash$21(targetDocument, hash)) {
			injectedStyles.add(hash);
			return;
		}
		const style = targetDocument.createElement("style");
		style.setAttribute(STYLE_HASH_ATTRIBUTE$21, hash);
		style.appendChild(targetDocument.createTextNode(css));
		targetDocument.head.appendChild(style);
		injectedStyles.add(hash);
	}
	/**
	* Registers a document as a style injection target.
	*
	* Existing registered styles are replayed into the document immediately.
	* Documents are reference-counted so multiple providers can safely register the
	* same document without one cleanup removing it while another registration is
	* still active.
	*
	* @param targetDocument Document to receive registered styles.
	* @return Cleanup function that unregisters this document registration.
	*/
	function registerDocument$21(targetDocument) {
		const runtime = getRuntime$21();
		runtime.documents.set(targetDocument, (runtime.documents.get(targetDocument) ?? 0) + 1);
		for (const [hash, css] of runtime.styles) injectStyle$21(targetDocument, hash, css);
		return () => {
			const count = runtime.documents.get(targetDocument);
			if (count === void 0) return;
			if (count <= 1) {
				runtime.documents.delete(targetDocument);
				return;
			}
			runtime.documents.set(targetDocument, count - 1);
		};
	}
	/**
	* Registers a style and injects it into all registered documents.
	*
	* The hash is used as the deduplication key, so calling this repeatedly with
	* the same hash will not add duplicate style tags to a document.
	* Registered styles are retained for the lifetime of the page so they can be
	* replayed into documents that are registered later.
	*
	* @param hash Stable hash for the transformed CSS.
	* @param css  CSS text to inject.
	*/
	function registerStyle$21(hash, css) {
		const runtime = getRuntime$21();
		runtime.styles.set(hash, css);
		for (const targetDocument of runtime.documents.keys()) injectStyle$21(targetDocument, hash, css);
	}
	registerStyle$21("eca8cf2c9c", "@charset \"UTF-8\";@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._069972d5e326bada__dropdown-motion,._66136bf671f00b1f__dropdown-motion--fade-only{--wp-ui-dropdown-slide-distance:4px;--wp-ui-dropdown-slide-duration:var(--wpds-motion-duration-md,200ms);--wp-ui-dropdown-slide-easing:var(--wpds-motion-easing-expressive,cubic-bezier(0.25,0,0,1));--wp-ui-dropdown-fade-duration:var(--wpds-motion-duration-sm,100ms);--wp-ui-dropdown-fade-easing:linear;@media not (prefers-reduced-motion){transition-duration:var(--wp-ui-dropdown-slide-duration),var(--wp-ui-dropdown-fade-duration);transition-property:transform,opacity;transition-timing-function:var(--wp-ui-dropdown-slide-easing),var(--wp-ui-dropdown-fade-easing);will-change:transform,opacity}opacity:1;&[data-instant]{transition:none}&[data-ending-style],&[data-starting-style]{opacity:0}}._069972d5e326bada__dropdown-motion{transform:translate(0);&[data-side=bottom][data-ending-style],&[data-side=bottom][data-starting-style]{transform:translateY(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=top][data-ending-style],&[data-side=top][data-starting-style]{transform:translateY(var(--wp-ui-dropdown-slide-distance))}&[data-side=left][data-ending-style],&[data-side=left][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=right][data-ending-style],&[data-side=right][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=inline-start][data-ending-style],&[data-side=inline-start][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=inline-end][data-ending-style],&[data-side=inline-end][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-start][data-ending-style],&:dir(rtl)[data-side=inline-start][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-end][data-ending-style],&:dir(rtl)[data-side=inline-end][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}}}}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.e1213f3ef6e3da3a__positioner{z-index:var(--wp-ui-menu-z-index,initial)}.cd46e66e166cbe19__popup{--wp-ui-menu-popup-padding:var(--wpds-dimension-padding-xs,4px);--wp-ui-menu-min-width:160px;--wp-ui-menu-max-width:var(--_wp-ui-item-popup-max-width,var(--available-width));--_wp-ui-menu-item-padding-inline-start:var(--wpds-dimension-padding-sm,8px);--_wp-ui-menu-item-padding-inline-end:var(--wpds-dimension-padding-sm,8px);--_wp-ui-menu-group-head-padding-base:var(--wpds-dimension-padding-sm,8px);--wp-ui-menu-group-head-padding-inline:var(--_wp-ui-menu-group-head-padding-base);--wp-ui-menu-selection-indicator-track-size:0px;--wp-ui-menu-selection-indicator-size:var(--wpds-dimension-size-2xs,16px);--wp-ui-menu-selection-indicator-gap:0px;background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-md,0 2px 3px #0000000d,0 4px 5px #0000000a,0 12px 12px #00000008,0 16px 16px #00000005);max-height:min(var(--available-height),480px,60dvh);max-width:min(var(--available-width),var(--wp-ui-menu-max-width));min-width:min(var(--available-width),var(--wp-ui-menu-min-width));outline:none;overflow-block:auto;overscroll-behavior:none;padding:var(--wp-ui-menu-popup-padding);scroll-padding:var(--wp-ui-menu-popup-padding)}.cd46e66e166cbe19__popup:has(._955d04cfa67b21cd__item-selection-indicator){--_wp-ui-menu-item-padding-inline-start:var(--wpds-dimension-padding-xs,4px);--wp-ui-menu-selection-indicator-track-size:var(--wpds-dimension-size-2xs,16px)}._8a84221d06e33c9f__list{--_wp-ui-menu-item-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--_wp-ui-menu-item-label-line-height)}._46df7e0b56cb9068__radio-group,._7062ece37a8d24ac__group,._8a84221d06e33c9f__list{--wp-ui-menu-group-prefix-gap:0px;display:grid;grid-template-columns:[item-padding-start] var(--wp-ui-menu-item-padding-inline,var(--_wp-ui-menu-item-padding-inline-start)) [selection-start] var(--wp-ui-menu-selection-indicator-track-size) [selection-end] var(--wp-ui-menu-selection-indicator-gap) [prefix-start] max-content [prefix-end] var(--wp-ui-menu-group-prefix-gap) [content-start] minmax(0,1fr) [content-end] var(--wp-ui-menu-item-padding-inline,var(--_wp-ui-menu-item-padding-inline-end)) [item-padding-end];min-width:0}._46df7e0b56cb9068__radio-group,._7062ece37a8d24ac__group{grid-column:1/-1}._46df7e0b56cb9068__radio-group:has(>._89882481a157cf79__item>._2d47a25cdef1addf__item-prefix),._7062ece37a8d24ac__group:has(>._89882481a157cf79__item>._2d47a25cdef1addf__item-prefix),._8a84221d06e33c9f__list:has(>._89882481a157cf79__item>._2d47a25cdef1addf__item-prefix){--wp-ui-menu-group-prefix-gap:var(--wpds-dimension-gap-xs,4px)}._64197a1f5dfaf53b__group-label{align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wpds-typography-line-height-xs,16px);min-height:var(--wpds-dimension-size-sm,24px);min-width:0;padding-block:var(--wpds-dimension-padding-xs,4px);text-transform:uppercase}._64197a1f5dfaf53b__group-label,._8f23904523387663__separator{grid-column:prefix-start/content-end;margin-inline:calc(var(--wp-ui-menu-group-head-padding-inline) - var(--_wp-ui-menu-group-head-padding-base))}._8f23904523387663__separator{background-color:var(--wpds-color-stroke-surface-neutral-weak,#f0f0f0);height:var(--wpds-border-width-xs,1px);margin-block:var(--wpds-dimension-gap-xs,4px)}@media (forced-colors:active){._8f23904523387663__separator{background-color:CanvasText}}._89882481a157cf79__item{--wp-ui-menu-item-height:var(--wpds-dimension-size-md,32px);--wp-ui-menu-item-padding-block:var(--wpds-dimension-padding-sm,8px);--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);align-content:center;align-items:first baseline;border-radius:var(--wpds-border-radius-sm,2px);column-gap:0;display:grid;grid-column:1/-1;grid-template-columns:[item-padding-start] var(--wp-ui-menu-item-padding-inline,var(--_wp-ui-menu-item-padding-inline-start)) [selection-start] var(--wp-ui-menu-selection-indicator-track-size) [selection-end] var(--wp-ui-menu-selection-indicator-gap) [prefix-start] max-content [prefix-end] var(--wp-ui-menu-group-prefix-gap) [content-start] minmax(0,1fr) [content-end] var(--wp-ui-menu-item-padding-inline,var(--_wp-ui-menu-item-padding-inline-end)) [item-padding-end];justify-content:stretch;min-height:var(--wp-ui-menu-item-height);min-width:0;padding-block:var(--wp-ui-menu-item-padding-block);row-gap:var(--wpds-dimension-gap-xs,4px);scroll-margin:var(--wp-ui-menu-popup-padding);text-decoration:none;user-select:none}._89882481a157cf79__item:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._89882481a157cf79__item[href]{cursor:pointer}@supports (grid-template-columns:subgrid){._89882481a157cf79__item{grid-template-columns:subgrid}}._89882481a157cf79__item[data-popup-open]:not([data-highlighted],[data-disabled],[aria-disabled=true]){background-color:var(--wpds-color-background-interactive-neutral-weak-active,#ececec)}@media (forced-colors:active){._89882481a157cf79__item[data-popup-open]:not([data-highlighted],[data-disabled],[aria-disabled=true]){--_gcd-div-outline:var(--wpds-border-width-xs,1px) solid GrayText}}._89882481a157cf79__item[data-highlighted]:not([data-disabled],[aria-disabled=true]){--_gcd-a-color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);background-color:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);outline:none}@media (forced-colors:active){._89882481a157cf79__item[data-highlighted]:not([data-disabled],[aria-disabled=true]){--_gcd-a-color:HighlightText;background-color:Highlight;color:HighlightText;forced-color-adjust:none}}._89882481a157cf79__item:is([data-disabled],[aria-disabled=true]){--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}._89882481a157cf79__item:is([data-disabled],[aria-disabled=true]):focus-visible{--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-a-outline:var(--_gcd-div-outline)}@media (forced-colors:active){._89882481a157cf79__item:is([data-disabled],[aria-disabled=true]){--_gcd-a-color:GrayText;color:GrayText}}._2d47a25cdef1addf__item-prefix,._955d04cfa67b21cd__item-selection-indicator,.ad745c3393f4fdca__item-content{grid-row:1}._2d47a25cdef1addf__item-prefix,._8028606eb25db58c__item-shortcut,._955d04cfa67b21cd__item-selection-indicator,.a8da907ad6fd910c__item-trailing,.f7479e9a031752c4__item-suffix{align-items:center;display:grid}._2d47a25cdef1addf__item-prefix:before,._8028606eb25db58c__item-shortcut:before,._955d04cfa67b21cd__item-selection-indicator:before,.a8da907ad6fd910c__item-trailing:before,.f7479e9a031752c4__item-suffix:before{content:\"​\";font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);grid-area:1/1;line-height:var(--_wp-ui-menu-item-label-line-height)}._731c3f4c24b37afc__accessory-content{align-items:center;display:flex;gap:var(--wpds-dimension-gap-xs,4px);grid-area:1/1}._955d04cfa67b21cd__item-selection-indicator{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);grid-column:selection-start/selection-end;justify-items:center;justify-self:center;margin-inline-end:var(--wpds-dimension-gap-xs,4px);pointer-events:none;position:relative;width:var(--wp-ui-menu-selection-indicator-size)}._955d04cfa67b21cd__item-selection-indicator[data-unchecked]{opacity:0}._54959f65c349221c__radio-selection-icon,._64dc78cc5d770af4__checkbox-selection-icon{grid-area:1/1}._64dc78cc5d770af4__checkbox-selection-icon{position:absolute}._54959f65c349221c__radio-selection-icon{fill:currentColor;height:var(--wpds-dimension-size-2xs,16px);width:var(--wpds-dimension-size-2xs,16px)}._2d47a25cdef1addf__item-prefix{grid-column:prefix-start/prefix-end;justify-content:center;min-width:0}.a2170b2da6c7f6ec__prefix-icon{flex-shrink:0}.ad745c3393f4fdca__item-content{align-items:first baseline;align-self:first baseline;box-sizing:border-box;display:grid;grid-column:prefix-start/content-end;grid-template-columns:[label-start] minmax(0,1fr) [label-end suffix-start] auto [suffix-end shortcut-start] auto [shortcut-end trailing-start] auto [trailing-end];min-width:0;pointer-events:none}.ad745c3393f4fdca__item-content._0261d9cdd25540c2__has-prefix{grid-column:content-start/content-end}.e9b3cbc9de50a43f__item-descriptions{align-self:start;display:flex;flex-direction:column;gap:var(--wpds-dimension-gap-xs,4px);grid-column:prefix-start/content-end;grid-row:2;min-width:0;pointer-events:none}._8ef0ddc726eef837__item-label{--_gcd-heading-color:currentColor;color:inherit;grid-column:label-start/label-end;min-width:0;overflow-wrap:anywhere}.e400f06e51151b6a__item-description{--_gcd-heading-color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);overflow-wrap:anywhere}.ad745c3393f4fdca__item-content>.f7479e9a031752c4__item-suffix{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);grid-column:suffix-start/suffix-end;margin-inline-start:var(--wpds-dimension-gap-md,12px)}.ad745c3393f4fdca__item-content>._8028606eb25db58c__item-shortcut{grid-column:shortcut-start/shortcut-end}.a8da907ad6fd910c__item-trailing,.ad745c3393f4fdca__item-content>._8028606eb25db58c__item-shortcut{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);margin-inline-start:var(--wpds-dimension-gap-md,12px)}.a8da907ad6fd910c__item-trailing{align-content:center;grid-column:trailing-start/trailing-end;height:var(--_wp-ui-menu-item-label-line-height)}._8ef0ddc726eef837__item-label+:is(.f7479e9a031752c4__item-suffix,._8028606eb25db58c__item-shortcut,.a8da907ad6fd910c__item-trailing){margin-inline-start:var(--wpds-dimension-gap-xl,24px)}._8028606eb25db58c__item-shortcut+.a8da907ad6fd910c__item-trailing{margin-inline-start:var(--wpds-dimension-gap-xs,4px)}.af0cb2a81407d830__submenu-chevron{margin-inline-end:calc(var(--wpds-dimension-gap-sm, 8px)*-1)}.af0cb2a81407d830__submenu-chevron:dir(rtl){transform:rotate(180deg)}._41a9e3ff812b9f2a__external-link-indicator{display:inline-block;font-weight:var(--wpds-typography-font-weight-default,400);line-height:1;margin-inline-start:var(--wpds-dimension-gap-xs,4px);text-decoration:none}._41a9e3ff812b9f2a__external-link-indicator:after{content:\"↗\"}._41a9e3ff812b9f2a__external-link-indicator:dir(rtl):after{content:\"↖\"}._89882481a157cf79__item:is([data-highlighted],[data-disabled],[aria-disabled=true]) ._955d04cfa67b21cd__item-selection-indicator,._89882481a157cf79__item:is([data-highlighted],[data-popup-open],[data-disabled],[aria-disabled=true]) :is(.e400f06e51151b6a__item-description,.f7479e9a031752c4__item-suffix,._8028606eb25db58c__item-shortcut,.a8da907ad6fd910c__item-trailing){--_gcd-heading-color:currentColor;color:inherit}}@layer compositions{._8ef0ddc726eef837__item-label,.e400f06e51151b6a__item-description{--_gcd-p-line-height:var(--_wp-ui-menu-item-label-line-height);line-height:var(--_wp-ui-menu-item-label-line-height)}}}");
	var style_module_default$19 = {
		"positioner": "e1213f3ef6e3da3a__positioner",
		"popup": "cd46e66e166cbe19__popup",
		"item-selection-indicator": "_955d04cfa67b21cd__item-selection-indicator",
		"is-root": "_2d74fa7f25b83675__is-root _069972d5e326bada__dropdown-motion",
		"is-submenu": "a6d422a593341b25__is-submenu _66136bf671f00b1f__dropdown-motion--fade-only",
		"list": "_8a84221d06e33c9f__list",
		"group": "_7062ece37a8d24ac__group",
		"radio-group": "_46df7e0b56cb9068__radio-group",
		"item": "_89882481a157cf79__item",
		"item-prefix": "_2d47a25cdef1addf__item-prefix",
		"group-label": "_64197a1f5dfaf53b__group-label",
		"separator": "_8f23904523387663__separator",
		"item-content": "ad745c3393f4fdca__item-content",
		"item-suffix": "f7479e9a031752c4__item-suffix",
		"item-shortcut": "_8028606eb25db58c__item-shortcut",
		"item-trailing": "a8da907ad6fd910c__item-trailing",
		"accessory-content": "_731c3f4c24b37afc__accessory-content",
		"checkbox-selection-icon": "_64dc78cc5d770af4__checkbox-selection-icon",
		"radio-selection-icon": "_54959f65c349221c__radio-selection-icon",
		"prefix-icon": "a2170b2da6c7f6ec__prefix-icon",
		"has-prefix": "_0261d9cdd25540c2__has-prefix",
		"item-descriptions": "e9b3cbc9de50a43f__item-descriptions",
		"item-label": "_8ef0ddc726eef837__item-label",
		"item-description": "e400f06e51151b6a__item-description",
		"submenu-chevron": "af0cb2a81407d830__submenu-chevron",
		"external-link-indicator": "_41a9e3ff812b9f2a__external-link-indicator"
	};
	/**
	* Renders the primary label within a menu item. Use it as the first direct
	* child of every item.
	*/
	const ItemLabel = (0, _wordpress_element.forwardRef)(function MenuItemLabel({ children, className, id, ...props }, ref) {
		const itemContentContext = useMenuItemContentContext();
		return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Text, {
			ref,
			variant: "body-md",
			...props,
			id: id ?? itemContentContext?.labelId,
			className: clsx(style_module_default$19["item-label"], className),
			children: [children, itemContentContext?.labelTrailing]
		});
	});

// packages/ui/build-module/menu/item.mjs
	const STYLE_HASH_ATTRIBUTE$20 = "data-wp-hash";
	/**
	* Returns the shared style runtime registry.
	*
	* The registry is stored on `globalThis` so separately bundled copies of this
	* package can coordinate through the same document and style maps.
	*
	* @return The shared runtime registry.
	*/
	function getRuntime$20() {
		const globalScope = globalThis;
		if (globalScope.__wpStyleRuntime) return globalScope.__wpStyleRuntime;
		globalScope.__wpStyleRuntime = {
			documents: /* @__PURE__ */ new Map(),
			styles: /* @__PURE__ */ new Map(),
			injectedStyles: /* @__PURE__ */ new WeakMap()
		};
		if (typeof document !== "undefined") registerDocument$20(document);
		return globalScope.__wpStyleRuntime;
	}
	/**
	* Checks whether a document already contains a style tag for a hash.
	*
	* @param targetDocument Document to inspect.
	* @param hash           Stable hash for the transformed CSS.
	*
	* @return Whether the style hash already exists in the document.
	*/
	function documentContainsStyleHash$20(targetDocument, hash) {
		if (!targetDocument.head) return false;
		for (const style of targetDocument.head.querySelectorAll(`style[${STYLE_HASH_ATTRIBUTE$20}]`)) if (style.getAttribute(STYLE_HASH_ATTRIBUTE$20) === hash) return true;
		return false;
	}
	/**
	* Injects a registered style into a document, unless that document already
	* contains a style tag for the same hash.
	*
	* @param targetDocument Document to inject the style into.
	* @param hash           Stable hash for the transformed CSS.
	* @param css            CSS text to inject.
	*/
	function injectStyle$20(targetDocument, hash, css) {
		if (!targetDocument.head) return;
		const runtime = getRuntime$20();
		let injectedStyles = runtime.injectedStyles.get(targetDocument);
		if (!injectedStyles) {
			injectedStyles = /* @__PURE__ */ new Set();
			runtime.injectedStyles.set(targetDocument, injectedStyles);
		}
		if (injectedStyles.has(hash)) return;
		if (documentContainsStyleHash$20(targetDocument, hash)) {
			injectedStyles.add(hash);
			return;
		}
		const style = targetDocument.createElement("style");
		style.setAttribute(STYLE_HASH_ATTRIBUTE$20, hash);
		style.appendChild(targetDocument.createTextNode(css));
		targetDocument.head.appendChild(style);
		injectedStyles.add(hash);
	}
	/**
	* Registers a document as a style injection target.
	*
	* Existing registered styles are replayed into the document immediately.
	* Documents are reference-counted so multiple providers can safely register the
	* same document without one cleanup removing it while another registration is
	* still active.
	*
	* @param targetDocument Document to receive registered styles.
	* @return Cleanup function that unregisters this document registration.
	*/
	function registerDocument$20(targetDocument) {
		const runtime = getRuntime$20();
		runtime.documents.set(targetDocument, (runtime.documents.get(targetDocument) ?? 0) + 1);
		for (const [hash, css] of runtime.styles) injectStyle$20(targetDocument, hash, css);
		return () => {
			const count = runtime.documents.get(targetDocument);
			if (count === void 0) return;
			if (count <= 1) {
				runtime.documents.delete(targetDocument);
				return;
			}
			runtime.documents.set(targetDocument, count - 1);
		};
	}
	/**
	* Registers a style and injects it into all registered documents.
	*
	* The hash is used as the deduplication key, so calling this repeatedly with
	* the same hash will not add duplicate style tags to a document.
	* Registered styles are retained for the lifetime of the page so they can be
	* replayed into documents that are registered later.
	*
	* @param hash Stable hash for the transformed CSS.
	* @param css  CSS text to inject.
	*/
	function registerStyle$20(hash, css) {
		const runtime = getRuntime$20();
		runtime.styles.set(hash, css);
		for (const targetDocument of runtime.documents.keys()) injectStyle$20(targetDocument, hash, css);
	}
	registerStyle$20("b92a7a208a", ".b09f93ca9db3975d__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._3b1f4d7ae484fd26__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}.fb17c95f73a15f65__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:\"*\";inherits:false}@property --_gcd-a-outline{syntax:\"*\";inherits:false}._9accb800c6690ecb__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._34eaa4d831dd080e__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._582c55aabf0291c9__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}.ff54babdded157be__a,.ff54babdded157be__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}.a975f2dfdaa36915__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}.b653a0298d3bb01d__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span.af98d421cd1131bd__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}");
	var global_css_defense_module_default$3 = {
		"button": "b09f93ca9db3975d__button",
		"input": "_3b1f4d7ae484fd26__input",
		"textarea": "fb17c95f73a15f65__textarea",
		"div": "_9accb800c6690ecb__div",
		"p": "_34eaa4d831dd080e__p",
		"heading": "_582c55aabf0291c9__heading",
		"a": "ff54babdded157be__a",
		"ol": "a975f2dfdaa36915__ol",
		"li": "b653a0298d3bb01d__li",
		"span": "af98d421cd1131bd__span"
	};
	registerStyle$20("37477070fb", "@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");
	var resets_module_default$5 = { "box-sizing": "ccc29f9575c4c758__box-sizing" };
	registerStyle$20("eca8cf2c9c", "@charset \"UTF-8\";@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._069972d5e326bada__dropdown-motion,._66136bf671f00b1f__dropdown-motion--fade-only{--wp-ui-dropdown-slide-distance:4px;--wp-ui-dropdown-slide-duration:var(--wpds-motion-duration-md,200ms);--wp-ui-dropdown-slide-easing:var(--wpds-motion-easing-expressive,cubic-bezier(0.25,0,0,1));--wp-ui-dropdown-fade-duration:var(--wpds-motion-duration-sm,100ms);--wp-ui-dropdown-fade-easing:linear;@media not (prefers-reduced-motion){transition-duration:var(--wp-ui-dropdown-slide-duration),var(--wp-ui-dropdown-fade-duration);transition-property:transform,opacity;transition-timing-function:var(--wp-ui-dropdown-slide-easing),var(--wp-ui-dropdown-fade-easing);will-change:transform,opacity}opacity:1;&[data-instant]{transition:none}&[data-ending-style],&[data-starting-style]{opacity:0}}._069972d5e326bada__dropdown-motion{transform:translate(0);&[data-side=bottom][data-ending-style],&[data-side=bottom][data-starting-style]{transform:translateY(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=top][data-ending-style],&[data-side=top][data-starting-style]{transform:translateY(var(--wp-ui-dropdown-slide-distance))}&[data-side=left][data-ending-style],&[data-side=left][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=right][data-ending-style],&[data-side=right][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=inline-start][data-ending-style],&[data-side=inline-start][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=inline-end][data-ending-style],&[data-side=inline-end][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-start][data-ending-style],&:dir(rtl)[data-side=inline-start][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-end][data-ending-style],&:dir(rtl)[data-side=inline-end][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}}}}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.e1213f3ef6e3da3a__positioner{z-index:var(--wp-ui-menu-z-index,initial)}.cd46e66e166cbe19__popup{--wp-ui-menu-popup-padding:var(--wpds-dimension-padding-xs,4px);--wp-ui-menu-min-width:160px;--wp-ui-menu-max-width:var(--_wp-ui-item-popup-max-width,var(--available-width));--_wp-ui-menu-item-padding-inline-start:var(--wpds-dimension-padding-sm,8px);--_wp-ui-menu-item-padding-inline-end:var(--wpds-dimension-padding-sm,8px);--_wp-ui-menu-group-head-padding-base:var(--wpds-dimension-padding-sm,8px);--wp-ui-menu-group-head-padding-inline:var(--_wp-ui-menu-group-head-padding-base);--wp-ui-menu-selection-indicator-track-size:0px;--wp-ui-menu-selection-indicator-size:var(--wpds-dimension-size-2xs,16px);--wp-ui-menu-selection-indicator-gap:0px;background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-md,0 2px 3px #0000000d,0 4px 5px #0000000a,0 12px 12px #00000008,0 16px 16px #00000005);max-height:min(var(--available-height),480px,60dvh);max-width:min(var(--available-width),var(--wp-ui-menu-max-width));min-width:min(var(--available-width),var(--wp-ui-menu-min-width));outline:none;overflow-block:auto;overscroll-behavior:none;padding:var(--wp-ui-menu-popup-padding);scroll-padding:var(--wp-ui-menu-popup-padding)}.cd46e66e166cbe19__popup:has(._955d04cfa67b21cd__item-selection-indicator){--_wp-ui-menu-item-padding-inline-start:var(--wpds-dimension-padding-xs,4px);--wp-ui-menu-selection-indicator-track-size:var(--wpds-dimension-size-2xs,16px)}._8a84221d06e33c9f__list{--_wp-ui-menu-item-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--_wp-ui-menu-item-label-line-height)}._46df7e0b56cb9068__radio-group,._7062ece37a8d24ac__group,._8a84221d06e33c9f__list{--wp-ui-menu-group-prefix-gap:0px;display:grid;grid-template-columns:[item-padding-start] var(--wp-ui-menu-item-padding-inline,var(--_wp-ui-menu-item-padding-inline-start)) [selection-start] var(--wp-ui-menu-selection-indicator-track-size) [selection-end] var(--wp-ui-menu-selection-indicator-gap) [prefix-start] max-content [prefix-end] var(--wp-ui-menu-group-prefix-gap) [content-start] minmax(0,1fr) [content-end] var(--wp-ui-menu-item-padding-inline,var(--_wp-ui-menu-item-padding-inline-end)) [item-padding-end];min-width:0}._46df7e0b56cb9068__radio-group,._7062ece37a8d24ac__group{grid-column:1/-1}._46df7e0b56cb9068__radio-group:has(>._89882481a157cf79__item>._2d47a25cdef1addf__item-prefix),._7062ece37a8d24ac__group:has(>._89882481a157cf79__item>._2d47a25cdef1addf__item-prefix),._8a84221d06e33c9f__list:has(>._89882481a157cf79__item>._2d47a25cdef1addf__item-prefix){--wp-ui-menu-group-prefix-gap:var(--wpds-dimension-gap-xs,4px)}._64197a1f5dfaf53b__group-label{align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wpds-typography-line-height-xs,16px);min-height:var(--wpds-dimension-size-sm,24px);min-width:0;padding-block:var(--wpds-dimension-padding-xs,4px);text-transform:uppercase}._64197a1f5dfaf53b__group-label,._8f23904523387663__separator{grid-column:prefix-start/content-end;margin-inline:calc(var(--wp-ui-menu-group-head-padding-inline) - var(--_wp-ui-menu-group-head-padding-base))}._8f23904523387663__separator{background-color:var(--wpds-color-stroke-surface-neutral-weak,#f0f0f0);height:var(--wpds-border-width-xs,1px);margin-block:var(--wpds-dimension-gap-xs,4px)}@media (forced-colors:active){._8f23904523387663__separator{background-color:CanvasText}}._89882481a157cf79__item{--wp-ui-menu-item-height:var(--wpds-dimension-size-md,32px);--wp-ui-menu-item-padding-block:var(--wpds-dimension-padding-sm,8px);--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);align-content:center;align-items:first baseline;border-radius:var(--wpds-border-radius-sm,2px);column-gap:0;display:grid;grid-column:1/-1;grid-template-columns:[item-padding-start] var(--wp-ui-menu-item-padding-inline,var(--_wp-ui-menu-item-padding-inline-start)) [selection-start] var(--wp-ui-menu-selection-indicator-track-size) [selection-end] var(--wp-ui-menu-selection-indicator-gap) [prefix-start] max-content [prefix-end] var(--wp-ui-menu-group-prefix-gap) [content-start] minmax(0,1fr) [content-end] var(--wp-ui-menu-item-padding-inline,var(--_wp-ui-menu-item-padding-inline-end)) [item-padding-end];justify-content:stretch;min-height:var(--wp-ui-menu-item-height);min-width:0;padding-block:var(--wp-ui-menu-item-padding-block);row-gap:var(--wpds-dimension-gap-xs,4px);scroll-margin:var(--wp-ui-menu-popup-padding);text-decoration:none;user-select:none}._89882481a157cf79__item:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._89882481a157cf79__item[href]{cursor:pointer}@supports (grid-template-columns:subgrid){._89882481a157cf79__item{grid-template-columns:subgrid}}._89882481a157cf79__item[data-popup-open]:not([data-highlighted],[data-disabled],[aria-disabled=true]){background-color:var(--wpds-color-background-interactive-neutral-weak-active,#ececec)}@media (forced-colors:active){._89882481a157cf79__item[data-popup-open]:not([data-highlighted],[data-disabled],[aria-disabled=true]){--_gcd-div-outline:var(--wpds-border-width-xs,1px) solid GrayText}}._89882481a157cf79__item[data-highlighted]:not([data-disabled],[aria-disabled=true]){--_gcd-a-color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);background-color:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);outline:none}@media (forced-colors:active){._89882481a157cf79__item[data-highlighted]:not([data-disabled],[aria-disabled=true]){--_gcd-a-color:HighlightText;background-color:Highlight;color:HighlightText;forced-color-adjust:none}}._89882481a157cf79__item:is([data-disabled],[aria-disabled=true]){--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}._89882481a157cf79__item:is([data-disabled],[aria-disabled=true]):focus-visible{--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-a-outline:var(--_gcd-div-outline)}@media (forced-colors:active){._89882481a157cf79__item:is([data-disabled],[aria-disabled=true]){--_gcd-a-color:GrayText;color:GrayText}}._2d47a25cdef1addf__item-prefix,._955d04cfa67b21cd__item-selection-indicator,.ad745c3393f4fdca__item-content{grid-row:1}._2d47a25cdef1addf__item-prefix,._8028606eb25db58c__item-shortcut,._955d04cfa67b21cd__item-selection-indicator,.a8da907ad6fd910c__item-trailing,.f7479e9a031752c4__item-suffix{align-items:center;display:grid}._2d47a25cdef1addf__item-prefix:before,._8028606eb25db58c__item-shortcut:before,._955d04cfa67b21cd__item-selection-indicator:before,.a8da907ad6fd910c__item-trailing:before,.f7479e9a031752c4__item-suffix:before{content:\"​\";font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);grid-area:1/1;line-height:var(--_wp-ui-menu-item-label-line-height)}._731c3f4c24b37afc__accessory-content{align-items:center;display:flex;gap:var(--wpds-dimension-gap-xs,4px);grid-area:1/1}._955d04cfa67b21cd__item-selection-indicator{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);grid-column:selection-start/selection-end;justify-items:center;justify-self:center;margin-inline-end:var(--wpds-dimension-gap-xs,4px);pointer-events:none;position:relative;width:var(--wp-ui-menu-selection-indicator-size)}._955d04cfa67b21cd__item-selection-indicator[data-unchecked]{opacity:0}._54959f65c349221c__radio-selection-icon,._64dc78cc5d770af4__checkbox-selection-icon{grid-area:1/1}._64dc78cc5d770af4__checkbox-selection-icon{position:absolute}._54959f65c349221c__radio-selection-icon{fill:currentColor;height:var(--wpds-dimension-size-2xs,16px);width:var(--wpds-dimension-size-2xs,16px)}._2d47a25cdef1addf__item-prefix{grid-column:prefix-start/prefix-end;justify-content:center;min-width:0}.a2170b2da6c7f6ec__prefix-icon{flex-shrink:0}.ad745c3393f4fdca__item-content{align-items:first baseline;align-self:first baseline;box-sizing:border-box;display:grid;grid-column:prefix-start/content-end;grid-template-columns:[label-start] minmax(0,1fr) [label-end suffix-start] auto [suffix-end shortcut-start] auto [shortcut-end trailing-start] auto [trailing-end];min-width:0;pointer-events:none}.ad745c3393f4fdca__item-content._0261d9cdd25540c2__has-prefix{grid-column:content-start/content-end}.e9b3cbc9de50a43f__item-descriptions{align-self:start;display:flex;flex-direction:column;gap:var(--wpds-dimension-gap-xs,4px);grid-column:prefix-start/content-end;grid-row:2;min-width:0;pointer-events:none}._8ef0ddc726eef837__item-label{--_gcd-heading-color:currentColor;color:inherit;grid-column:label-start/label-end;min-width:0;overflow-wrap:anywhere}.e400f06e51151b6a__item-description{--_gcd-heading-color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);overflow-wrap:anywhere}.ad745c3393f4fdca__item-content>.f7479e9a031752c4__item-suffix{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);grid-column:suffix-start/suffix-end;margin-inline-start:var(--wpds-dimension-gap-md,12px)}.ad745c3393f4fdca__item-content>._8028606eb25db58c__item-shortcut{grid-column:shortcut-start/shortcut-end}.a8da907ad6fd910c__item-trailing,.ad745c3393f4fdca__item-content>._8028606eb25db58c__item-shortcut{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);margin-inline-start:var(--wpds-dimension-gap-md,12px)}.a8da907ad6fd910c__item-trailing{align-content:center;grid-column:trailing-start/trailing-end;height:var(--_wp-ui-menu-item-label-line-height)}._8ef0ddc726eef837__item-label+:is(.f7479e9a031752c4__item-suffix,._8028606eb25db58c__item-shortcut,.a8da907ad6fd910c__item-trailing){margin-inline-start:var(--wpds-dimension-gap-xl,24px)}._8028606eb25db58c__item-shortcut+.a8da907ad6fd910c__item-trailing{margin-inline-start:var(--wpds-dimension-gap-xs,4px)}.af0cb2a81407d830__submenu-chevron{margin-inline-end:calc(var(--wpds-dimension-gap-sm, 8px)*-1)}.af0cb2a81407d830__submenu-chevron:dir(rtl){transform:rotate(180deg)}._41a9e3ff812b9f2a__external-link-indicator{display:inline-block;font-weight:var(--wpds-typography-font-weight-default,400);line-height:1;margin-inline-start:var(--wpds-dimension-gap-xs,4px);text-decoration:none}._41a9e3ff812b9f2a__external-link-indicator:after{content:\"↗\"}._41a9e3ff812b9f2a__external-link-indicator:dir(rtl):after{content:\"↖\"}._89882481a157cf79__item:is([data-highlighted],[data-disabled],[aria-disabled=true]) ._955d04cfa67b21cd__item-selection-indicator,._89882481a157cf79__item:is([data-highlighted],[data-popup-open],[data-disabled],[aria-disabled=true]) :is(.e400f06e51151b6a__item-description,.f7479e9a031752c4__item-suffix,._8028606eb25db58c__item-shortcut,.a8da907ad6fd910c__item-trailing){--_gcd-heading-color:currentColor;color:inherit}}@layer compositions{._8ef0ddc726eef837__item-label,.e400f06e51151b6a__item-description{--_gcd-p-line-height:var(--_wp-ui-menu-item-label-line-height);line-height:var(--_wp-ui-menu-item-label-line-height)}}}");
	var style_module_default$18 = {
		"positioner": "e1213f3ef6e3da3a__positioner",
		"popup": "cd46e66e166cbe19__popup",
		"item-selection-indicator": "_955d04cfa67b21cd__item-selection-indicator",
		"is-root": "_2d74fa7f25b83675__is-root _069972d5e326bada__dropdown-motion",
		"is-submenu": "a6d422a593341b25__is-submenu _66136bf671f00b1f__dropdown-motion--fade-only",
		"list": "_8a84221d06e33c9f__list",
		"group": "_7062ece37a8d24ac__group",
		"radio-group": "_46df7e0b56cb9068__radio-group",
		"item": "_89882481a157cf79__item",
		"item-prefix": "_2d47a25cdef1addf__item-prefix",
		"group-label": "_64197a1f5dfaf53b__group-label",
		"separator": "_8f23904523387663__separator",
		"item-content": "ad745c3393f4fdca__item-content",
		"item-suffix": "f7479e9a031752c4__item-suffix",
		"item-shortcut": "_8028606eb25db58c__item-shortcut",
		"item-trailing": "a8da907ad6fd910c__item-trailing",
		"accessory-content": "_731c3f4c24b37afc__accessory-content",
		"checkbox-selection-icon": "_64dc78cc5d770af4__checkbox-selection-icon",
		"radio-selection-icon": "_54959f65c349221c__radio-selection-icon",
		"prefix-icon": "a2170b2da6c7f6ec__prefix-icon",
		"has-prefix": "_0261d9cdd25540c2__has-prefix",
		"item-descriptions": "e9b3cbc9de50a43f__item-descriptions",
		"item-label": "_8ef0ddc726eef837__item-label",
		"item-description": "e400f06e51151b6a__item-description",
		"submenu-chevron": "af0cb2a81407d830__submenu-chevron",
		"external-link-indicator": "_41a9e3ff812b9f2a__external-link-indicator"
	};
	const ITEM_CONTENT_COMPONENTS = {
		Label: ItemLabel,
		Description: ItemDescription,
		validationMessage: "Menu.ItemLabel must be the first direct child of every menu item, followed only by Menu.ItemDescription components.",
		descriptionValidationToken: ITEM_DESCRIPTION_DIRECT_CHILD
	};
	function useItemContent(children, { "aria-describedby": ariaDescribedBy, "aria-keyshortcuts": ariaKeyShortcuts, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, labelTrailing, shortcut }) {
		const { contentChildren, resolvedLabelId, itemAriaProps } = useItemContent$1(children, ITEM_CONTENT_COMPONENTS, {
			"aria-describedby": ariaDescribedBy,
			"aria-label": ariaLabel,
			"aria-labelledby": ariaLabelledBy
		});
		const { descriptionId: shortcutDescriptionId, targetProps: shortcutAriaProps } = useKeyboardShortcutProps({
			"aria-describedby": itemAriaProps["aria-describedby"],
			"aria-keyshortcuts": ariaKeyShortcuts,
			shortcut
		});
		return {
			contentChildren,
			contentContextValue: {
				labelId: resolvedLabelId,
				labelTrailing
			},
			itemAriaProps: {
				...shortcutAriaProps,
				"aria-label": itemAriaProps["aria-label"],
				"aria-labelledby": itemAriaProps["aria-labelledby"]
			},
			shortcutDescriptionId
		};
	}
	function ItemContent({ children, prefix, shortcut, shortcutDescriptionId, suffix, trailing }) {
		const hasPrefix = _wordpress_element.Children.toArray(prefix).some((child) => child !== "");
		const hasSuffix = _wordpress_element.Children.toArray(suffix).some((child) => child !== "");
		const hasTrailing = _wordpress_element.Children.toArray(trailing).some((child) => child !== "");
		const [label, ...descriptions] = _wordpress_element.Children.toArray(children);
		return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: clsx(style_module_default$18["item-content"], hasPrefix && style_module_default$18["has-prefix"]),
				children: [
					label,
					hasSuffix && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Text, {
						variant: "body-sm",
						className: style_module_default$18["item-suffix"],
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: style_module_default$18["accessory-content"],
							children: suffix
						})
					}),
					shortcut && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Text, {
						variant: "body-sm",
						className: style_module_default$18["item-shortcut"],
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: style_module_default$18["accessory-content"],
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(KeyboardShortcutDisplay, { shortcut })
						})
					}),
					hasTrailing && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: style_module_default$18["item-trailing"],
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: style_module_default$18["accessory-content"],
							children: trailing
						})
					})
				]
			}),
			descriptions.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: style_module_default$18["item-descriptions"],
				children: descriptions
			}),
			hasPrefix && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				"aria-hidden": "true",
				className: style_module_default$18["item-prefix"],
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: style_module_default$18["accessory-content"],
					children: prefix
				})
			}),
			shortcut && shortcutDescriptionId && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(KeyboardShortcutDescription, {
				descriptionId: shortcutDescriptionId,
				shortcut
			})
		] });
	}
	/**
	* Renders an individual menu item.
	*/
	const Item = (0, _wordpress_element.forwardRef)(function MenuItem$2({ children, className, prefix, shortcut, suffix, "aria-describedby": ariaDescribedBy, "aria-keyshortcuts": ariaKeyShortcuts, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, ...props }, ref) {
		const { contentChildren, contentContextValue, itemAriaProps, shortcutDescriptionId } = useItemContent(children, {
			"aria-describedby": ariaDescribedBy,
			"aria-keyshortcuts": ariaKeyShortcuts,
			"aria-label": ariaLabel,
			"aria-labelledby": ariaLabelledBy,
			shortcut
		});
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MenuItem, {
			ref,
			...itemAriaProps,
			className: clsx(global_css_defense_module_default$3.div, resets_module_default$5["box-sizing"], style_module_default$18.item, className),
			...props,
			children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MenuItemContentContext.Provider, {
				value: contentContextValue,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ItemContent, {
					prefix,
					shortcut,
					shortcutDescriptionId,
					suffix,
					children: contentChildren
				})
			})
		});
	});

// packages/ui/build-module/menu/checkbox-item.mjs
	const STYLE_HASH_ATTRIBUTE$19 = "data-wp-hash";
	/**
	* Returns the shared style runtime registry.
	*
	* The registry is stored on `globalThis` so separately bundled copies of this
	* package can coordinate through the same document and style maps.
	*
	* @return The shared runtime registry.
	*/
	function getRuntime$19() {
		const globalScope = globalThis;
		if (globalScope.__wpStyleRuntime) return globalScope.__wpStyleRuntime;
		globalScope.__wpStyleRuntime = {
			documents: /* @__PURE__ */ new Map(),
			styles: /* @__PURE__ */ new Map(),
			injectedStyles: /* @__PURE__ */ new WeakMap()
		};
		if (typeof document !== "undefined") registerDocument$19(document);
		return globalScope.__wpStyleRuntime;
	}
	/**
	* Checks whether a document already contains a style tag for a hash.
	*
	* @param targetDocument Document to inspect.
	* @param hash           Stable hash for the transformed CSS.
	*
	* @return Whether the style hash already exists in the document.
	*/
	function documentContainsStyleHash$19(targetDocument, hash) {
		if (!targetDocument.head) return false;
		for (const style of targetDocument.head.querySelectorAll(`style[${STYLE_HASH_ATTRIBUTE$19}]`)) if (style.getAttribute(STYLE_HASH_ATTRIBUTE$19) === hash) return true;
		return false;
	}
	/**
	* Injects a registered style into a document, unless that document already
	* contains a style tag for the same hash.
	*
	* @param targetDocument Document to inject the style into.
	* @param hash           Stable hash for the transformed CSS.
	* @param css            CSS text to inject.
	*/
	function injectStyle$19(targetDocument, hash, css) {
		if (!targetDocument.head) return;
		const runtime = getRuntime$19();
		let injectedStyles = runtime.injectedStyles.get(targetDocument);
		if (!injectedStyles) {
			injectedStyles = /* @__PURE__ */ new Set();
			runtime.injectedStyles.set(targetDocument, injectedStyles);
		}
		if (injectedStyles.has(hash)) return;
		if (documentContainsStyleHash$19(targetDocument, hash)) {
			injectedStyles.add(hash);
			return;
		}
		const style = targetDocument.createElement("style");
		style.setAttribute(STYLE_HASH_ATTRIBUTE$19, hash);
		style.appendChild(targetDocument.createTextNode(css));
		targetDocument.head.appendChild(style);
		injectedStyles.add(hash);
	}
	/**
	* Registers a document as a style injection target.
	*
	* Existing registered styles are replayed into the document immediately.
	* Documents are reference-counted so multiple providers can safely register the
	* same document without one cleanup removing it while another registration is
	* still active.
	*
	* @param targetDocument Document to receive registered styles.
	* @return Cleanup function that unregisters this document registration.
	*/
	function registerDocument$19(targetDocument) {
		const runtime = getRuntime$19();
		runtime.documents.set(targetDocument, (runtime.documents.get(targetDocument) ?? 0) + 1);
		for (const [hash, css] of runtime.styles) injectStyle$19(targetDocument, hash, css);
		return () => {
			const count = runtime.documents.get(targetDocument);
			if (count === void 0) return;
			if (count <= 1) {
				runtime.documents.delete(targetDocument);
				return;
			}
			runtime.documents.set(targetDocument, count - 1);
		};
	}
	/**
	* Registers a style and injects it into all registered documents.
	*
	* The hash is used as the deduplication key, so calling this repeatedly with
	* the same hash will not add duplicate style tags to a document.
	* Registered styles are retained for the lifetime of the page so they can be
	* replayed into documents that are registered later.
	*
	* @param hash Stable hash for the transformed CSS.
	* @param css  CSS text to inject.
	*/
	function registerStyle$19(hash, css) {
		const runtime = getRuntime$19();
		runtime.styles.set(hash, css);
		for (const targetDocument of runtime.documents.keys()) injectStyle$19(targetDocument, hash, css);
	}
	registerStyle$19("b92a7a208a", ".b09f93ca9db3975d__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._3b1f4d7ae484fd26__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}.fb17c95f73a15f65__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:\"*\";inherits:false}@property --_gcd-a-outline{syntax:\"*\";inherits:false}._9accb800c6690ecb__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._34eaa4d831dd080e__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._582c55aabf0291c9__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}.ff54babdded157be__a,.ff54babdded157be__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}.a975f2dfdaa36915__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}.b653a0298d3bb01d__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span.af98d421cd1131bd__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}");
	var global_css_defense_module_default$2 = {
		"button": "b09f93ca9db3975d__button",
		"input": "_3b1f4d7ae484fd26__input",
		"textarea": "fb17c95f73a15f65__textarea",
		"div": "_9accb800c6690ecb__div",
		"p": "_34eaa4d831dd080e__p",
		"heading": "_582c55aabf0291c9__heading",
		"a": "ff54babdded157be__a",
		"ol": "a975f2dfdaa36915__ol",
		"li": "b653a0298d3bb01d__li",
		"span": "af98d421cd1131bd__span"
	};
	registerStyle$19("37477070fb", "@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");
	var resets_module_default$4 = { "box-sizing": "ccc29f9575c4c758__box-sizing" };
	registerStyle$19("eca8cf2c9c", "@charset \"UTF-8\";@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._069972d5e326bada__dropdown-motion,._66136bf671f00b1f__dropdown-motion--fade-only{--wp-ui-dropdown-slide-distance:4px;--wp-ui-dropdown-slide-duration:var(--wpds-motion-duration-md,200ms);--wp-ui-dropdown-slide-easing:var(--wpds-motion-easing-expressive,cubic-bezier(0.25,0,0,1));--wp-ui-dropdown-fade-duration:var(--wpds-motion-duration-sm,100ms);--wp-ui-dropdown-fade-easing:linear;@media not (prefers-reduced-motion){transition-duration:var(--wp-ui-dropdown-slide-duration),var(--wp-ui-dropdown-fade-duration);transition-property:transform,opacity;transition-timing-function:var(--wp-ui-dropdown-slide-easing),var(--wp-ui-dropdown-fade-easing);will-change:transform,opacity}opacity:1;&[data-instant]{transition:none}&[data-ending-style],&[data-starting-style]{opacity:0}}._069972d5e326bada__dropdown-motion{transform:translate(0);&[data-side=bottom][data-ending-style],&[data-side=bottom][data-starting-style]{transform:translateY(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=top][data-ending-style],&[data-side=top][data-starting-style]{transform:translateY(var(--wp-ui-dropdown-slide-distance))}&[data-side=left][data-ending-style],&[data-side=left][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=right][data-ending-style],&[data-side=right][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=inline-start][data-ending-style],&[data-side=inline-start][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=inline-end][data-ending-style],&[data-side=inline-end][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-start][data-ending-style],&:dir(rtl)[data-side=inline-start][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-end][data-ending-style],&:dir(rtl)[data-side=inline-end][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}}}}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.e1213f3ef6e3da3a__positioner{z-index:var(--wp-ui-menu-z-index,initial)}.cd46e66e166cbe19__popup{--wp-ui-menu-popup-padding:var(--wpds-dimension-padding-xs,4px);--wp-ui-menu-min-width:160px;--wp-ui-menu-max-width:var(--_wp-ui-item-popup-max-width,var(--available-width));--_wp-ui-menu-item-padding-inline-start:var(--wpds-dimension-padding-sm,8px);--_wp-ui-menu-item-padding-inline-end:var(--wpds-dimension-padding-sm,8px);--_wp-ui-menu-group-head-padding-base:var(--wpds-dimension-padding-sm,8px);--wp-ui-menu-group-head-padding-inline:var(--_wp-ui-menu-group-head-padding-base);--wp-ui-menu-selection-indicator-track-size:0px;--wp-ui-menu-selection-indicator-size:var(--wpds-dimension-size-2xs,16px);--wp-ui-menu-selection-indicator-gap:0px;background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-md,0 2px 3px #0000000d,0 4px 5px #0000000a,0 12px 12px #00000008,0 16px 16px #00000005);max-height:min(var(--available-height),480px,60dvh);max-width:min(var(--available-width),var(--wp-ui-menu-max-width));min-width:min(var(--available-width),var(--wp-ui-menu-min-width));outline:none;overflow-block:auto;overscroll-behavior:none;padding:var(--wp-ui-menu-popup-padding);scroll-padding:var(--wp-ui-menu-popup-padding)}.cd46e66e166cbe19__popup:has(._955d04cfa67b21cd__item-selection-indicator){--_wp-ui-menu-item-padding-inline-start:var(--wpds-dimension-padding-xs,4px);--wp-ui-menu-selection-indicator-track-size:var(--wpds-dimension-size-2xs,16px)}._8a84221d06e33c9f__list{--_wp-ui-menu-item-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--_wp-ui-menu-item-label-line-height)}._46df7e0b56cb9068__radio-group,._7062ece37a8d24ac__group,._8a84221d06e33c9f__list{--wp-ui-menu-group-prefix-gap:0px;display:grid;grid-template-columns:[item-padding-start] var(--wp-ui-menu-item-padding-inline,var(--_wp-ui-menu-item-padding-inline-start)) [selection-start] var(--wp-ui-menu-selection-indicator-track-size) [selection-end] var(--wp-ui-menu-selection-indicator-gap) [prefix-start] max-content [prefix-end] var(--wp-ui-menu-group-prefix-gap) [content-start] minmax(0,1fr) [content-end] var(--wp-ui-menu-item-padding-inline,var(--_wp-ui-menu-item-padding-inline-end)) [item-padding-end];min-width:0}._46df7e0b56cb9068__radio-group,._7062ece37a8d24ac__group{grid-column:1/-1}._46df7e0b56cb9068__radio-group:has(>._89882481a157cf79__item>._2d47a25cdef1addf__item-prefix),._7062ece37a8d24ac__group:has(>._89882481a157cf79__item>._2d47a25cdef1addf__item-prefix),._8a84221d06e33c9f__list:has(>._89882481a157cf79__item>._2d47a25cdef1addf__item-prefix){--wp-ui-menu-group-prefix-gap:var(--wpds-dimension-gap-xs,4px)}._64197a1f5dfaf53b__group-label{align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wpds-typography-line-height-xs,16px);min-height:var(--wpds-dimension-size-sm,24px);min-width:0;padding-block:var(--wpds-dimension-padding-xs,4px);text-transform:uppercase}._64197a1f5dfaf53b__group-label,._8f23904523387663__separator{grid-column:prefix-start/content-end;margin-inline:calc(var(--wp-ui-menu-group-head-padding-inline) - var(--_wp-ui-menu-group-head-padding-base))}._8f23904523387663__separator{background-color:var(--wpds-color-stroke-surface-neutral-weak,#f0f0f0);height:var(--wpds-border-width-xs,1px);margin-block:var(--wpds-dimension-gap-xs,4px)}@media (forced-colors:active){._8f23904523387663__separator{background-color:CanvasText}}._89882481a157cf79__item{--wp-ui-menu-item-height:var(--wpds-dimension-size-md,32px);--wp-ui-menu-item-padding-block:var(--wpds-dimension-padding-sm,8px);--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);align-content:center;align-items:first baseline;border-radius:var(--wpds-border-radius-sm,2px);column-gap:0;display:grid;grid-column:1/-1;grid-template-columns:[item-padding-start] var(--wp-ui-menu-item-padding-inline,var(--_wp-ui-menu-item-padding-inline-start)) [selection-start] var(--wp-ui-menu-selection-indicator-track-size) [selection-end] var(--wp-ui-menu-selection-indicator-gap) [prefix-start] max-content [prefix-end] var(--wp-ui-menu-group-prefix-gap) [content-start] minmax(0,1fr) [content-end] var(--wp-ui-menu-item-padding-inline,var(--_wp-ui-menu-item-padding-inline-end)) [item-padding-end];justify-content:stretch;min-height:var(--wp-ui-menu-item-height);min-width:0;padding-block:var(--wp-ui-menu-item-padding-block);row-gap:var(--wpds-dimension-gap-xs,4px);scroll-margin:var(--wp-ui-menu-popup-padding);text-decoration:none;user-select:none}._89882481a157cf79__item:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._89882481a157cf79__item[href]{cursor:pointer}@supports (grid-template-columns:subgrid){._89882481a157cf79__item{grid-template-columns:subgrid}}._89882481a157cf79__item[data-popup-open]:not([data-highlighted],[data-disabled],[aria-disabled=true]){background-color:var(--wpds-color-background-interactive-neutral-weak-active,#ececec)}@media (forced-colors:active){._89882481a157cf79__item[data-popup-open]:not([data-highlighted],[data-disabled],[aria-disabled=true]){--_gcd-div-outline:var(--wpds-border-width-xs,1px) solid GrayText}}._89882481a157cf79__item[data-highlighted]:not([data-disabled],[aria-disabled=true]){--_gcd-a-color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);background-color:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);outline:none}@media (forced-colors:active){._89882481a157cf79__item[data-highlighted]:not([data-disabled],[aria-disabled=true]){--_gcd-a-color:HighlightText;background-color:Highlight;color:HighlightText;forced-color-adjust:none}}._89882481a157cf79__item:is([data-disabled],[aria-disabled=true]){--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}._89882481a157cf79__item:is([data-disabled],[aria-disabled=true]):focus-visible{--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-a-outline:var(--_gcd-div-outline)}@media (forced-colors:active){._89882481a157cf79__item:is([data-disabled],[aria-disabled=true]){--_gcd-a-color:GrayText;color:GrayText}}._2d47a25cdef1addf__item-prefix,._955d04cfa67b21cd__item-selection-indicator,.ad745c3393f4fdca__item-content{grid-row:1}._2d47a25cdef1addf__item-prefix,._8028606eb25db58c__item-shortcut,._955d04cfa67b21cd__item-selection-indicator,.a8da907ad6fd910c__item-trailing,.f7479e9a031752c4__item-suffix{align-items:center;display:grid}._2d47a25cdef1addf__item-prefix:before,._8028606eb25db58c__item-shortcut:before,._955d04cfa67b21cd__item-selection-indicator:before,.a8da907ad6fd910c__item-trailing:before,.f7479e9a031752c4__item-suffix:before{content:\"​\";font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);grid-area:1/1;line-height:var(--_wp-ui-menu-item-label-line-height)}._731c3f4c24b37afc__accessory-content{align-items:center;display:flex;gap:var(--wpds-dimension-gap-xs,4px);grid-area:1/1}._955d04cfa67b21cd__item-selection-indicator{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);grid-column:selection-start/selection-end;justify-items:center;justify-self:center;margin-inline-end:var(--wpds-dimension-gap-xs,4px);pointer-events:none;position:relative;width:var(--wp-ui-menu-selection-indicator-size)}._955d04cfa67b21cd__item-selection-indicator[data-unchecked]{opacity:0}._54959f65c349221c__radio-selection-icon,._64dc78cc5d770af4__checkbox-selection-icon{grid-area:1/1}._64dc78cc5d770af4__checkbox-selection-icon{position:absolute}._54959f65c349221c__radio-selection-icon{fill:currentColor;height:var(--wpds-dimension-size-2xs,16px);width:var(--wpds-dimension-size-2xs,16px)}._2d47a25cdef1addf__item-prefix{grid-column:prefix-start/prefix-end;justify-content:center;min-width:0}.a2170b2da6c7f6ec__prefix-icon{flex-shrink:0}.ad745c3393f4fdca__item-content{align-items:first baseline;align-self:first baseline;box-sizing:border-box;display:grid;grid-column:prefix-start/content-end;grid-template-columns:[label-start] minmax(0,1fr) [label-end suffix-start] auto [suffix-end shortcut-start] auto [shortcut-end trailing-start] auto [trailing-end];min-width:0;pointer-events:none}.ad745c3393f4fdca__item-content._0261d9cdd25540c2__has-prefix{grid-column:content-start/content-end}.e9b3cbc9de50a43f__item-descriptions{align-self:start;display:flex;flex-direction:column;gap:var(--wpds-dimension-gap-xs,4px);grid-column:prefix-start/content-end;grid-row:2;min-width:0;pointer-events:none}._8ef0ddc726eef837__item-label{--_gcd-heading-color:currentColor;color:inherit;grid-column:label-start/label-end;min-width:0;overflow-wrap:anywhere}.e400f06e51151b6a__item-description{--_gcd-heading-color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);overflow-wrap:anywhere}.ad745c3393f4fdca__item-content>.f7479e9a031752c4__item-suffix{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);grid-column:suffix-start/suffix-end;margin-inline-start:var(--wpds-dimension-gap-md,12px)}.ad745c3393f4fdca__item-content>._8028606eb25db58c__item-shortcut{grid-column:shortcut-start/shortcut-end}.a8da907ad6fd910c__item-trailing,.ad745c3393f4fdca__item-content>._8028606eb25db58c__item-shortcut{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);margin-inline-start:var(--wpds-dimension-gap-md,12px)}.a8da907ad6fd910c__item-trailing{align-content:center;grid-column:trailing-start/trailing-end;height:var(--_wp-ui-menu-item-label-line-height)}._8ef0ddc726eef837__item-label+:is(.f7479e9a031752c4__item-suffix,._8028606eb25db58c__item-shortcut,.a8da907ad6fd910c__item-trailing){margin-inline-start:var(--wpds-dimension-gap-xl,24px)}._8028606eb25db58c__item-shortcut+.a8da907ad6fd910c__item-trailing{margin-inline-start:var(--wpds-dimension-gap-xs,4px)}.af0cb2a81407d830__submenu-chevron{margin-inline-end:calc(var(--wpds-dimension-gap-sm, 8px)*-1)}.af0cb2a81407d830__submenu-chevron:dir(rtl){transform:rotate(180deg)}._41a9e3ff812b9f2a__external-link-indicator{display:inline-block;font-weight:var(--wpds-typography-font-weight-default,400);line-height:1;margin-inline-start:var(--wpds-dimension-gap-xs,4px);text-decoration:none}._41a9e3ff812b9f2a__external-link-indicator:after{content:\"↗\"}._41a9e3ff812b9f2a__external-link-indicator:dir(rtl):after{content:\"↖\"}._89882481a157cf79__item:is([data-highlighted],[data-disabled],[aria-disabled=true]) ._955d04cfa67b21cd__item-selection-indicator,._89882481a157cf79__item:is([data-highlighted],[data-popup-open],[data-disabled],[aria-disabled=true]) :is(.e400f06e51151b6a__item-description,.f7479e9a031752c4__item-suffix,._8028606eb25db58c__item-shortcut,.a8da907ad6fd910c__item-trailing){--_gcd-heading-color:currentColor;color:inherit}}@layer compositions{._8ef0ddc726eef837__item-label,.e400f06e51151b6a__item-description{--_gcd-p-line-height:var(--_wp-ui-menu-item-label-line-height);line-height:var(--_wp-ui-menu-item-label-line-height)}}}");
	var style_module_default$17 = {
		"positioner": "e1213f3ef6e3da3a__positioner",
		"popup": "cd46e66e166cbe19__popup",
		"item-selection-indicator": "_955d04cfa67b21cd__item-selection-indicator",
		"is-root": "_2d74fa7f25b83675__is-root _069972d5e326bada__dropdown-motion",
		"is-submenu": "a6d422a593341b25__is-submenu _66136bf671f00b1f__dropdown-motion--fade-only",
		"list": "_8a84221d06e33c9f__list",
		"group": "_7062ece37a8d24ac__group",
		"radio-group": "_46df7e0b56cb9068__radio-group",
		"item": "_89882481a157cf79__item",
		"item-prefix": "_2d47a25cdef1addf__item-prefix",
		"group-label": "_64197a1f5dfaf53b__group-label",
		"separator": "_8f23904523387663__separator",
		"item-content": "ad745c3393f4fdca__item-content",
		"item-suffix": "f7479e9a031752c4__item-suffix",
		"item-shortcut": "_8028606eb25db58c__item-shortcut",
		"item-trailing": "a8da907ad6fd910c__item-trailing",
		"accessory-content": "_731c3f4c24b37afc__accessory-content",
		"checkbox-selection-icon": "_64dc78cc5d770af4__checkbox-selection-icon",
		"radio-selection-icon": "_54959f65c349221c__radio-selection-icon",
		"prefix-icon": "a2170b2da6c7f6ec__prefix-icon",
		"has-prefix": "_0261d9cdd25540c2__has-prefix",
		"item-descriptions": "e9b3cbc9de50a43f__item-descriptions",
		"item-label": "_8ef0ddc726eef837__item-label",
		"item-description": "e400f06e51151b6a__item-description",
		"submenu-chevron": "af0cb2a81407d830__submenu-chevron",
		"external-link-indicator": "_41a9e3ff812b9f2a__external-link-indicator"
	};
	/**
	* Renders a menu item that toggles a setting on or off.
	*/
	const CheckboxItem = (0, _wordpress_element.forwardRef)(function MenuCheckboxItem$1({ children, className, prefix, shortcut, suffix, "aria-describedby": ariaDescribedBy, "aria-keyshortcuts": ariaKeyShortcuts, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, ...props }, ref) {
		const { contentChildren, contentContextValue, itemAriaProps, shortcutDescriptionId } = useItemContent(children, {
			"aria-describedby": ariaDescribedBy,
			"aria-keyshortcuts": ariaKeyShortcuts,
			"aria-label": ariaLabel,
			"aria-labelledby": ariaLabelledBy,
			shortcut
		});
		return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(MenuCheckboxItem, {
			ref,
			...itemAriaProps,
			className: clsx(global_css_defense_module_default$2.div, resets_module_default$4["box-sizing"], style_module_default$17.item, className),
			...props,
			children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(MenuCheckboxItemIndicator, {
				keepMounted: true,
				className: style_module_default$17["item-selection-indicator"],
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, {
					icon: check_default,
					size: 20,
					className: style_module_default$17["checkbox-selection-icon"],
					"aria-hidden": "true"
				})
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MenuItemContentContext.Provider, {
				value: contentContextValue,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ItemContent, {
					prefix,
					shortcut,
					shortcutDescriptionId,
					suffix,
					children: contentChildren
				})
			})]
		});
	});

// packages/ui/build-module/menu/group.mjs
	const STYLE_HASH_ATTRIBUTE$18 = "data-wp-hash";
	/**
	* Returns the shared style runtime registry.
	*
	* The registry is stored on `globalThis` so separately bundled copies of this
	* package can coordinate through the same document and style maps.
	*
	* @return The shared runtime registry.
	*/
	function getRuntime$18() {
		const globalScope = globalThis;
		if (globalScope.__wpStyleRuntime) return globalScope.__wpStyleRuntime;
		globalScope.__wpStyleRuntime = {
			documents: /* @__PURE__ */ new Map(),
			styles: /* @__PURE__ */ new Map(),
			injectedStyles: /* @__PURE__ */ new WeakMap()
		};
		if (typeof document !== "undefined") registerDocument$18(document);
		return globalScope.__wpStyleRuntime;
	}
	/**
	* Checks whether a document already contains a style tag for a hash.
	*
	* @param targetDocument Document to inspect.
	* @param hash           Stable hash for the transformed CSS.
	*
	* @return Whether the style hash already exists in the document.
	*/
	function documentContainsStyleHash$18(targetDocument, hash) {
		if (!targetDocument.head) return false;
		for (const style of targetDocument.head.querySelectorAll(`style[${STYLE_HASH_ATTRIBUTE$18}]`)) if (style.getAttribute(STYLE_HASH_ATTRIBUTE$18) === hash) return true;
		return false;
	}
	/**
	* Injects a registered style into a document, unless that document already
	* contains a style tag for the same hash.
	*
	* @param targetDocument Document to inject the style into.
	* @param hash           Stable hash for the transformed CSS.
	* @param css            CSS text to inject.
	*/
	function injectStyle$18(targetDocument, hash, css) {
		if (!targetDocument.head) return;
		const runtime = getRuntime$18();
		let injectedStyles = runtime.injectedStyles.get(targetDocument);
		if (!injectedStyles) {
			injectedStyles = /* @__PURE__ */ new Set();
			runtime.injectedStyles.set(targetDocument, injectedStyles);
		}
		if (injectedStyles.has(hash)) return;
		if (documentContainsStyleHash$18(targetDocument, hash)) {
			injectedStyles.add(hash);
			return;
		}
		const style = targetDocument.createElement("style");
		style.setAttribute(STYLE_HASH_ATTRIBUTE$18, hash);
		style.appendChild(targetDocument.createTextNode(css));
		targetDocument.head.appendChild(style);
		injectedStyles.add(hash);
	}
	/**
	* Registers a document as a style injection target.
	*
	* Existing registered styles are replayed into the document immediately.
	* Documents are reference-counted so multiple providers can safely register the
	* same document without one cleanup removing it while another registration is
	* still active.
	*
	* @param targetDocument Document to receive registered styles.
	* @return Cleanup function that unregisters this document registration.
	*/
	function registerDocument$18(targetDocument) {
		const runtime = getRuntime$18();
		runtime.documents.set(targetDocument, (runtime.documents.get(targetDocument) ?? 0) + 1);
		for (const [hash, css] of runtime.styles) injectStyle$18(targetDocument, hash, css);
		return () => {
			const count = runtime.documents.get(targetDocument);
			if (count === void 0) return;
			if (count <= 1) {
				runtime.documents.delete(targetDocument);
				return;
			}
			runtime.documents.set(targetDocument, count - 1);
		};
	}
	/**
	* Registers a style and injects it into all registered documents.
	*
	* The hash is used as the deduplication key, so calling this repeatedly with
	* the same hash will not add duplicate style tags to a document.
	* Registered styles are retained for the lifetime of the page so they can be
	* replayed into documents that are registered later.
	*
	* @param hash Stable hash for the transformed CSS.
	* @param css  CSS text to inject.
	*/
	function registerStyle$18(hash, css) {
		const runtime = getRuntime$18();
		runtime.styles.set(hash, css);
		for (const targetDocument of runtime.documents.keys()) injectStyle$18(targetDocument, hash, css);
	}
	registerStyle$18("eca8cf2c9c", "@charset \"UTF-8\";@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._069972d5e326bada__dropdown-motion,._66136bf671f00b1f__dropdown-motion--fade-only{--wp-ui-dropdown-slide-distance:4px;--wp-ui-dropdown-slide-duration:var(--wpds-motion-duration-md,200ms);--wp-ui-dropdown-slide-easing:var(--wpds-motion-easing-expressive,cubic-bezier(0.25,0,0,1));--wp-ui-dropdown-fade-duration:var(--wpds-motion-duration-sm,100ms);--wp-ui-dropdown-fade-easing:linear;@media not (prefers-reduced-motion){transition-duration:var(--wp-ui-dropdown-slide-duration),var(--wp-ui-dropdown-fade-duration);transition-property:transform,opacity;transition-timing-function:var(--wp-ui-dropdown-slide-easing),var(--wp-ui-dropdown-fade-easing);will-change:transform,opacity}opacity:1;&[data-instant]{transition:none}&[data-ending-style],&[data-starting-style]{opacity:0}}._069972d5e326bada__dropdown-motion{transform:translate(0);&[data-side=bottom][data-ending-style],&[data-side=bottom][data-starting-style]{transform:translateY(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=top][data-ending-style],&[data-side=top][data-starting-style]{transform:translateY(var(--wp-ui-dropdown-slide-distance))}&[data-side=left][data-ending-style],&[data-side=left][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=right][data-ending-style],&[data-side=right][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=inline-start][data-ending-style],&[data-side=inline-start][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=inline-end][data-ending-style],&[data-side=inline-end][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-start][data-ending-style],&:dir(rtl)[data-side=inline-start][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-end][data-ending-style],&:dir(rtl)[data-side=inline-end][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}}}}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.e1213f3ef6e3da3a__positioner{z-index:var(--wp-ui-menu-z-index,initial)}.cd46e66e166cbe19__popup{--wp-ui-menu-popup-padding:var(--wpds-dimension-padding-xs,4px);--wp-ui-menu-min-width:160px;--wp-ui-menu-max-width:var(--_wp-ui-item-popup-max-width,var(--available-width));--_wp-ui-menu-item-padding-inline-start:var(--wpds-dimension-padding-sm,8px);--_wp-ui-menu-item-padding-inline-end:var(--wpds-dimension-padding-sm,8px);--_wp-ui-menu-group-head-padding-base:var(--wpds-dimension-padding-sm,8px);--wp-ui-menu-group-head-padding-inline:var(--_wp-ui-menu-group-head-padding-base);--wp-ui-menu-selection-indicator-track-size:0px;--wp-ui-menu-selection-indicator-size:var(--wpds-dimension-size-2xs,16px);--wp-ui-menu-selection-indicator-gap:0px;background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-md,0 2px 3px #0000000d,0 4px 5px #0000000a,0 12px 12px #00000008,0 16px 16px #00000005);max-height:min(var(--available-height),480px,60dvh);max-width:min(var(--available-width),var(--wp-ui-menu-max-width));min-width:min(var(--available-width),var(--wp-ui-menu-min-width));outline:none;overflow-block:auto;overscroll-behavior:none;padding:var(--wp-ui-menu-popup-padding);scroll-padding:var(--wp-ui-menu-popup-padding)}.cd46e66e166cbe19__popup:has(._955d04cfa67b21cd__item-selection-indicator){--_wp-ui-menu-item-padding-inline-start:var(--wpds-dimension-padding-xs,4px);--wp-ui-menu-selection-indicator-track-size:var(--wpds-dimension-size-2xs,16px)}._8a84221d06e33c9f__list{--_wp-ui-menu-item-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--_wp-ui-menu-item-label-line-height)}._46df7e0b56cb9068__radio-group,._7062ece37a8d24ac__group,._8a84221d06e33c9f__list{--wp-ui-menu-group-prefix-gap:0px;display:grid;grid-template-columns:[item-padding-start] var(--wp-ui-menu-item-padding-inline,var(--_wp-ui-menu-item-padding-inline-start)) [selection-start] var(--wp-ui-menu-selection-indicator-track-size) [selection-end] var(--wp-ui-menu-selection-indicator-gap) [prefix-start] max-content [prefix-end] var(--wp-ui-menu-group-prefix-gap) [content-start] minmax(0,1fr) [content-end] var(--wp-ui-menu-item-padding-inline,var(--_wp-ui-menu-item-padding-inline-end)) [item-padding-end];min-width:0}._46df7e0b56cb9068__radio-group,._7062ece37a8d24ac__group{grid-column:1/-1}._46df7e0b56cb9068__radio-group:has(>._89882481a157cf79__item>._2d47a25cdef1addf__item-prefix),._7062ece37a8d24ac__group:has(>._89882481a157cf79__item>._2d47a25cdef1addf__item-prefix),._8a84221d06e33c9f__list:has(>._89882481a157cf79__item>._2d47a25cdef1addf__item-prefix){--wp-ui-menu-group-prefix-gap:var(--wpds-dimension-gap-xs,4px)}._64197a1f5dfaf53b__group-label{align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wpds-typography-line-height-xs,16px);min-height:var(--wpds-dimension-size-sm,24px);min-width:0;padding-block:var(--wpds-dimension-padding-xs,4px);text-transform:uppercase}._64197a1f5dfaf53b__group-label,._8f23904523387663__separator{grid-column:prefix-start/content-end;margin-inline:calc(var(--wp-ui-menu-group-head-padding-inline) - var(--_wp-ui-menu-group-head-padding-base))}._8f23904523387663__separator{background-color:var(--wpds-color-stroke-surface-neutral-weak,#f0f0f0);height:var(--wpds-border-width-xs,1px);margin-block:var(--wpds-dimension-gap-xs,4px)}@media (forced-colors:active){._8f23904523387663__separator{background-color:CanvasText}}._89882481a157cf79__item{--wp-ui-menu-item-height:var(--wpds-dimension-size-md,32px);--wp-ui-menu-item-padding-block:var(--wpds-dimension-padding-sm,8px);--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);align-content:center;align-items:first baseline;border-radius:var(--wpds-border-radius-sm,2px);column-gap:0;display:grid;grid-column:1/-1;grid-template-columns:[item-padding-start] var(--wp-ui-menu-item-padding-inline,var(--_wp-ui-menu-item-padding-inline-start)) [selection-start] var(--wp-ui-menu-selection-indicator-track-size) [selection-end] var(--wp-ui-menu-selection-indicator-gap) [prefix-start] max-content [prefix-end] var(--wp-ui-menu-group-prefix-gap) [content-start] minmax(0,1fr) [content-end] var(--wp-ui-menu-item-padding-inline,var(--_wp-ui-menu-item-padding-inline-end)) [item-padding-end];justify-content:stretch;min-height:var(--wp-ui-menu-item-height);min-width:0;padding-block:var(--wp-ui-menu-item-padding-block);row-gap:var(--wpds-dimension-gap-xs,4px);scroll-margin:var(--wp-ui-menu-popup-padding);text-decoration:none;user-select:none}._89882481a157cf79__item:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._89882481a157cf79__item[href]{cursor:pointer}@supports (grid-template-columns:subgrid){._89882481a157cf79__item{grid-template-columns:subgrid}}._89882481a157cf79__item[data-popup-open]:not([data-highlighted],[data-disabled],[aria-disabled=true]){background-color:var(--wpds-color-background-interactive-neutral-weak-active,#ececec)}@media (forced-colors:active){._89882481a157cf79__item[data-popup-open]:not([data-highlighted],[data-disabled],[aria-disabled=true]){--_gcd-div-outline:var(--wpds-border-width-xs,1px) solid GrayText}}._89882481a157cf79__item[data-highlighted]:not([data-disabled],[aria-disabled=true]){--_gcd-a-color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);background-color:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);outline:none}@media (forced-colors:active){._89882481a157cf79__item[data-highlighted]:not([data-disabled],[aria-disabled=true]){--_gcd-a-color:HighlightText;background-color:Highlight;color:HighlightText;forced-color-adjust:none}}._89882481a157cf79__item:is([data-disabled],[aria-disabled=true]){--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}._89882481a157cf79__item:is([data-disabled],[aria-disabled=true]):focus-visible{--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-a-outline:var(--_gcd-div-outline)}@media (forced-colors:active){._89882481a157cf79__item:is([data-disabled],[aria-disabled=true]){--_gcd-a-color:GrayText;color:GrayText}}._2d47a25cdef1addf__item-prefix,._955d04cfa67b21cd__item-selection-indicator,.ad745c3393f4fdca__item-content{grid-row:1}._2d47a25cdef1addf__item-prefix,._8028606eb25db58c__item-shortcut,._955d04cfa67b21cd__item-selection-indicator,.a8da907ad6fd910c__item-trailing,.f7479e9a031752c4__item-suffix{align-items:center;display:grid}._2d47a25cdef1addf__item-prefix:before,._8028606eb25db58c__item-shortcut:before,._955d04cfa67b21cd__item-selection-indicator:before,.a8da907ad6fd910c__item-trailing:before,.f7479e9a031752c4__item-suffix:before{content:\"​\";font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);grid-area:1/1;line-height:var(--_wp-ui-menu-item-label-line-height)}._731c3f4c24b37afc__accessory-content{align-items:center;display:flex;gap:var(--wpds-dimension-gap-xs,4px);grid-area:1/1}._955d04cfa67b21cd__item-selection-indicator{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);grid-column:selection-start/selection-end;justify-items:center;justify-self:center;margin-inline-end:var(--wpds-dimension-gap-xs,4px);pointer-events:none;position:relative;width:var(--wp-ui-menu-selection-indicator-size)}._955d04cfa67b21cd__item-selection-indicator[data-unchecked]{opacity:0}._54959f65c349221c__radio-selection-icon,._64dc78cc5d770af4__checkbox-selection-icon{grid-area:1/1}._64dc78cc5d770af4__checkbox-selection-icon{position:absolute}._54959f65c349221c__radio-selection-icon{fill:currentColor;height:var(--wpds-dimension-size-2xs,16px);width:var(--wpds-dimension-size-2xs,16px)}._2d47a25cdef1addf__item-prefix{grid-column:prefix-start/prefix-end;justify-content:center;min-width:0}.a2170b2da6c7f6ec__prefix-icon{flex-shrink:0}.ad745c3393f4fdca__item-content{align-items:first baseline;align-self:first baseline;box-sizing:border-box;display:grid;grid-column:prefix-start/content-end;grid-template-columns:[label-start] minmax(0,1fr) [label-end suffix-start] auto [suffix-end shortcut-start] auto [shortcut-end trailing-start] auto [trailing-end];min-width:0;pointer-events:none}.ad745c3393f4fdca__item-content._0261d9cdd25540c2__has-prefix{grid-column:content-start/content-end}.e9b3cbc9de50a43f__item-descriptions{align-self:start;display:flex;flex-direction:column;gap:var(--wpds-dimension-gap-xs,4px);grid-column:prefix-start/content-end;grid-row:2;min-width:0;pointer-events:none}._8ef0ddc726eef837__item-label{--_gcd-heading-color:currentColor;color:inherit;grid-column:label-start/label-end;min-width:0;overflow-wrap:anywhere}.e400f06e51151b6a__item-description{--_gcd-heading-color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);overflow-wrap:anywhere}.ad745c3393f4fdca__item-content>.f7479e9a031752c4__item-suffix{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);grid-column:suffix-start/suffix-end;margin-inline-start:var(--wpds-dimension-gap-md,12px)}.ad745c3393f4fdca__item-content>._8028606eb25db58c__item-shortcut{grid-column:shortcut-start/shortcut-end}.a8da907ad6fd910c__item-trailing,.ad745c3393f4fdca__item-content>._8028606eb25db58c__item-shortcut{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);margin-inline-start:var(--wpds-dimension-gap-md,12px)}.a8da907ad6fd910c__item-trailing{align-content:center;grid-column:trailing-start/trailing-end;height:var(--_wp-ui-menu-item-label-line-height)}._8ef0ddc726eef837__item-label+:is(.f7479e9a031752c4__item-suffix,._8028606eb25db58c__item-shortcut,.a8da907ad6fd910c__item-trailing){margin-inline-start:var(--wpds-dimension-gap-xl,24px)}._8028606eb25db58c__item-shortcut+.a8da907ad6fd910c__item-trailing{margin-inline-start:var(--wpds-dimension-gap-xs,4px)}.af0cb2a81407d830__submenu-chevron{margin-inline-end:calc(var(--wpds-dimension-gap-sm, 8px)*-1)}.af0cb2a81407d830__submenu-chevron:dir(rtl){transform:rotate(180deg)}._41a9e3ff812b9f2a__external-link-indicator{display:inline-block;font-weight:var(--wpds-typography-font-weight-default,400);line-height:1;margin-inline-start:var(--wpds-dimension-gap-xs,4px);text-decoration:none}._41a9e3ff812b9f2a__external-link-indicator:after{content:\"↗\"}._41a9e3ff812b9f2a__external-link-indicator:dir(rtl):after{content:\"↖\"}._89882481a157cf79__item:is([data-highlighted],[data-disabled],[aria-disabled=true]) ._955d04cfa67b21cd__item-selection-indicator,._89882481a157cf79__item:is([data-highlighted],[data-popup-open],[data-disabled],[aria-disabled=true]) :is(.e400f06e51151b6a__item-description,.f7479e9a031752c4__item-suffix,._8028606eb25db58c__item-shortcut,.a8da907ad6fd910c__item-trailing){--_gcd-heading-color:currentColor;color:inherit}}@layer compositions{._8ef0ddc726eef837__item-label,.e400f06e51151b6a__item-description{--_gcd-p-line-height:var(--_wp-ui-menu-item-label-line-height);line-height:var(--_wp-ui-menu-item-label-line-height)}}}");
	var style_module_default$16 = {
		"positioner": "e1213f3ef6e3da3a__positioner",
		"popup": "cd46e66e166cbe19__popup",
		"item-selection-indicator": "_955d04cfa67b21cd__item-selection-indicator",
		"is-root": "_2d74fa7f25b83675__is-root _069972d5e326bada__dropdown-motion",
		"is-submenu": "a6d422a593341b25__is-submenu _66136bf671f00b1f__dropdown-motion--fade-only",
		"list": "_8a84221d06e33c9f__list",
		"group": "_7062ece37a8d24ac__group",
		"radio-group": "_46df7e0b56cb9068__radio-group",
		"item": "_89882481a157cf79__item",
		"item-prefix": "_2d47a25cdef1addf__item-prefix",
		"group-label": "_64197a1f5dfaf53b__group-label",
		"separator": "_8f23904523387663__separator",
		"item-content": "ad745c3393f4fdca__item-content",
		"item-suffix": "f7479e9a031752c4__item-suffix",
		"item-shortcut": "_8028606eb25db58c__item-shortcut",
		"item-trailing": "a8da907ad6fd910c__item-trailing",
		"accessory-content": "_731c3f4c24b37afc__accessory-content",
		"checkbox-selection-icon": "_64dc78cc5d770af4__checkbox-selection-icon",
		"radio-selection-icon": "_54959f65c349221c__radio-selection-icon",
		"prefix-icon": "a2170b2da6c7f6ec__prefix-icon",
		"has-prefix": "_0261d9cdd25540c2__has-prefix",
		"item-descriptions": "e9b3cbc9de50a43f__item-descriptions",
		"item-label": "_8ef0ddc726eef837__item-label",
		"item-description": "e400f06e51151b6a__item-description",
		"submenu-chevron": "af0cb2a81407d830__submenu-chevron",
		"external-link-indicator": "_41a9e3ff812b9f2a__external-link-indicator"
	};
	/**
	* Groups related menu items with a corresponding label.
	*
	* Use `Menu.RadioGroup` instead for radio items. Do not nest `Menu.Group` and
	* `Menu.RadioGroup` within each other in the same menu. They can be siblings.
	*/
	const Group = (0, _wordpress_element.forwardRef)(function MenuGroup$2({ className, ...props }, ref) {
		if (useMenuGroupContext() === "radio-group") throw new Error("Menu.Group: Cannot be nested inside Menu.RadioGroup. Remove Menu.Group and put Menu.GroupLabel and Menu.RadioItem directly inside Menu.RadioGroup.");
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MenuGroupContext.Provider, {
			value: "group",
			children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MenuGroup, {
				ref,
				className: clsx(style_module_default$16.group, className),
				...props
			})
		});
	});

// packages/ui/build-module/menu/group-label.mjs
	const STYLE_HASH_ATTRIBUTE$17 = "data-wp-hash";
	/**
	* Returns the shared style runtime registry.
	*
	* The registry is stored on `globalThis` so separately bundled copies of this
	* package can coordinate through the same document and style maps.
	*
	* @return The shared runtime registry.
	*/
	function getRuntime$17() {
		const globalScope = globalThis;
		if (globalScope.__wpStyleRuntime) return globalScope.__wpStyleRuntime;
		globalScope.__wpStyleRuntime = {
			documents: /* @__PURE__ */ new Map(),
			styles: /* @__PURE__ */ new Map(),
			injectedStyles: /* @__PURE__ */ new WeakMap()
		};
		if (typeof document !== "undefined") registerDocument$17(document);
		return globalScope.__wpStyleRuntime;
	}
	/**
	* Checks whether a document already contains a style tag for a hash.
	*
	* @param targetDocument Document to inspect.
	* @param hash           Stable hash for the transformed CSS.
	*
	* @return Whether the style hash already exists in the document.
	*/
	function documentContainsStyleHash$17(targetDocument, hash) {
		if (!targetDocument.head) return false;
		for (const style of targetDocument.head.querySelectorAll(`style[${STYLE_HASH_ATTRIBUTE$17}]`)) if (style.getAttribute(STYLE_HASH_ATTRIBUTE$17) === hash) return true;
		return false;
	}
	/**
	* Injects a registered style into a document, unless that document already
	* contains a style tag for the same hash.
	*
	* @param targetDocument Document to inject the style into.
	* @param hash           Stable hash for the transformed CSS.
	* @param css            CSS text to inject.
	*/
	function injectStyle$17(targetDocument, hash, css) {
		if (!targetDocument.head) return;
		const runtime = getRuntime$17();
		let injectedStyles = runtime.injectedStyles.get(targetDocument);
		if (!injectedStyles) {
			injectedStyles = /* @__PURE__ */ new Set();
			runtime.injectedStyles.set(targetDocument, injectedStyles);
		}
		if (injectedStyles.has(hash)) return;
		if (documentContainsStyleHash$17(targetDocument, hash)) {
			injectedStyles.add(hash);
			return;
		}
		const style = targetDocument.createElement("style");
		style.setAttribute(STYLE_HASH_ATTRIBUTE$17, hash);
		style.appendChild(targetDocument.createTextNode(css));
		targetDocument.head.appendChild(style);
		injectedStyles.add(hash);
	}
	/**
	* Registers a document as a style injection target.
	*
	* Existing registered styles are replayed into the document immediately.
	* Documents are reference-counted so multiple providers can safely register the
	* same document without one cleanup removing it while another registration is
	* still active.
	*
	* @param targetDocument Document to receive registered styles.
	* @return Cleanup function that unregisters this document registration.
	*/
	function registerDocument$17(targetDocument) {
		const runtime = getRuntime$17();
		runtime.documents.set(targetDocument, (runtime.documents.get(targetDocument) ?? 0) + 1);
		for (const [hash, css] of runtime.styles) injectStyle$17(targetDocument, hash, css);
		return () => {
			const count = runtime.documents.get(targetDocument);
			if (count === void 0) return;
			if (count <= 1) {
				runtime.documents.delete(targetDocument);
				return;
			}
			runtime.documents.set(targetDocument, count - 1);
		};
	}
	/**
	* Registers a style and injects it into all registered documents.
	*
	* The hash is used as the deduplication key, so calling this repeatedly with
	* the same hash will not add duplicate style tags to a document.
	* Registered styles are retained for the lifetime of the page so they can be
	* replayed into documents that are registered later.
	*
	* @param hash Stable hash for the transformed CSS.
	* @param css  CSS text to inject.
	*/
	function registerStyle$17(hash, css) {
		const runtime = getRuntime$17();
		runtime.styles.set(hash, css);
		for (const targetDocument of runtime.documents.keys()) injectStyle$17(targetDocument, hash, css);
	}
	registerStyle$17("eca8cf2c9c", "@charset \"UTF-8\";@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._069972d5e326bada__dropdown-motion,._66136bf671f00b1f__dropdown-motion--fade-only{--wp-ui-dropdown-slide-distance:4px;--wp-ui-dropdown-slide-duration:var(--wpds-motion-duration-md,200ms);--wp-ui-dropdown-slide-easing:var(--wpds-motion-easing-expressive,cubic-bezier(0.25,0,0,1));--wp-ui-dropdown-fade-duration:var(--wpds-motion-duration-sm,100ms);--wp-ui-dropdown-fade-easing:linear;@media not (prefers-reduced-motion){transition-duration:var(--wp-ui-dropdown-slide-duration),var(--wp-ui-dropdown-fade-duration);transition-property:transform,opacity;transition-timing-function:var(--wp-ui-dropdown-slide-easing),var(--wp-ui-dropdown-fade-easing);will-change:transform,opacity}opacity:1;&[data-instant]{transition:none}&[data-ending-style],&[data-starting-style]{opacity:0}}._069972d5e326bada__dropdown-motion{transform:translate(0);&[data-side=bottom][data-ending-style],&[data-side=bottom][data-starting-style]{transform:translateY(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=top][data-ending-style],&[data-side=top][data-starting-style]{transform:translateY(var(--wp-ui-dropdown-slide-distance))}&[data-side=left][data-ending-style],&[data-side=left][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=right][data-ending-style],&[data-side=right][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=inline-start][data-ending-style],&[data-side=inline-start][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=inline-end][data-ending-style],&[data-side=inline-end][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-start][data-ending-style],&:dir(rtl)[data-side=inline-start][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-end][data-ending-style],&:dir(rtl)[data-side=inline-end][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}}}}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.e1213f3ef6e3da3a__positioner{z-index:var(--wp-ui-menu-z-index,initial)}.cd46e66e166cbe19__popup{--wp-ui-menu-popup-padding:var(--wpds-dimension-padding-xs,4px);--wp-ui-menu-min-width:160px;--wp-ui-menu-max-width:var(--_wp-ui-item-popup-max-width,var(--available-width));--_wp-ui-menu-item-padding-inline-start:var(--wpds-dimension-padding-sm,8px);--_wp-ui-menu-item-padding-inline-end:var(--wpds-dimension-padding-sm,8px);--_wp-ui-menu-group-head-padding-base:var(--wpds-dimension-padding-sm,8px);--wp-ui-menu-group-head-padding-inline:var(--_wp-ui-menu-group-head-padding-base);--wp-ui-menu-selection-indicator-track-size:0px;--wp-ui-menu-selection-indicator-size:var(--wpds-dimension-size-2xs,16px);--wp-ui-menu-selection-indicator-gap:0px;background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-md,0 2px 3px #0000000d,0 4px 5px #0000000a,0 12px 12px #00000008,0 16px 16px #00000005);max-height:min(var(--available-height),480px,60dvh);max-width:min(var(--available-width),var(--wp-ui-menu-max-width));min-width:min(var(--available-width),var(--wp-ui-menu-min-width));outline:none;overflow-block:auto;overscroll-behavior:none;padding:var(--wp-ui-menu-popup-padding);scroll-padding:var(--wp-ui-menu-popup-padding)}.cd46e66e166cbe19__popup:has(._955d04cfa67b21cd__item-selection-indicator){--_wp-ui-menu-item-padding-inline-start:var(--wpds-dimension-padding-xs,4px);--wp-ui-menu-selection-indicator-track-size:var(--wpds-dimension-size-2xs,16px)}._8a84221d06e33c9f__list{--_wp-ui-menu-item-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--_wp-ui-menu-item-label-line-height)}._46df7e0b56cb9068__radio-group,._7062ece37a8d24ac__group,._8a84221d06e33c9f__list{--wp-ui-menu-group-prefix-gap:0px;display:grid;grid-template-columns:[item-padding-start] var(--wp-ui-menu-item-padding-inline,var(--_wp-ui-menu-item-padding-inline-start)) [selection-start] var(--wp-ui-menu-selection-indicator-track-size) [selection-end] var(--wp-ui-menu-selection-indicator-gap) [prefix-start] max-content [prefix-end] var(--wp-ui-menu-group-prefix-gap) [content-start] minmax(0,1fr) [content-end] var(--wp-ui-menu-item-padding-inline,var(--_wp-ui-menu-item-padding-inline-end)) [item-padding-end];min-width:0}._46df7e0b56cb9068__radio-group,._7062ece37a8d24ac__group{grid-column:1/-1}._46df7e0b56cb9068__radio-group:has(>._89882481a157cf79__item>._2d47a25cdef1addf__item-prefix),._7062ece37a8d24ac__group:has(>._89882481a157cf79__item>._2d47a25cdef1addf__item-prefix),._8a84221d06e33c9f__list:has(>._89882481a157cf79__item>._2d47a25cdef1addf__item-prefix){--wp-ui-menu-group-prefix-gap:var(--wpds-dimension-gap-xs,4px)}._64197a1f5dfaf53b__group-label{align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wpds-typography-line-height-xs,16px);min-height:var(--wpds-dimension-size-sm,24px);min-width:0;padding-block:var(--wpds-dimension-padding-xs,4px);text-transform:uppercase}._64197a1f5dfaf53b__group-label,._8f23904523387663__separator{grid-column:prefix-start/content-end;margin-inline:calc(var(--wp-ui-menu-group-head-padding-inline) - var(--_wp-ui-menu-group-head-padding-base))}._8f23904523387663__separator{background-color:var(--wpds-color-stroke-surface-neutral-weak,#f0f0f0);height:var(--wpds-border-width-xs,1px);margin-block:var(--wpds-dimension-gap-xs,4px)}@media (forced-colors:active){._8f23904523387663__separator{background-color:CanvasText}}._89882481a157cf79__item{--wp-ui-menu-item-height:var(--wpds-dimension-size-md,32px);--wp-ui-menu-item-padding-block:var(--wpds-dimension-padding-sm,8px);--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);align-content:center;align-items:first baseline;border-radius:var(--wpds-border-radius-sm,2px);column-gap:0;display:grid;grid-column:1/-1;grid-template-columns:[item-padding-start] var(--wp-ui-menu-item-padding-inline,var(--_wp-ui-menu-item-padding-inline-start)) [selection-start] var(--wp-ui-menu-selection-indicator-track-size) [selection-end] var(--wp-ui-menu-selection-indicator-gap) [prefix-start] max-content [prefix-end] var(--wp-ui-menu-group-prefix-gap) [content-start] minmax(0,1fr) [content-end] var(--wp-ui-menu-item-padding-inline,var(--_wp-ui-menu-item-padding-inline-end)) [item-padding-end];justify-content:stretch;min-height:var(--wp-ui-menu-item-height);min-width:0;padding-block:var(--wp-ui-menu-item-padding-block);row-gap:var(--wpds-dimension-gap-xs,4px);scroll-margin:var(--wp-ui-menu-popup-padding);text-decoration:none;user-select:none}._89882481a157cf79__item:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._89882481a157cf79__item[href]{cursor:pointer}@supports (grid-template-columns:subgrid){._89882481a157cf79__item{grid-template-columns:subgrid}}._89882481a157cf79__item[data-popup-open]:not([data-highlighted],[data-disabled],[aria-disabled=true]){background-color:var(--wpds-color-background-interactive-neutral-weak-active,#ececec)}@media (forced-colors:active){._89882481a157cf79__item[data-popup-open]:not([data-highlighted],[data-disabled],[aria-disabled=true]){--_gcd-div-outline:var(--wpds-border-width-xs,1px) solid GrayText}}._89882481a157cf79__item[data-highlighted]:not([data-disabled],[aria-disabled=true]){--_gcd-a-color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);background-color:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);outline:none}@media (forced-colors:active){._89882481a157cf79__item[data-highlighted]:not([data-disabled],[aria-disabled=true]){--_gcd-a-color:HighlightText;background-color:Highlight;color:HighlightText;forced-color-adjust:none}}._89882481a157cf79__item:is([data-disabled],[aria-disabled=true]){--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}._89882481a157cf79__item:is([data-disabled],[aria-disabled=true]):focus-visible{--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-a-outline:var(--_gcd-div-outline)}@media (forced-colors:active){._89882481a157cf79__item:is([data-disabled],[aria-disabled=true]){--_gcd-a-color:GrayText;color:GrayText}}._2d47a25cdef1addf__item-prefix,._955d04cfa67b21cd__item-selection-indicator,.ad745c3393f4fdca__item-content{grid-row:1}._2d47a25cdef1addf__item-prefix,._8028606eb25db58c__item-shortcut,._955d04cfa67b21cd__item-selection-indicator,.a8da907ad6fd910c__item-trailing,.f7479e9a031752c4__item-suffix{align-items:center;display:grid}._2d47a25cdef1addf__item-prefix:before,._8028606eb25db58c__item-shortcut:before,._955d04cfa67b21cd__item-selection-indicator:before,.a8da907ad6fd910c__item-trailing:before,.f7479e9a031752c4__item-suffix:before{content:\"​\";font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);grid-area:1/1;line-height:var(--_wp-ui-menu-item-label-line-height)}._731c3f4c24b37afc__accessory-content{align-items:center;display:flex;gap:var(--wpds-dimension-gap-xs,4px);grid-area:1/1}._955d04cfa67b21cd__item-selection-indicator{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);grid-column:selection-start/selection-end;justify-items:center;justify-self:center;margin-inline-end:var(--wpds-dimension-gap-xs,4px);pointer-events:none;position:relative;width:var(--wp-ui-menu-selection-indicator-size)}._955d04cfa67b21cd__item-selection-indicator[data-unchecked]{opacity:0}._54959f65c349221c__radio-selection-icon,._64dc78cc5d770af4__checkbox-selection-icon{grid-area:1/1}._64dc78cc5d770af4__checkbox-selection-icon{position:absolute}._54959f65c349221c__radio-selection-icon{fill:currentColor;height:var(--wpds-dimension-size-2xs,16px);width:var(--wpds-dimension-size-2xs,16px)}._2d47a25cdef1addf__item-prefix{grid-column:prefix-start/prefix-end;justify-content:center;min-width:0}.a2170b2da6c7f6ec__prefix-icon{flex-shrink:0}.ad745c3393f4fdca__item-content{align-items:first baseline;align-self:first baseline;box-sizing:border-box;display:grid;grid-column:prefix-start/content-end;grid-template-columns:[label-start] minmax(0,1fr) [label-end suffix-start] auto [suffix-end shortcut-start] auto [shortcut-end trailing-start] auto [trailing-end];min-width:0;pointer-events:none}.ad745c3393f4fdca__item-content._0261d9cdd25540c2__has-prefix{grid-column:content-start/content-end}.e9b3cbc9de50a43f__item-descriptions{align-self:start;display:flex;flex-direction:column;gap:var(--wpds-dimension-gap-xs,4px);grid-column:prefix-start/content-end;grid-row:2;min-width:0;pointer-events:none}._8ef0ddc726eef837__item-label{--_gcd-heading-color:currentColor;color:inherit;grid-column:label-start/label-end;min-width:0;overflow-wrap:anywhere}.e400f06e51151b6a__item-description{--_gcd-heading-color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);overflow-wrap:anywhere}.ad745c3393f4fdca__item-content>.f7479e9a031752c4__item-suffix{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);grid-column:suffix-start/suffix-end;margin-inline-start:var(--wpds-dimension-gap-md,12px)}.ad745c3393f4fdca__item-content>._8028606eb25db58c__item-shortcut{grid-column:shortcut-start/shortcut-end}.a8da907ad6fd910c__item-trailing,.ad745c3393f4fdca__item-content>._8028606eb25db58c__item-shortcut{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);margin-inline-start:var(--wpds-dimension-gap-md,12px)}.a8da907ad6fd910c__item-trailing{align-content:center;grid-column:trailing-start/trailing-end;height:var(--_wp-ui-menu-item-label-line-height)}._8ef0ddc726eef837__item-label+:is(.f7479e9a031752c4__item-suffix,._8028606eb25db58c__item-shortcut,.a8da907ad6fd910c__item-trailing){margin-inline-start:var(--wpds-dimension-gap-xl,24px)}._8028606eb25db58c__item-shortcut+.a8da907ad6fd910c__item-trailing{margin-inline-start:var(--wpds-dimension-gap-xs,4px)}.af0cb2a81407d830__submenu-chevron{margin-inline-end:calc(var(--wpds-dimension-gap-sm, 8px)*-1)}.af0cb2a81407d830__submenu-chevron:dir(rtl){transform:rotate(180deg)}._41a9e3ff812b9f2a__external-link-indicator{display:inline-block;font-weight:var(--wpds-typography-font-weight-default,400);line-height:1;margin-inline-start:var(--wpds-dimension-gap-xs,4px);text-decoration:none}._41a9e3ff812b9f2a__external-link-indicator:after{content:\"↗\"}._41a9e3ff812b9f2a__external-link-indicator:dir(rtl):after{content:\"↖\"}._89882481a157cf79__item:is([data-highlighted],[data-disabled],[aria-disabled=true]) ._955d04cfa67b21cd__item-selection-indicator,._89882481a157cf79__item:is([data-highlighted],[data-popup-open],[data-disabled],[aria-disabled=true]) :is(.e400f06e51151b6a__item-description,.f7479e9a031752c4__item-suffix,._8028606eb25db58c__item-shortcut,.a8da907ad6fd910c__item-trailing){--_gcd-heading-color:currentColor;color:inherit}}@layer compositions{._8ef0ddc726eef837__item-label,.e400f06e51151b6a__item-description{--_gcd-p-line-height:var(--_wp-ui-menu-item-label-line-height);line-height:var(--_wp-ui-menu-item-label-line-height)}}}");
	var style_module_default$15 = {
		"positioner": "e1213f3ef6e3da3a__positioner",
		"popup": "cd46e66e166cbe19__popup",
		"item-selection-indicator": "_955d04cfa67b21cd__item-selection-indicator",
		"is-root": "_2d74fa7f25b83675__is-root _069972d5e326bada__dropdown-motion",
		"is-submenu": "a6d422a593341b25__is-submenu _66136bf671f00b1f__dropdown-motion--fade-only",
		"list": "_8a84221d06e33c9f__list",
		"group": "_7062ece37a8d24ac__group",
		"radio-group": "_46df7e0b56cb9068__radio-group",
		"item": "_89882481a157cf79__item",
		"item-prefix": "_2d47a25cdef1addf__item-prefix",
		"group-label": "_64197a1f5dfaf53b__group-label",
		"separator": "_8f23904523387663__separator",
		"item-content": "ad745c3393f4fdca__item-content",
		"item-suffix": "f7479e9a031752c4__item-suffix",
		"item-shortcut": "_8028606eb25db58c__item-shortcut",
		"item-trailing": "a8da907ad6fd910c__item-trailing",
		"accessory-content": "_731c3f4c24b37afc__accessory-content",
		"checkbox-selection-icon": "_64dc78cc5d770af4__checkbox-selection-icon",
		"radio-selection-icon": "_54959f65c349221c__radio-selection-icon",
		"prefix-icon": "a2170b2da6c7f6ec__prefix-icon",
		"has-prefix": "_0261d9cdd25540c2__has-prefix",
		"item-descriptions": "e9b3cbc9de50a43f__item-descriptions",
		"item-label": "_8ef0ddc726eef837__item-label",
		"item-description": "e400f06e51151b6a__item-description",
		"submenu-chevron": "af0cb2a81407d830__submenu-chevron",
		"external-link-indicator": "_41a9e3ff812b9f2a__external-link-indicator"
	};
	/**
	* Renders an accessible label for a menu group.
	*
	* Place it inside the `Menu.Group` or `Menu.RadioGroup` it labels. A label in
	* an outer group does not label an inner group.
	*/
	const GroupLabel = (0, _wordpress_element.forwardRef)(function MenuGroupLabel$1({ className, ...props }, ref) {
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MenuGroupLabel, {
			ref,
			className: clsx(style_module_default$15["group-label"], className),
			...props
		});
	});

// packages/ui/build-module/menu/link-item.mjs
	const STYLE_HASH_ATTRIBUTE$16 = "data-wp-hash";
	/**
	* Returns the shared style runtime registry.
	*
	* The registry is stored on `globalThis` so separately bundled copies of this
	* package can coordinate through the same document and style maps.
	*
	* @return The shared runtime registry.
	*/
	function getRuntime$16() {
		const globalScope = globalThis;
		if (globalScope.__wpStyleRuntime) return globalScope.__wpStyleRuntime;
		globalScope.__wpStyleRuntime = {
			documents: /* @__PURE__ */ new Map(),
			styles: /* @__PURE__ */ new Map(),
			injectedStyles: /* @__PURE__ */ new WeakMap()
		};
		if (typeof document !== "undefined") registerDocument$16(document);
		return globalScope.__wpStyleRuntime;
	}
	/**
	* Checks whether a document already contains a style tag for a hash.
	*
	* @param targetDocument Document to inspect.
	* @param hash           Stable hash for the transformed CSS.
	*
	* @return Whether the style hash already exists in the document.
	*/
	function documentContainsStyleHash$16(targetDocument, hash) {
		if (!targetDocument.head) return false;
		for (const style of targetDocument.head.querySelectorAll(`style[${STYLE_HASH_ATTRIBUTE$16}]`)) if (style.getAttribute(STYLE_HASH_ATTRIBUTE$16) === hash) return true;
		return false;
	}
	/**
	* Injects a registered style into a document, unless that document already
	* contains a style tag for the same hash.
	*
	* @param targetDocument Document to inject the style into.
	* @param hash           Stable hash for the transformed CSS.
	* @param css            CSS text to inject.
	*/
	function injectStyle$16(targetDocument, hash, css) {
		if (!targetDocument.head) return;
		const runtime = getRuntime$16();
		let injectedStyles = runtime.injectedStyles.get(targetDocument);
		if (!injectedStyles) {
			injectedStyles = /* @__PURE__ */ new Set();
			runtime.injectedStyles.set(targetDocument, injectedStyles);
		}
		if (injectedStyles.has(hash)) return;
		if (documentContainsStyleHash$16(targetDocument, hash)) {
			injectedStyles.add(hash);
			return;
		}
		const style = targetDocument.createElement("style");
		style.setAttribute(STYLE_HASH_ATTRIBUTE$16, hash);
		style.appendChild(targetDocument.createTextNode(css));
		targetDocument.head.appendChild(style);
		injectedStyles.add(hash);
	}
	/**
	* Registers a document as a style injection target.
	*
	* Existing registered styles are replayed into the document immediately.
	* Documents are reference-counted so multiple providers can safely register the
	* same document without one cleanup removing it while another registration is
	* still active.
	*
	* @param targetDocument Document to receive registered styles.
	* @return Cleanup function that unregisters this document registration.
	*/
	function registerDocument$16(targetDocument) {
		const runtime = getRuntime$16();
		runtime.documents.set(targetDocument, (runtime.documents.get(targetDocument) ?? 0) + 1);
		for (const [hash, css] of runtime.styles) injectStyle$16(targetDocument, hash, css);
		return () => {
			const count = runtime.documents.get(targetDocument);
			if (count === void 0) return;
			if (count <= 1) {
				runtime.documents.delete(targetDocument);
				return;
			}
			runtime.documents.set(targetDocument, count - 1);
		};
	}
	/**
	* Registers a style and injects it into all registered documents.
	*
	* The hash is used as the deduplication key, so calling this repeatedly with
	* the same hash will not add duplicate style tags to a document.
	* Registered styles are retained for the lifetime of the page so they can be
	* replayed into documents that are registered later.
	*
	* @param hash Stable hash for the transformed CSS.
	* @param css  CSS text to inject.
	*/
	function registerStyle$16(hash, css) {
		const runtime = getRuntime$16();
		runtime.styles.set(hash, css);
		for (const targetDocument of runtime.documents.keys()) injectStyle$16(targetDocument, hash, css);
	}
	registerStyle$16("b92a7a208a", ".b09f93ca9db3975d__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._3b1f4d7ae484fd26__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}.fb17c95f73a15f65__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:\"*\";inherits:false}@property --_gcd-a-outline{syntax:\"*\";inherits:false}._9accb800c6690ecb__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._34eaa4d831dd080e__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._582c55aabf0291c9__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}.ff54babdded157be__a,.ff54babdded157be__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}.a975f2dfdaa36915__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}.b653a0298d3bb01d__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span.af98d421cd1131bd__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}");
	var global_css_defense_module_default$1 = {
		"button": "b09f93ca9db3975d__button",
		"input": "_3b1f4d7ae484fd26__input",
		"textarea": "fb17c95f73a15f65__textarea",
		"div": "_9accb800c6690ecb__div",
		"p": "_34eaa4d831dd080e__p",
		"heading": "_582c55aabf0291c9__heading",
		"a": "ff54babdded157be__a",
		"ol": "a975f2dfdaa36915__ol",
		"li": "b653a0298d3bb01d__li",
		"span": "af98d421cd1131bd__span"
	};
	registerStyle$16("37477070fb", "@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");
	var resets_module_default$3 = { "box-sizing": "ccc29f9575c4c758__box-sizing" };
	registerStyle$16("eca8cf2c9c", "@charset \"UTF-8\";@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._069972d5e326bada__dropdown-motion,._66136bf671f00b1f__dropdown-motion--fade-only{--wp-ui-dropdown-slide-distance:4px;--wp-ui-dropdown-slide-duration:var(--wpds-motion-duration-md,200ms);--wp-ui-dropdown-slide-easing:var(--wpds-motion-easing-expressive,cubic-bezier(0.25,0,0,1));--wp-ui-dropdown-fade-duration:var(--wpds-motion-duration-sm,100ms);--wp-ui-dropdown-fade-easing:linear;@media not (prefers-reduced-motion){transition-duration:var(--wp-ui-dropdown-slide-duration),var(--wp-ui-dropdown-fade-duration);transition-property:transform,opacity;transition-timing-function:var(--wp-ui-dropdown-slide-easing),var(--wp-ui-dropdown-fade-easing);will-change:transform,opacity}opacity:1;&[data-instant]{transition:none}&[data-ending-style],&[data-starting-style]{opacity:0}}._069972d5e326bada__dropdown-motion{transform:translate(0);&[data-side=bottom][data-ending-style],&[data-side=bottom][data-starting-style]{transform:translateY(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=top][data-ending-style],&[data-side=top][data-starting-style]{transform:translateY(var(--wp-ui-dropdown-slide-distance))}&[data-side=left][data-ending-style],&[data-side=left][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=right][data-ending-style],&[data-side=right][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=inline-start][data-ending-style],&[data-side=inline-start][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=inline-end][data-ending-style],&[data-side=inline-end][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-start][data-ending-style],&:dir(rtl)[data-side=inline-start][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-end][data-ending-style],&:dir(rtl)[data-side=inline-end][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}}}}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.e1213f3ef6e3da3a__positioner{z-index:var(--wp-ui-menu-z-index,initial)}.cd46e66e166cbe19__popup{--wp-ui-menu-popup-padding:var(--wpds-dimension-padding-xs,4px);--wp-ui-menu-min-width:160px;--wp-ui-menu-max-width:var(--_wp-ui-item-popup-max-width,var(--available-width));--_wp-ui-menu-item-padding-inline-start:var(--wpds-dimension-padding-sm,8px);--_wp-ui-menu-item-padding-inline-end:var(--wpds-dimension-padding-sm,8px);--_wp-ui-menu-group-head-padding-base:var(--wpds-dimension-padding-sm,8px);--wp-ui-menu-group-head-padding-inline:var(--_wp-ui-menu-group-head-padding-base);--wp-ui-menu-selection-indicator-track-size:0px;--wp-ui-menu-selection-indicator-size:var(--wpds-dimension-size-2xs,16px);--wp-ui-menu-selection-indicator-gap:0px;background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-md,0 2px 3px #0000000d,0 4px 5px #0000000a,0 12px 12px #00000008,0 16px 16px #00000005);max-height:min(var(--available-height),480px,60dvh);max-width:min(var(--available-width),var(--wp-ui-menu-max-width));min-width:min(var(--available-width),var(--wp-ui-menu-min-width));outline:none;overflow-block:auto;overscroll-behavior:none;padding:var(--wp-ui-menu-popup-padding);scroll-padding:var(--wp-ui-menu-popup-padding)}.cd46e66e166cbe19__popup:has(._955d04cfa67b21cd__item-selection-indicator){--_wp-ui-menu-item-padding-inline-start:var(--wpds-dimension-padding-xs,4px);--wp-ui-menu-selection-indicator-track-size:var(--wpds-dimension-size-2xs,16px)}._8a84221d06e33c9f__list{--_wp-ui-menu-item-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--_wp-ui-menu-item-label-line-height)}._46df7e0b56cb9068__radio-group,._7062ece37a8d24ac__group,._8a84221d06e33c9f__list{--wp-ui-menu-group-prefix-gap:0px;display:grid;grid-template-columns:[item-padding-start] var(--wp-ui-menu-item-padding-inline,var(--_wp-ui-menu-item-padding-inline-start)) [selection-start] var(--wp-ui-menu-selection-indicator-track-size) [selection-end] var(--wp-ui-menu-selection-indicator-gap) [prefix-start] max-content [prefix-end] var(--wp-ui-menu-group-prefix-gap) [content-start] minmax(0,1fr) [content-end] var(--wp-ui-menu-item-padding-inline,var(--_wp-ui-menu-item-padding-inline-end)) [item-padding-end];min-width:0}._46df7e0b56cb9068__radio-group,._7062ece37a8d24ac__group{grid-column:1/-1}._46df7e0b56cb9068__radio-group:has(>._89882481a157cf79__item>._2d47a25cdef1addf__item-prefix),._7062ece37a8d24ac__group:has(>._89882481a157cf79__item>._2d47a25cdef1addf__item-prefix),._8a84221d06e33c9f__list:has(>._89882481a157cf79__item>._2d47a25cdef1addf__item-prefix){--wp-ui-menu-group-prefix-gap:var(--wpds-dimension-gap-xs,4px)}._64197a1f5dfaf53b__group-label{align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wpds-typography-line-height-xs,16px);min-height:var(--wpds-dimension-size-sm,24px);min-width:0;padding-block:var(--wpds-dimension-padding-xs,4px);text-transform:uppercase}._64197a1f5dfaf53b__group-label,._8f23904523387663__separator{grid-column:prefix-start/content-end;margin-inline:calc(var(--wp-ui-menu-group-head-padding-inline) - var(--_wp-ui-menu-group-head-padding-base))}._8f23904523387663__separator{background-color:var(--wpds-color-stroke-surface-neutral-weak,#f0f0f0);height:var(--wpds-border-width-xs,1px);margin-block:var(--wpds-dimension-gap-xs,4px)}@media (forced-colors:active){._8f23904523387663__separator{background-color:CanvasText}}._89882481a157cf79__item{--wp-ui-menu-item-height:var(--wpds-dimension-size-md,32px);--wp-ui-menu-item-padding-block:var(--wpds-dimension-padding-sm,8px);--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);align-content:center;align-items:first baseline;border-radius:var(--wpds-border-radius-sm,2px);column-gap:0;display:grid;grid-column:1/-1;grid-template-columns:[item-padding-start] var(--wp-ui-menu-item-padding-inline,var(--_wp-ui-menu-item-padding-inline-start)) [selection-start] var(--wp-ui-menu-selection-indicator-track-size) [selection-end] var(--wp-ui-menu-selection-indicator-gap) [prefix-start] max-content [prefix-end] var(--wp-ui-menu-group-prefix-gap) [content-start] minmax(0,1fr) [content-end] var(--wp-ui-menu-item-padding-inline,var(--_wp-ui-menu-item-padding-inline-end)) [item-padding-end];justify-content:stretch;min-height:var(--wp-ui-menu-item-height);min-width:0;padding-block:var(--wp-ui-menu-item-padding-block);row-gap:var(--wpds-dimension-gap-xs,4px);scroll-margin:var(--wp-ui-menu-popup-padding);text-decoration:none;user-select:none}._89882481a157cf79__item:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._89882481a157cf79__item[href]{cursor:pointer}@supports (grid-template-columns:subgrid){._89882481a157cf79__item{grid-template-columns:subgrid}}._89882481a157cf79__item[data-popup-open]:not([data-highlighted],[data-disabled],[aria-disabled=true]){background-color:var(--wpds-color-background-interactive-neutral-weak-active,#ececec)}@media (forced-colors:active){._89882481a157cf79__item[data-popup-open]:not([data-highlighted],[data-disabled],[aria-disabled=true]){--_gcd-div-outline:var(--wpds-border-width-xs,1px) solid GrayText}}._89882481a157cf79__item[data-highlighted]:not([data-disabled],[aria-disabled=true]){--_gcd-a-color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);background-color:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);outline:none}@media (forced-colors:active){._89882481a157cf79__item[data-highlighted]:not([data-disabled],[aria-disabled=true]){--_gcd-a-color:HighlightText;background-color:Highlight;color:HighlightText;forced-color-adjust:none}}._89882481a157cf79__item:is([data-disabled],[aria-disabled=true]){--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}._89882481a157cf79__item:is([data-disabled],[aria-disabled=true]):focus-visible{--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-a-outline:var(--_gcd-div-outline)}@media (forced-colors:active){._89882481a157cf79__item:is([data-disabled],[aria-disabled=true]){--_gcd-a-color:GrayText;color:GrayText}}._2d47a25cdef1addf__item-prefix,._955d04cfa67b21cd__item-selection-indicator,.ad745c3393f4fdca__item-content{grid-row:1}._2d47a25cdef1addf__item-prefix,._8028606eb25db58c__item-shortcut,._955d04cfa67b21cd__item-selection-indicator,.a8da907ad6fd910c__item-trailing,.f7479e9a031752c4__item-suffix{align-items:center;display:grid}._2d47a25cdef1addf__item-prefix:before,._8028606eb25db58c__item-shortcut:before,._955d04cfa67b21cd__item-selection-indicator:before,.a8da907ad6fd910c__item-trailing:before,.f7479e9a031752c4__item-suffix:before{content:\"​\";font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);grid-area:1/1;line-height:var(--_wp-ui-menu-item-label-line-height)}._731c3f4c24b37afc__accessory-content{align-items:center;display:flex;gap:var(--wpds-dimension-gap-xs,4px);grid-area:1/1}._955d04cfa67b21cd__item-selection-indicator{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);grid-column:selection-start/selection-end;justify-items:center;justify-self:center;margin-inline-end:var(--wpds-dimension-gap-xs,4px);pointer-events:none;position:relative;width:var(--wp-ui-menu-selection-indicator-size)}._955d04cfa67b21cd__item-selection-indicator[data-unchecked]{opacity:0}._54959f65c349221c__radio-selection-icon,._64dc78cc5d770af4__checkbox-selection-icon{grid-area:1/1}._64dc78cc5d770af4__checkbox-selection-icon{position:absolute}._54959f65c349221c__radio-selection-icon{fill:currentColor;height:var(--wpds-dimension-size-2xs,16px);width:var(--wpds-dimension-size-2xs,16px)}._2d47a25cdef1addf__item-prefix{grid-column:prefix-start/prefix-end;justify-content:center;min-width:0}.a2170b2da6c7f6ec__prefix-icon{flex-shrink:0}.ad745c3393f4fdca__item-content{align-items:first baseline;align-self:first baseline;box-sizing:border-box;display:grid;grid-column:prefix-start/content-end;grid-template-columns:[label-start] minmax(0,1fr) [label-end suffix-start] auto [suffix-end shortcut-start] auto [shortcut-end trailing-start] auto [trailing-end];min-width:0;pointer-events:none}.ad745c3393f4fdca__item-content._0261d9cdd25540c2__has-prefix{grid-column:content-start/content-end}.e9b3cbc9de50a43f__item-descriptions{align-self:start;display:flex;flex-direction:column;gap:var(--wpds-dimension-gap-xs,4px);grid-column:prefix-start/content-end;grid-row:2;min-width:0;pointer-events:none}._8ef0ddc726eef837__item-label{--_gcd-heading-color:currentColor;color:inherit;grid-column:label-start/label-end;min-width:0;overflow-wrap:anywhere}.e400f06e51151b6a__item-description{--_gcd-heading-color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);overflow-wrap:anywhere}.ad745c3393f4fdca__item-content>.f7479e9a031752c4__item-suffix{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);grid-column:suffix-start/suffix-end;margin-inline-start:var(--wpds-dimension-gap-md,12px)}.ad745c3393f4fdca__item-content>._8028606eb25db58c__item-shortcut{grid-column:shortcut-start/shortcut-end}.a8da907ad6fd910c__item-trailing,.ad745c3393f4fdca__item-content>._8028606eb25db58c__item-shortcut{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);margin-inline-start:var(--wpds-dimension-gap-md,12px)}.a8da907ad6fd910c__item-trailing{align-content:center;grid-column:trailing-start/trailing-end;height:var(--_wp-ui-menu-item-label-line-height)}._8ef0ddc726eef837__item-label+:is(.f7479e9a031752c4__item-suffix,._8028606eb25db58c__item-shortcut,.a8da907ad6fd910c__item-trailing){margin-inline-start:var(--wpds-dimension-gap-xl,24px)}._8028606eb25db58c__item-shortcut+.a8da907ad6fd910c__item-trailing{margin-inline-start:var(--wpds-dimension-gap-xs,4px)}.af0cb2a81407d830__submenu-chevron{margin-inline-end:calc(var(--wpds-dimension-gap-sm, 8px)*-1)}.af0cb2a81407d830__submenu-chevron:dir(rtl){transform:rotate(180deg)}._41a9e3ff812b9f2a__external-link-indicator{display:inline-block;font-weight:var(--wpds-typography-font-weight-default,400);line-height:1;margin-inline-start:var(--wpds-dimension-gap-xs,4px);text-decoration:none}._41a9e3ff812b9f2a__external-link-indicator:after{content:\"↗\"}._41a9e3ff812b9f2a__external-link-indicator:dir(rtl):after{content:\"↖\"}._89882481a157cf79__item:is([data-highlighted],[data-disabled],[aria-disabled=true]) ._955d04cfa67b21cd__item-selection-indicator,._89882481a157cf79__item:is([data-highlighted],[data-popup-open],[data-disabled],[aria-disabled=true]) :is(.e400f06e51151b6a__item-description,.f7479e9a031752c4__item-suffix,._8028606eb25db58c__item-shortcut,.a8da907ad6fd910c__item-trailing){--_gcd-heading-color:currentColor;color:inherit}}@layer compositions{._8ef0ddc726eef837__item-label,.e400f06e51151b6a__item-description{--_gcd-p-line-height:var(--_wp-ui-menu-item-label-line-height);line-height:var(--_wp-ui-menu-item-label-line-height)}}}");
	var style_module_default$14 = {
		"positioner": "e1213f3ef6e3da3a__positioner",
		"popup": "cd46e66e166cbe19__popup",
		"item-selection-indicator": "_955d04cfa67b21cd__item-selection-indicator",
		"is-root": "_2d74fa7f25b83675__is-root _069972d5e326bada__dropdown-motion",
		"is-submenu": "a6d422a593341b25__is-submenu _66136bf671f00b1f__dropdown-motion--fade-only",
		"list": "_8a84221d06e33c9f__list",
		"group": "_7062ece37a8d24ac__group",
		"radio-group": "_46df7e0b56cb9068__radio-group",
		"item": "_89882481a157cf79__item",
		"item-prefix": "_2d47a25cdef1addf__item-prefix",
		"group-label": "_64197a1f5dfaf53b__group-label",
		"separator": "_8f23904523387663__separator",
		"item-content": "ad745c3393f4fdca__item-content",
		"item-suffix": "f7479e9a031752c4__item-suffix",
		"item-shortcut": "_8028606eb25db58c__item-shortcut",
		"item-trailing": "a8da907ad6fd910c__item-trailing",
		"accessory-content": "_731c3f4c24b37afc__accessory-content",
		"checkbox-selection-icon": "_64dc78cc5d770af4__checkbox-selection-icon",
		"radio-selection-icon": "_54959f65c349221c__radio-selection-icon",
		"prefix-icon": "a2170b2da6c7f6ec__prefix-icon",
		"has-prefix": "_0261d9cdd25540c2__has-prefix",
		"item-descriptions": "e9b3cbc9de50a43f__item-descriptions",
		"item-label": "_8ef0ddc726eef837__item-label",
		"item-description": "e400f06e51151b6a__item-description",
		"submenu-chevron": "af0cb2a81407d830__submenu-chevron",
		"external-link-indicator": "_41a9e3ff812b9f2a__external-link-indicator"
	};
	/**
	* Renders a menu item that navigates to a link target.
	*/
	const LinkItem = (0, _wordpress_element.forwardRef)(function MenuLinkItem$1({ children, className, openInNewTab = false, target, prefix, shortcut, suffix, "aria-describedby": ariaDescribedBy, "aria-keyshortcuts": ariaKeyShortcuts, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, rel, ...props }, ref) {
		const externalLinkIndicator = openInNewTab || /^_blank$/i.test(target ?? "") ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
			className: style_module_default$14["external-link-indicator"],
			role: "img",
			"aria-label": 
			/** translators: accessibility text */
			(0, _wordpress_i18n.__)("(opens in a new tab)")
		}) : null;
		const { contentChildren, contentContextValue, itemAriaProps, shortcutDescriptionId } = useItemContent(children, {
			"aria-describedby": ariaDescribedBy,
			"aria-keyshortcuts": ariaKeyShortcuts,
			"aria-label": ariaLabel,
			"aria-labelledby": ariaLabelledBy,
			labelTrailing: externalLinkIndicator,
			shortcut
		});
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MenuLinkItem, {
			ref,
			...props,
			...itemAriaProps,
			rel,
			target: target ?? (openInNewTab ? "_blank" : void 0),
			className: clsx(global_css_defense_module_default$1.a, resets_module_default$3["box-sizing"], style_module_default$14.item, className),
			children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MenuItemContentContext.Provider, {
				value: contentContextValue,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ItemContent, {
					prefix,
					shortcut,
					shortcutDescriptionId,
					suffix,
					children: contentChildren
				})
			})
		});
	});

// packages/ui/build-module/utils/render-slot-with-children.mjs
/**
	* Fills an optional "slot" element prop with content by cloning it and
	* injecting the given `children`. When `slot` is undefined, the provided
	* `defaultSlot` is used in its place.
	*
	* Shared by overlay `Popup` components for their slot-shaped customization
	* props (e.g. `portal`, `positioner`), so the merge behavior — defaults,
	* children injection — stays consistent across all of them.
	*
	* Callers should type the slot prop as `ReactElement<Omit<Props, 'children'>>`:
	* any subtree passed on the slot element is overwritten by `children`.
	*
	* @param slot        Optional element from the slot prop (e.g. `<Tooltip.Portal … />`
	*                    or `<Tooltip.Positioner … />`). When omitted, `defaultSlot`
	*                    is used. Injected `children` replace any subtree the caller
	*                    may have passed on the slot element.
	* @param defaultSlot Unpopulated default element used when `slot` is omitted
	*                    (e.g. `<Tooltip.Portal />`).
	* @param children    Content to inject as the slot's children (backdrop,
	*                    positioner, popup subtree, etc.).
	*/
	function renderSlotWithChildren(slot, defaultSlot, children) {
		return (0, _wordpress_element.cloneElement)(slot ?? defaultSlot, { children });
	}

// packages/ui/build-module/utils/css/item-popup.mjs
	const STYLE_HASH_ATTRIBUTE$15 = "data-wp-hash";
	/**
	* Returns the shared style runtime registry.
	*
	* The registry is stored on `globalThis` so separately bundled copies of this
	* package can coordinate through the same document and style maps.
	*
	* @return The shared runtime registry.
	*/
	function getRuntime$15() {
		const globalScope = globalThis;
		if (globalScope.__wpStyleRuntime) return globalScope.__wpStyleRuntime;
		globalScope.__wpStyleRuntime = {
			documents: /* @__PURE__ */ new Map(),
			styles: /* @__PURE__ */ new Map(),
			injectedStyles: /* @__PURE__ */ new WeakMap()
		};
		if (typeof document !== "undefined") registerDocument$15(document);
		return globalScope.__wpStyleRuntime;
	}
	/**
	* Checks whether a document already contains a style tag for a hash.
	*
	* @param targetDocument Document to inspect.
	* @param hash           Stable hash for the transformed CSS.
	*
	* @return Whether the style hash already exists in the document.
	*/
	function documentContainsStyleHash$15(targetDocument, hash) {
		if (!targetDocument.head) return false;
		for (const style of targetDocument.head.querySelectorAll(`style[${STYLE_HASH_ATTRIBUTE$15}]`)) if (style.getAttribute(STYLE_HASH_ATTRIBUTE$15) === hash) return true;
		return false;
	}
	/**
	* Injects a registered style into a document, unless that document already
	* contains a style tag for the same hash.
	*
	* @param targetDocument Document to inject the style into.
	* @param hash           Stable hash for the transformed CSS.
	* @param css            CSS text to inject.
	*/
	function injectStyle$15(targetDocument, hash, css) {
		if (!targetDocument.head) return;
		const runtime = getRuntime$15();
		let injectedStyles = runtime.injectedStyles.get(targetDocument);
		if (!injectedStyles) {
			injectedStyles = /* @__PURE__ */ new Set();
			runtime.injectedStyles.set(targetDocument, injectedStyles);
		}
		if (injectedStyles.has(hash)) return;
		if (documentContainsStyleHash$15(targetDocument, hash)) {
			injectedStyles.add(hash);
			return;
		}
		const style = targetDocument.createElement("style");
		style.setAttribute(STYLE_HASH_ATTRIBUTE$15, hash);
		style.appendChild(targetDocument.createTextNode(css));
		targetDocument.head.appendChild(style);
		injectedStyles.add(hash);
	}
	/**
	* Registers a document as a style injection target.
	*
	* Existing registered styles are replayed into the document immediately.
	* Documents are reference-counted so multiple providers can safely register the
	* same document without one cleanup removing it while another registration is
	* still active.
	*
	* @param targetDocument Document to receive registered styles.
	* @return Cleanup function that unregisters this document registration.
	*/
	function registerDocument$15(targetDocument) {
		const runtime = getRuntime$15();
		runtime.documents.set(targetDocument, (runtime.documents.get(targetDocument) ?? 0) + 1);
		for (const [hash, css] of runtime.styles) injectStyle$15(targetDocument, hash, css);
		return () => {
			const count = runtime.documents.get(targetDocument);
			if (count === void 0) return;
			if (count <= 1) {
				runtime.documents.delete(targetDocument);
				return;
			}
			runtime.documents.set(targetDocument, count - 1);
		};
	}
	/**
	* Registers a style and injects it into all registered documents.
	*
	* The hash is used as the deduplication key, so calling this repeatedly with
	* the same hash will not add duplicate style tags to a document.
	* Registered styles are retained for the lifetime of the page so they can be
	* replayed into documents that are registered later.
	*
	* @param hash Stable hash for the transformed CSS.
	* @param css  CSS text to inject.
	*/
	function registerStyle$15(hash, css) {
		const runtime = getRuntime$15();
		runtime.styles.set(hash, css);
		for (const targetDocument of runtime.documents.keys()) injectStyle$15(targetDocument, hash, css);
	}
	registerStyle$15("f626eef57a", "@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._069972d5e326bada__dropdown-motion,._66136bf671f00b1f__dropdown-motion--fade-only{--wp-ui-dropdown-slide-distance:4px;--wp-ui-dropdown-slide-duration:var(--wpds-motion-duration-md,200ms);--wp-ui-dropdown-slide-easing:var(--wpds-motion-easing-expressive,cubic-bezier(0.25,0,0,1));--wp-ui-dropdown-fade-duration:var(--wpds-motion-duration-sm,100ms);--wp-ui-dropdown-fade-easing:linear;@media not (prefers-reduced-motion){transition-duration:var(--wp-ui-dropdown-slide-duration),var(--wp-ui-dropdown-fade-duration);transition-property:transform,opacity;transition-timing-function:var(--wp-ui-dropdown-slide-easing),var(--wp-ui-dropdown-fade-easing);will-change:transform,opacity}opacity:1;&[data-instant]{transition:none}&[data-ending-style],&[data-starting-style]{opacity:0}}._069972d5e326bada__dropdown-motion{transform:translate(0);&[data-side=bottom][data-ending-style],&[data-side=bottom][data-starting-style]{transform:translateY(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=top][data-ending-style],&[data-side=top][data-starting-style]{transform:translateY(var(--wp-ui-dropdown-slide-distance))}&[data-side=left][data-ending-style],&[data-side=left][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=right][data-ending-style],&[data-side=right][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=inline-start][data-ending-style],&[data-side=inline-start][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=inline-end][data-ending-style],&[data-side=inline-end][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-start][data-ending-style],&:dir(rtl)[data-side=inline-start][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-end][data-ending-style],&:dir(rtl)[data-side=inline-end][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}}}}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.e917243bda44e28a__popup{--wp-ui-popup-padding:var(--wpds-dimension-padding-xs,4px);--_wp-ui-popup-item-text-line-height:var(--wpds-typography-line-height-xs,16px);background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-md,0 2px 3px #0000000d,0 4px 5px #0000000a,0 12px 12px #00000008,0 16px 16px #00000005);display:grid;grid-template-areas:\"header\" \"status\" \"main\";grid-template-rows:auto auto minmax(0,1fr);max-height:min(var(--available-height),480px,60dvh);max-width:min(var(--available-width),var(--_wp-ui-item-popup-max-width,var(--available-width)));min-width:var(--anchor-width)}.a9e76ec65e0ccfa3__is-width-anchor{width:var(--anchor-width)}._38ba4006800e9bff__is-width-content,.a9e76ec65e0ccfa3__is-width-anchor,.e0197581d7333713__is-width-available{--_wp-ui-item-popup-max-width:var(--available-width)}._38ba4006800e9bff__is-width-content{width:auto}._327e8c24c899a760__is-width-sm{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-sm,320px)}._1abe06e09e09860c__is-width-md{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-md,400px)}._06ee41ecb2671172__is-width-lg{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-lg,560px)}._92b785a402a0adf6__fixed-width-presets._06ee41ecb2671172__is-width-lg,._92b785a402a0adf6__fixed-width-presets._1abe06e09e09860c__is-width-md,._92b785a402a0adf6__fixed-width-presets._327e8c24c899a760__is-width-sm{width:min(var(--available-width),var(--_wp-ui-item-popup-max-width))}.e0197581d7333713__is-width-available{width:var(--available-width)}.f3219b25eca4b1b5__is-align-item-with-trigger[data-side=none] .e917243bda44e28a__popup{max-height:none}._5b76e82d460f52ae__list-chrome{--_wp-ui-popup-selection-offset:0px;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px)}._5b76e82d460f52ae__list-chrome:has(._37e006ad6970ba81__item-icon){--_wp-ui-popup-selection-offset:calc(var(--wpds-dimension-size-2xs, 16px) + var(--wpds-dimension-gap-xs, 4px) - var(--wpds-dimension-padding-xs, 4px))}._73e7d476cc3bc0b9__list{display:grid;grid-template-areas:\"scrollable\" \"footer\";grid-template-rows:minmax(0,1fr) auto}.f6b66b03322f1ee1__list-scroller{overflow-block:auto;overscroll-behavior:contain;scroll-padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:not(:empty){padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:has(._02107fe2758a66a4__group-label){scroll-padding-block-start:calc(var(--wpds-dimension-size-sm, 24px) + var(--wp-ui-popup-padding, 0px))}._50f8c7ab241bd882__list-scrollable-container{grid-area:scrollable}._627648031bbfdf7b__list-footer{grid-area:footer;padding-block:var(--wp-ui-popup-padding)}._50f8c7ab241bd882__list-scrollable-container:not(:empty)+._627648031bbfdf7b__list-footer{border-block-start:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._18afc2fa990a5f5c__group:not(:first-child){margin-block-start:var(--wpds-dimension-gap-sm,8px)}._02107fe2758a66a4__group-label{align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;min-height:var(--wpds-dimension-size-sm,24px);padding-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));padding-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}.f6b66b03322f1ee1__list-scroller ._02107fe2758a66a4__group-label{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);inset-block-start:calc(var(--wp-ui-popup-padding, 0px)*-1);position:sticky;z-index:1}._79bcb3c92ca6fa7d__separator{background-color:var(--wpds-color-stroke-surface-neutral-weak,#f0f0f0);height:var(--wpds-border-width-xs,1px);margin-block:var(--wpds-dimension-gap-xs,4px);margin-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));margin-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}@media (forced-colors:active){._79bcb3c92ca6fa7d__separator{background-color:CanvasText}}._2cbce1c5b5adb1e9__item-layout{--wp-ui-popup-item-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:var(--wpds-dimension-padding-xs,4px);align-items:center;border-radius:var(--wpds-border-radius-sm,2px);display:flex;gap:var(--wpds-dimension-gap-xs,4px);justify-content:flex-start;line-height:var(--_wp-ui-popup-item-text-line-height);margin-inline:var(--wp-ui-popup-padding);min-height:var(--wp-ui-popup-item-height);min-width:0;overflow-wrap:anywhere;padding-block:var(--wp-ui-popup-item-padding-block);padding-inline:var(--wp-ui-popup-item-padding-inline)}._2cbce1c5b5adb1e9__item-layout:has(>._37e006ad6970ba81__item-icon){align-content:center;align-items:start;display:grid;grid-template-columns:auto minmax(0,1fr);padding-inline-start:calc(var(--wp-ui-popup-item-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}._1dd78cbede6e35cd__item{user-select:none}._1dd78cbede6e35cd__item:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._1dd78cbede6e35cd__item._2daa1b8a04feffd0__is-size-small{--wp-ui-popup-item-height:var(--wpds-dimension-size-sm,24px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:2px}._1dd78cbede6e35cd__item:not([data-selected]) .ae3474ebab641a04__item-indicator-icon{opacity:0}._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);outline:none}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:Highlight;color:HighlightText;forced-color-adjust:none}}._1dd78cbede6e35cd__item[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}._1dd78cbede6e35cd__item[data-disabled]:focus-visible{--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:0}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-disabled]{color:GrayText}}._37e006ad6970ba81__item-icon{align-items:center;display:flex;height:var(--_wp-ui-popup-item-text-line-height);justify-content:center;pointer-events:none;width:var(--wpds-dimension-size-2xs,16px)}.ae3474ebab641a04__item-indicator-icon{flex-shrink:0}.aeb976f46feda2c9__item-content{align-items:center;display:flex;gap:var(--wpds-dimension-gap-xs,4px);min-width:0}.b1b7303021a6b12b__item-text{display:flex;flex-direction:column;min-width:0;row-gap:var(--wpds-dimension-gap-xs,4px)}._48db068fa209168b__item-label{--_gcd-heading-color:currentColor;min-width:0}._3896dba36e8bf6f6__item-description{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e)}._1dd78cbede6e35cd__item[data-disabled] ._3896dba36e8bf6f6__item-description,._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]) ._3896dba36e8bf6f6__item-description{--_gcd-heading-color:currentColor;color:inherit}.d4cb1f31e4f8c202__loading-indicator{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);font-size:var(--wpds-typography-font-size-md,13px)}.c1b9c01364ebfd4d__status:has(.d4cb1f31e4f8c202__loading-indicator){padding-block:var(--wp-ui-popup-padding)}:where(.e917243bda44e28a__popup) ._5b76e82d460f52ae__list-chrome,:where(.e917243bda44e28a__popup) .fb643bfb5fbbf8f1__empty:not(:empty){grid-area:main}:where(.e917243bda44e28a__popup) .c1b9c01364ebfd4d__status{grid-area:status}.c1b9c01364ebfd4d__status:not(:empty):not(:has([data-visually-hidden],.d4cb1f31e4f8c202__loading-indicator)),.fb643bfb5fbbf8f1__empty:not(:empty){--wp-ui-popup-empty-min-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-empty-padding-inline:var(--wpds-dimension-padding-md,12px);align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px);min-height:var(--wp-ui-popup-empty-min-height);padding-inline:var(--wp-ui-popup-empty-padding-inline)}}@layer compositions{._3896dba36e8bf6f6__item-description,._48db068fa209168b__item-label{--_gcd-p-line-height:var(--_wp-ui-popup-item-text-line-height);line-height:var(--_wp-ui-popup-item-text-line-height)}.deaa5468b0962ef5__loading-spinner{height:var(--wpds-dimension-size-3xs,12px);width:var(--wpds-dimension-size-3xs,12px)}}}");
	var item_popup_module_default = {
		"popup": "e917243bda44e28a__popup _069972d5e326bada__dropdown-motion",
		"is-width-anchor": "a9e76ec65e0ccfa3__is-width-anchor",
		"is-width-content": "_38ba4006800e9bff__is-width-content",
		"is-width-available": "e0197581d7333713__is-width-available",
		"is-width-sm": "_327e8c24c899a760__is-width-sm",
		"is-width-md": "_1abe06e09e09860c__is-width-md",
		"is-width-lg": "_06ee41ecb2671172__is-width-lg",
		"fixed-width-presets": "_92b785a402a0adf6__fixed-width-presets",
		"is-align-item-with-trigger": "f3219b25eca4b1b5__is-align-item-with-trigger",
		"list-chrome": "_5b76e82d460f52ae__list-chrome",
		"item-icon": "_37e006ad6970ba81__item-icon",
		"list": "_73e7d476cc3bc0b9__list _5b76e82d460f52ae__list-chrome",
		"list-scroller": "f6b66b03322f1ee1__list-scroller",
		"group-label": "_02107fe2758a66a4__group-label",
		"list-scrollable-container": "_50f8c7ab241bd882__list-scrollable-container f6b66b03322f1ee1__list-scroller",
		"list-footer": "_627648031bbfdf7b__list-footer",
		"group": "_18afc2fa990a5f5c__group",
		"separator": "_79bcb3c92ca6fa7d__separator",
		"item-layout": "_2cbce1c5b5adb1e9__item-layout",
		"item": "_1dd78cbede6e35cd__item _2cbce1c5b5adb1e9__item-layout",
		"is-size-small": "_2daa1b8a04feffd0__is-size-small",
		"item-indicator-icon": "ae3474ebab641a04__item-indicator-icon",
		"item-content": "aeb976f46feda2c9__item-content",
		"item-text": "b1b7303021a6b12b__item-text",
		"item-label": "_48db068fa209168b__item-label",
		"item-description": "_3896dba36e8bf6f6__item-description",
		"loading-indicator": "d4cb1f31e4f8c202__loading-indicator _2cbce1c5b5adb1e9__item-layout",
		"status": "c1b9c01364ebfd4d__status",
		"empty": "fb643bfb5fbbf8f1__empty",
		"loading-spinner": "deaa5468b0962ef5__loading-spinner"
	};
	function getItemPopupWidthClassName(width = "anchor") {
		switch (width) {
			case "available": return item_popup_module_default["is-width-available"];
			case "content": return item_popup_module_default["is-width-content"];
			case "lg": return item_popup_module_default["is-width-lg"];
			case "md": return item_popup_module_default["is-width-md"];
			case "sm": return item_popup_module_default["is-width-sm"];
			case "anchor": return item_popup_module_default["is-width-anchor"];
			default: return false;
		}
	}

// packages/ui/build-module/utils/wp-compat-overlay-slot.mjs
	const STYLE_HASH_ATTRIBUTE$14 = "data-wp-hash";
	/**
	* Returns the shared style runtime registry.
	*
	* The registry is stored on `globalThis` so separately bundled copies of this
	* package can coordinate through the same document and style maps.
	*
	* @return The shared runtime registry.
	*/
	function getRuntime$14() {
		const globalScope = globalThis;
		if (globalScope.__wpStyleRuntime) return globalScope.__wpStyleRuntime;
		globalScope.__wpStyleRuntime = {
			documents: /* @__PURE__ */ new Map(),
			styles: /* @__PURE__ */ new Map(),
			injectedStyles: /* @__PURE__ */ new WeakMap()
		};
		if (typeof document !== "undefined") registerDocument$14(document);
		return globalScope.__wpStyleRuntime;
	}
	/**
	* Checks whether a document already contains a style tag for a hash.
	*
	* @param targetDocument Document to inspect.
	* @param hash           Stable hash for the transformed CSS.
	*
	* @return Whether the style hash already exists in the document.
	*/
	function documentContainsStyleHash$14(targetDocument, hash) {
		if (!targetDocument.head) return false;
		for (const style of targetDocument.head.querySelectorAll(`style[${STYLE_HASH_ATTRIBUTE$14}]`)) if (style.getAttribute(STYLE_HASH_ATTRIBUTE$14) === hash) return true;
		return false;
	}
	/**
	* Injects a registered style into a document, unless that document already
	* contains a style tag for the same hash.
	*
	* @param targetDocument Document to inject the style into.
	* @param hash           Stable hash for the transformed CSS.
	* @param css            CSS text to inject.
	*/
	function injectStyle$14(targetDocument, hash, css) {
		if (!targetDocument.head) return;
		const runtime = getRuntime$14();
		let injectedStyles = runtime.injectedStyles.get(targetDocument);
		if (!injectedStyles) {
			injectedStyles = /* @__PURE__ */ new Set();
			runtime.injectedStyles.set(targetDocument, injectedStyles);
		}
		if (injectedStyles.has(hash)) return;
		if (documentContainsStyleHash$14(targetDocument, hash)) {
			injectedStyles.add(hash);
			return;
		}
		const style = targetDocument.createElement("style");
		style.setAttribute(STYLE_HASH_ATTRIBUTE$14, hash);
		style.appendChild(targetDocument.createTextNode(css));
		targetDocument.head.appendChild(style);
		injectedStyles.add(hash);
	}
	/**
	* Registers a document as a style injection target.
	*
	* Existing registered styles are replayed into the document immediately.
	* Documents are reference-counted so multiple providers can safely register the
	* same document without one cleanup removing it while another registration is
	* still active.
	*
	* @param targetDocument Document to receive registered styles.
	* @return Cleanup function that unregisters this document registration.
	*/
	function registerDocument$14(targetDocument) {
		const runtime = getRuntime$14();
		runtime.documents.set(targetDocument, (runtime.documents.get(targetDocument) ?? 0) + 1);
		for (const [hash, css] of runtime.styles) injectStyle$14(targetDocument, hash, css);
		return () => {
			const count = runtime.documents.get(targetDocument);
			if (count === void 0) return;
			if (count <= 1) {
				runtime.documents.delete(targetDocument);
				return;
			}
			runtime.documents.set(targetDocument, count - 1);
		};
	}
	/**
	* Registers a style and injects it into all registered documents.
	*
	* The hash is used as the deduplication key, so calling this repeatedly with
	* the same hash will not add duplicate style tags to a document.
	* Registered styles are retained for the lifetime of the page so they can be
	* replayed into documents that are registered later.
	*
	* @param hash Stable hash for the transformed CSS.
	* @param css  CSS text to inject.
	*/
	function registerStyle$14(hash, css) {
		const runtime = getRuntime$14();
		runtime.styles.set(hash, css);
		for (const targetDocument of runtime.documents.keys()) injectStyle$14(targetDocument, hash, css);
	}
	registerStyle$14("40df669685", "._9e7887c25dedb459__slot{inset:0;isolation:isolate;pointer-events:none;position:fixed;z-index:1000000003}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e7887c25dedb459__slot>*{pointer-events:auto}}}");
	var wp_compat_overlay_slot_module_default = { "slot": "_9e7887c25dedb459__slot" };
	/**
	* Marker attribute on the compat overlay slot element.
	*/
	const WP_COMPAT_OVERLAY_SLOT_ATTRIBUTE = "data-wp-compat-overlay-slot";
	function resolveOwnerDocument() {
		return typeof document === "undefined" ? null : document;
	}
	function isInWordPressEnvironment() {
		let topWp;
		try {
			topWp = window.top?.wp;
		} catch {}
		const wp = topWp ?? window.wp;
		return typeof wp?.components === "object" && wp.components !== null;
	}
	let cachedSlot = null;
	function ensureSlotIsAccessible(element) {
		element.setAttribute("aria-hidden", "false");
		return element;
	}
	function createSlot(ownerDocument) {
		const element = ownerDocument.createElement("div");
		element.setAttribute(WP_COMPAT_OVERLAY_SLOT_ATTRIBUTE, "");
		if (wp_compat_overlay_slot_module_default.slot) element.classList.add(wp_compat_overlay_slot_module_default.slot);
		ownerDocument.body.appendChild(element);
		return element;
	}
	/**
	* Returns the body-level compat overlay slot when the runtime opts in,
	* lazily creating it on first call. Returns `undefined` otherwise — so the
	* return value can be forwarded straight to a `container` prop, leaving the
	* default portal container in effect.
	*
	* Two opt-in paths:
	*
	* - Auto-detected when `window.wp.components` is on the global — the
	*   typical script-loader setup for WordPress plugins and admin screens.
	* - Explicit, via `useEnableWpCompatOverlaySlot()` — for hosts that bundle
	*   `@wordpress/components` (or only `@wordpress/ui`) directly rather than
	*   relying on the global.
	*
	* The slot is a single `<div data-wp-compat-overlay-slot>` appended to the
	* local document's body. Subsequent calls return the same element; if it's
	* been removed it's recreated, and a slot created by another
	* `@wordpress/ui` instance in the same document is adopted rather than
	* duplicated.
	*/
	function getWpCompatOverlaySlot() {
		if (typeof window === "undefined") return;
		if (!isInWordPressEnvironment() && window.__wpUiCompatOverlaySlotEnabled !== true) return;
		const ownerDocument = resolveOwnerDocument();
		if (!ownerDocument || !ownerDocument.body) return;
		if (cachedSlot && cachedSlot.ownerDocument === ownerDocument && cachedSlot.isConnected) return ensureSlotIsAccessible(cachedSlot);
		const existing = ownerDocument.querySelector(`[${WP_COMPAT_OVERLAY_SLOT_ATTRIBUTE}]`);
		if (existing instanceof HTMLDivElement) {
			cachedSlot = ensureSlotIsAccessible(existing);
			return cachedSlot;
		}
		if (cachedSlot?.isConnected) cachedSlot.remove();
		cachedSlot = ensureSlotIsAccessible(createSlot(ownerDocument));
		return cachedSlot;
	}

// packages/ui/build-module/menu/portal.mjs
/**
	* Portals the menu popup to the document body by default.
	*/
	const Portal = (0, _wordpress_element.forwardRef)(function MenuPortal$1({ container, ...props }, ref) {
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MenuPortal, {
			ref,
			container: container === void 0 ? getWpCompatOverlaySlot() : container,
			...props
		});
	});

// packages/ui/build-module/form/primitives/constants.mjs
/**
	* Shared positioning defaults for item-list popups, e.g. Select, Combobox,
	* or Autocomplete.
	*/
	const ITEM_POPUP_POSITIONER_PROPS = {
		align: "start",
		sideOffset: 8,
		collisionPadding: 12
	};

// packages/ui/build-module/menu/positioner.mjs
	const STYLE_HASH_ATTRIBUTE$13 = "data-wp-hash";
	/**
	* Returns the shared style runtime registry.
	*
	* The registry is stored on `globalThis` so separately bundled copies of this
	* package can coordinate through the same document and style maps.
	*
	* @return The shared runtime registry.
	*/
	function getRuntime$13() {
		const globalScope = globalThis;
		if (globalScope.__wpStyleRuntime) return globalScope.__wpStyleRuntime;
		globalScope.__wpStyleRuntime = {
			documents: /* @__PURE__ */ new Map(),
			styles: /* @__PURE__ */ new Map(),
			injectedStyles: /* @__PURE__ */ new WeakMap()
		};
		if (typeof document !== "undefined") registerDocument$13(document);
		return globalScope.__wpStyleRuntime;
	}
	/**
	* Checks whether a document already contains a style tag for a hash.
	*
	* @param targetDocument Document to inspect.
	* @param hash           Stable hash for the transformed CSS.
	*
	* @return Whether the style hash already exists in the document.
	*/
	function documentContainsStyleHash$13(targetDocument, hash) {
		if (!targetDocument.head) return false;
		for (const style of targetDocument.head.querySelectorAll(`style[${STYLE_HASH_ATTRIBUTE$13}]`)) if (style.getAttribute(STYLE_HASH_ATTRIBUTE$13) === hash) return true;
		return false;
	}
	/**
	* Injects a registered style into a document, unless that document already
	* contains a style tag for the same hash.
	*
	* @param targetDocument Document to inject the style into.
	* @param hash           Stable hash for the transformed CSS.
	* @param css            CSS text to inject.
	*/
	function injectStyle$13(targetDocument, hash, css) {
		if (!targetDocument.head) return;
		const runtime = getRuntime$13();
		let injectedStyles = runtime.injectedStyles.get(targetDocument);
		if (!injectedStyles) {
			injectedStyles = /* @__PURE__ */ new Set();
			runtime.injectedStyles.set(targetDocument, injectedStyles);
		}
		if (injectedStyles.has(hash)) return;
		if (documentContainsStyleHash$13(targetDocument, hash)) {
			injectedStyles.add(hash);
			return;
		}
		const style = targetDocument.createElement("style");
		style.setAttribute(STYLE_HASH_ATTRIBUTE$13, hash);
		style.appendChild(targetDocument.createTextNode(css));
		targetDocument.head.appendChild(style);
		injectedStyles.add(hash);
	}
	/**
	* Registers a document as a style injection target.
	*
	* Existing registered styles are replayed into the document immediately.
	* Documents are reference-counted so multiple providers can safely register the
	* same document without one cleanup removing it while another registration is
	* still active.
	*
	* @param targetDocument Document to receive registered styles.
	* @return Cleanup function that unregisters this document registration.
	*/
	function registerDocument$13(targetDocument) {
		const runtime = getRuntime$13();
		runtime.documents.set(targetDocument, (runtime.documents.get(targetDocument) ?? 0) + 1);
		for (const [hash, css] of runtime.styles) injectStyle$13(targetDocument, hash, css);
		return () => {
			const count = runtime.documents.get(targetDocument);
			if (count === void 0) return;
			if (count <= 1) {
				runtime.documents.delete(targetDocument);
				return;
			}
			runtime.documents.set(targetDocument, count - 1);
		};
	}
	/**
	* Registers a style and injects it into all registered documents.
	*
	* The hash is used as the deduplication key, so calling this repeatedly with
	* the same hash will not add duplicate style tags to a document.
	* Registered styles are retained for the lifetime of the page so they can be
	* replayed into documents that are registered later.
	*
	* @param hash Stable hash for the transformed CSS.
	* @param css  CSS text to inject.
	*/
	function registerStyle$13(hash, css) {
		const runtime = getRuntime$13();
		runtime.styles.set(hash, css);
		for (const targetDocument of runtime.documents.keys()) injectStyle$13(targetDocument, hash, css);
	}
	registerStyle$13("37477070fb", "@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");
	var resets_module_default$2 = { "box-sizing": "ccc29f9575c4c758__box-sizing" };
	registerStyle$13("eca8cf2c9c", "@charset \"UTF-8\";@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._069972d5e326bada__dropdown-motion,._66136bf671f00b1f__dropdown-motion--fade-only{--wp-ui-dropdown-slide-distance:4px;--wp-ui-dropdown-slide-duration:var(--wpds-motion-duration-md,200ms);--wp-ui-dropdown-slide-easing:var(--wpds-motion-easing-expressive,cubic-bezier(0.25,0,0,1));--wp-ui-dropdown-fade-duration:var(--wpds-motion-duration-sm,100ms);--wp-ui-dropdown-fade-easing:linear;@media not (prefers-reduced-motion){transition-duration:var(--wp-ui-dropdown-slide-duration),var(--wp-ui-dropdown-fade-duration);transition-property:transform,opacity;transition-timing-function:var(--wp-ui-dropdown-slide-easing),var(--wp-ui-dropdown-fade-easing);will-change:transform,opacity}opacity:1;&[data-instant]{transition:none}&[data-ending-style],&[data-starting-style]{opacity:0}}._069972d5e326bada__dropdown-motion{transform:translate(0);&[data-side=bottom][data-ending-style],&[data-side=bottom][data-starting-style]{transform:translateY(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=top][data-ending-style],&[data-side=top][data-starting-style]{transform:translateY(var(--wp-ui-dropdown-slide-distance))}&[data-side=left][data-ending-style],&[data-side=left][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=right][data-ending-style],&[data-side=right][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=inline-start][data-ending-style],&[data-side=inline-start][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=inline-end][data-ending-style],&[data-side=inline-end][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-start][data-ending-style],&:dir(rtl)[data-side=inline-start][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-end][data-ending-style],&:dir(rtl)[data-side=inline-end][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}}}}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.e1213f3ef6e3da3a__positioner{z-index:var(--wp-ui-menu-z-index,initial)}.cd46e66e166cbe19__popup{--wp-ui-menu-popup-padding:var(--wpds-dimension-padding-xs,4px);--wp-ui-menu-min-width:160px;--wp-ui-menu-max-width:var(--_wp-ui-item-popup-max-width,var(--available-width));--_wp-ui-menu-item-padding-inline-start:var(--wpds-dimension-padding-sm,8px);--_wp-ui-menu-item-padding-inline-end:var(--wpds-dimension-padding-sm,8px);--_wp-ui-menu-group-head-padding-base:var(--wpds-dimension-padding-sm,8px);--wp-ui-menu-group-head-padding-inline:var(--_wp-ui-menu-group-head-padding-base);--wp-ui-menu-selection-indicator-track-size:0px;--wp-ui-menu-selection-indicator-size:var(--wpds-dimension-size-2xs,16px);--wp-ui-menu-selection-indicator-gap:0px;background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-md,0 2px 3px #0000000d,0 4px 5px #0000000a,0 12px 12px #00000008,0 16px 16px #00000005);max-height:min(var(--available-height),480px,60dvh);max-width:min(var(--available-width),var(--wp-ui-menu-max-width));min-width:min(var(--available-width),var(--wp-ui-menu-min-width));outline:none;overflow-block:auto;overscroll-behavior:none;padding:var(--wp-ui-menu-popup-padding);scroll-padding:var(--wp-ui-menu-popup-padding)}.cd46e66e166cbe19__popup:has(._955d04cfa67b21cd__item-selection-indicator){--_wp-ui-menu-item-padding-inline-start:var(--wpds-dimension-padding-xs,4px);--wp-ui-menu-selection-indicator-track-size:var(--wpds-dimension-size-2xs,16px)}._8a84221d06e33c9f__list{--_wp-ui-menu-item-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--_wp-ui-menu-item-label-line-height)}._46df7e0b56cb9068__radio-group,._7062ece37a8d24ac__group,._8a84221d06e33c9f__list{--wp-ui-menu-group-prefix-gap:0px;display:grid;grid-template-columns:[item-padding-start] var(--wp-ui-menu-item-padding-inline,var(--_wp-ui-menu-item-padding-inline-start)) [selection-start] var(--wp-ui-menu-selection-indicator-track-size) [selection-end] var(--wp-ui-menu-selection-indicator-gap) [prefix-start] max-content [prefix-end] var(--wp-ui-menu-group-prefix-gap) [content-start] minmax(0,1fr) [content-end] var(--wp-ui-menu-item-padding-inline,var(--_wp-ui-menu-item-padding-inline-end)) [item-padding-end];min-width:0}._46df7e0b56cb9068__radio-group,._7062ece37a8d24ac__group{grid-column:1/-1}._46df7e0b56cb9068__radio-group:has(>._89882481a157cf79__item>._2d47a25cdef1addf__item-prefix),._7062ece37a8d24ac__group:has(>._89882481a157cf79__item>._2d47a25cdef1addf__item-prefix),._8a84221d06e33c9f__list:has(>._89882481a157cf79__item>._2d47a25cdef1addf__item-prefix){--wp-ui-menu-group-prefix-gap:var(--wpds-dimension-gap-xs,4px)}._64197a1f5dfaf53b__group-label{align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wpds-typography-line-height-xs,16px);min-height:var(--wpds-dimension-size-sm,24px);min-width:0;padding-block:var(--wpds-dimension-padding-xs,4px);text-transform:uppercase}._64197a1f5dfaf53b__group-label,._8f23904523387663__separator{grid-column:prefix-start/content-end;margin-inline:calc(var(--wp-ui-menu-group-head-padding-inline) - var(--_wp-ui-menu-group-head-padding-base))}._8f23904523387663__separator{background-color:var(--wpds-color-stroke-surface-neutral-weak,#f0f0f0);height:var(--wpds-border-width-xs,1px);margin-block:var(--wpds-dimension-gap-xs,4px)}@media (forced-colors:active){._8f23904523387663__separator{background-color:CanvasText}}._89882481a157cf79__item{--wp-ui-menu-item-height:var(--wpds-dimension-size-md,32px);--wp-ui-menu-item-padding-block:var(--wpds-dimension-padding-sm,8px);--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);align-content:center;align-items:first baseline;border-radius:var(--wpds-border-radius-sm,2px);column-gap:0;display:grid;grid-column:1/-1;grid-template-columns:[item-padding-start] var(--wp-ui-menu-item-padding-inline,var(--_wp-ui-menu-item-padding-inline-start)) [selection-start] var(--wp-ui-menu-selection-indicator-track-size) [selection-end] var(--wp-ui-menu-selection-indicator-gap) [prefix-start] max-content [prefix-end] var(--wp-ui-menu-group-prefix-gap) [content-start] minmax(0,1fr) [content-end] var(--wp-ui-menu-item-padding-inline,var(--_wp-ui-menu-item-padding-inline-end)) [item-padding-end];justify-content:stretch;min-height:var(--wp-ui-menu-item-height);min-width:0;padding-block:var(--wp-ui-menu-item-padding-block);row-gap:var(--wpds-dimension-gap-xs,4px);scroll-margin:var(--wp-ui-menu-popup-padding);text-decoration:none;user-select:none}._89882481a157cf79__item:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._89882481a157cf79__item[href]{cursor:pointer}@supports (grid-template-columns:subgrid){._89882481a157cf79__item{grid-template-columns:subgrid}}._89882481a157cf79__item[data-popup-open]:not([data-highlighted],[data-disabled],[aria-disabled=true]){background-color:var(--wpds-color-background-interactive-neutral-weak-active,#ececec)}@media (forced-colors:active){._89882481a157cf79__item[data-popup-open]:not([data-highlighted],[data-disabled],[aria-disabled=true]){--_gcd-div-outline:var(--wpds-border-width-xs,1px) solid GrayText}}._89882481a157cf79__item[data-highlighted]:not([data-disabled],[aria-disabled=true]){--_gcd-a-color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);background-color:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);outline:none}@media (forced-colors:active){._89882481a157cf79__item[data-highlighted]:not([data-disabled],[aria-disabled=true]){--_gcd-a-color:HighlightText;background-color:Highlight;color:HighlightText;forced-color-adjust:none}}._89882481a157cf79__item:is([data-disabled],[aria-disabled=true]){--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}._89882481a157cf79__item:is([data-disabled],[aria-disabled=true]):focus-visible{--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-a-outline:var(--_gcd-div-outline)}@media (forced-colors:active){._89882481a157cf79__item:is([data-disabled],[aria-disabled=true]){--_gcd-a-color:GrayText;color:GrayText}}._2d47a25cdef1addf__item-prefix,._955d04cfa67b21cd__item-selection-indicator,.ad745c3393f4fdca__item-content{grid-row:1}._2d47a25cdef1addf__item-prefix,._8028606eb25db58c__item-shortcut,._955d04cfa67b21cd__item-selection-indicator,.a8da907ad6fd910c__item-trailing,.f7479e9a031752c4__item-suffix{align-items:center;display:grid}._2d47a25cdef1addf__item-prefix:before,._8028606eb25db58c__item-shortcut:before,._955d04cfa67b21cd__item-selection-indicator:before,.a8da907ad6fd910c__item-trailing:before,.f7479e9a031752c4__item-suffix:before{content:\"​\";font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);grid-area:1/1;line-height:var(--_wp-ui-menu-item-label-line-height)}._731c3f4c24b37afc__accessory-content{align-items:center;display:flex;gap:var(--wpds-dimension-gap-xs,4px);grid-area:1/1}._955d04cfa67b21cd__item-selection-indicator{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);grid-column:selection-start/selection-end;justify-items:center;justify-self:center;margin-inline-end:var(--wpds-dimension-gap-xs,4px);pointer-events:none;position:relative;width:var(--wp-ui-menu-selection-indicator-size)}._955d04cfa67b21cd__item-selection-indicator[data-unchecked]{opacity:0}._54959f65c349221c__radio-selection-icon,._64dc78cc5d770af4__checkbox-selection-icon{grid-area:1/1}._64dc78cc5d770af4__checkbox-selection-icon{position:absolute}._54959f65c349221c__radio-selection-icon{fill:currentColor;height:var(--wpds-dimension-size-2xs,16px);width:var(--wpds-dimension-size-2xs,16px)}._2d47a25cdef1addf__item-prefix{grid-column:prefix-start/prefix-end;justify-content:center;min-width:0}.a2170b2da6c7f6ec__prefix-icon{flex-shrink:0}.ad745c3393f4fdca__item-content{align-items:first baseline;align-self:first baseline;box-sizing:border-box;display:grid;grid-column:prefix-start/content-end;grid-template-columns:[label-start] minmax(0,1fr) [label-end suffix-start] auto [suffix-end shortcut-start] auto [shortcut-end trailing-start] auto [trailing-end];min-width:0;pointer-events:none}.ad745c3393f4fdca__item-content._0261d9cdd25540c2__has-prefix{grid-column:content-start/content-end}.e9b3cbc9de50a43f__item-descriptions{align-self:start;display:flex;flex-direction:column;gap:var(--wpds-dimension-gap-xs,4px);grid-column:prefix-start/content-end;grid-row:2;min-width:0;pointer-events:none}._8ef0ddc726eef837__item-label{--_gcd-heading-color:currentColor;color:inherit;grid-column:label-start/label-end;min-width:0;overflow-wrap:anywhere}.e400f06e51151b6a__item-description{--_gcd-heading-color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);overflow-wrap:anywhere}.ad745c3393f4fdca__item-content>.f7479e9a031752c4__item-suffix{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);grid-column:suffix-start/suffix-end;margin-inline-start:var(--wpds-dimension-gap-md,12px)}.ad745c3393f4fdca__item-content>._8028606eb25db58c__item-shortcut{grid-column:shortcut-start/shortcut-end}.a8da907ad6fd910c__item-trailing,.ad745c3393f4fdca__item-content>._8028606eb25db58c__item-shortcut{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);margin-inline-start:var(--wpds-dimension-gap-md,12px)}.a8da907ad6fd910c__item-trailing{align-content:center;grid-column:trailing-start/trailing-end;height:var(--_wp-ui-menu-item-label-line-height)}._8ef0ddc726eef837__item-label+:is(.f7479e9a031752c4__item-suffix,._8028606eb25db58c__item-shortcut,.a8da907ad6fd910c__item-trailing){margin-inline-start:var(--wpds-dimension-gap-xl,24px)}._8028606eb25db58c__item-shortcut+.a8da907ad6fd910c__item-trailing{margin-inline-start:var(--wpds-dimension-gap-xs,4px)}.af0cb2a81407d830__submenu-chevron{margin-inline-end:calc(var(--wpds-dimension-gap-sm, 8px)*-1)}.af0cb2a81407d830__submenu-chevron:dir(rtl){transform:rotate(180deg)}._41a9e3ff812b9f2a__external-link-indicator{display:inline-block;font-weight:var(--wpds-typography-font-weight-default,400);line-height:1;margin-inline-start:var(--wpds-dimension-gap-xs,4px);text-decoration:none}._41a9e3ff812b9f2a__external-link-indicator:after{content:\"↗\"}._41a9e3ff812b9f2a__external-link-indicator:dir(rtl):after{content:\"↖\"}._89882481a157cf79__item:is([data-highlighted],[data-disabled],[aria-disabled=true]) ._955d04cfa67b21cd__item-selection-indicator,._89882481a157cf79__item:is([data-highlighted],[data-popup-open],[data-disabled],[aria-disabled=true]) :is(.e400f06e51151b6a__item-description,.f7479e9a031752c4__item-suffix,._8028606eb25db58c__item-shortcut,.a8da907ad6fd910c__item-trailing){--_gcd-heading-color:currentColor;color:inherit}}@layer compositions{._8ef0ddc726eef837__item-label,.e400f06e51151b6a__item-description{--_gcd-p-line-height:var(--_wp-ui-menu-item-label-line-height);line-height:var(--_wp-ui-menu-item-label-line-height)}}}");
	var style_module_default$13 = {
		"positioner": "e1213f3ef6e3da3a__positioner",
		"popup": "cd46e66e166cbe19__popup",
		"item-selection-indicator": "_955d04cfa67b21cd__item-selection-indicator",
		"is-root": "_2d74fa7f25b83675__is-root _069972d5e326bada__dropdown-motion",
		"is-submenu": "a6d422a593341b25__is-submenu _66136bf671f00b1f__dropdown-motion--fade-only",
		"list": "_8a84221d06e33c9f__list",
		"group": "_7062ece37a8d24ac__group",
		"radio-group": "_46df7e0b56cb9068__radio-group",
		"item": "_89882481a157cf79__item",
		"item-prefix": "_2d47a25cdef1addf__item-prefix",
		"group-label": "_64197a1f5dfaf53b__group-label",
		"separator": "_8f23904523387663__separator",
		"item-content": "ad745c3393f4fdca__item-content",
		"item-suffix": "f7479e9a031752c4__item-suffix",
		"item-shortcut": "_8028606eb25db58c__item-shortcut",
		"item-trailing": "a8da907ad6fd910c__item-trailing",
		"accessory-content": "_731c3f4c24b37afc__accessory-content",
		"checkbox-selection-icon": "_64dc78cc5d770af4__checkbox-selection-icon",
		"radio-selection-icon": "_54959f65c349221c__radio-selection-icon",
		"prefix-icon": "a2170b2da6c7f6ec__prefix-icon",
		"has-prefix": "_0261d9cdd25540c2__has-prefix",
		"item-descriptions": "e9b3cbc9de50a43f__item-descriptions",
		"item-label": "_8ef0ddc726eef837__item-label",
		"item-description": "e400f06e51151b6a__item-description",
		"submenu-chevron": "af0cb2a81407d830__submenu-chevron",
		"external-link-indicator": "_41a9e3ff812b9f2a__external-link-indicator"
	};
	const MENU_SUBMENU_POPUP_POSITIONER_PROPS = {
		side: "inline-end",
		align: "start",
		sideOffset: -4,
		collisionPadding: 12
	};
	function getSubmenuLabelOffset(positioner, trigger) {
		const popup = positioner?.querySelector(`.${style_module_default$13.popup}`);
		if (!positioner || !popup) return 0;
		const parentLabel = trigger?.querySelector(`.${style_module_default$13["item-label"]}`);
		const firstLabel = popup?.querySelector(`.${style_module_default$13["item-label"]}`);
		if (!trigger || !parentLabel || !firstLabel) {
			const popupStyles = popup.ownerDocument.defaultView?.getComputedStyle(popup);
			if (!popupStyles) return 0;
			return -(parseFloat(popupStyles.paddingTop) + parseFloat(popupStyles.borderTopWidth));
		}
		return parentLabel.getBoundingClientRect().top - trigger.getBoundingClientRect().top - (firstLabel.getBoundingClientRect().top - positioner.getBoundingClientRect().top);
	}
	/**
	* Used to apply custom positioning to `Menu`'s floating content.
	*/
	const Positioner = (0, _wordpress_element.forwardRef)(function MenuPositioner$1({ className, ...props }, ref) {
		const { isSubmenu, submenuTriggerRef } = useMenuContext();
		const positionerRef = (0, _wordpress_element.useRef)(null);
		const mergedRef = (0, _wordpress_compose.useMergeRefs)([ref, positionerRef]);
		const [measuredAnchor, setMeasuredAnchor] = (0, _wordpress_element.useState)();
		const lastOffsetRef = (0, _wordpress_element.useRef)(0);
		const defaultProps = isSubmenu ? MENU_SUBMENU_POPUP_POSITIONER_PROPS : ITEM_POPUP_POSITIONER_PROPS;
		const alignOffset = (0, _wordpress_element.useCallback)((dimensions) => {
			const { side, align } = dimensions;
			if (side === "top" || side === "bottom" || align !== "start") return 0;
			const positioner = positionerRef.current;
			if (!positioner) return 0;
			if (positioner.hidden || positioner.hasAttribute("data-closed")) return lastOffsetRef.current;
			const offset = getSubmenuLabelOffset(positioner, props.anchor ? void 0 : submenuTriggerRef?.current);
			lastOffsetRef.current = offset;
			return offset;
		}, [props.anchor, submenuTriggerRef]);
		(0, _wordpress_compose.useIsomorphicLayoutEffect)(() => {
			if (!isSubmenu || props.anchor || props.alignOffset !== void 0 || props.disableAnchorTracking) return;
			const positioner = positionerRef.current;
			const trigger = submenuTriggerRef?.current;
			const popup = positioner?.querySelector(`.${style_module_default$13.popup}`);
			const firstLabel = popup?.querySelector(`.${style_module_default$13["item-label"]}`);
			const ResizeObserverConstructor = positioner?.ownerDocument.defaultView?.ResizeObserver;
			if (!trigger || !firstLabel || !ResizeObserverConstructor) return;
			const observer = new ResizeObserverConstructor(() => {
				if (!positioner || positioner.hidden || positioner.hasAttribute("data-closed") || positioner.dataset.side === "top" || positioner.dataset.side === "bottom" || positioner.dataset.align !== "start") return;
				const nextOffset = getSubmenuLabelOffset(positioner, trigger);
				const previousOffset = lastOffsetRef.current;
				lastOffsetRef.current = nextOffset;
				if (previousOffset !== void 0 && Math.abs(nextOffset - previousOffset) < .01) return;
				setMeasuredAnchor({
					contextElement: trigger,
					getBoundingClientRect: () => trigger.getBoundingClientRect()
				});
			});
			[
				firstLabel,
				firstLabel.closest(`.${style_module_default$13.item}`),
				popup?.querySelector(`.${style_module_default$13.list}`),
				trigger.querySelector(`.${style_module_default$13["item-label"]}`)
			].forEach((element) => {
				if (element) observer.observe(element);
			});
			return () => observer.disconnect();
		}, [
			isSubmenu,
			props.anchor,
			props.alignOffset,
			props.disableAnchorTracking,
			submenuTriggerRef
		]);
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MenuPositioner, {
			...defaultProps,
			anchor: isSubmenu ? measuredAnchor : void 0,
			alignOffset: isSubmenu ? alignOffset : void 0,
			...props,
			ref: mergedRef,
			className: clsx(resets_module_default$2["box-sizing"], style_module_default$13.positioner, className)
		});
	});

// packages/ui/build-module/menu/popup.mjs
	const STYLE_HASH_ATTRIBUTE$12 = "data-wp-hash";
	/**
	* Returns the shared style runtime registry.
	*
	* The registry is stored on `globalThis` so separately bundled copies of this
	* package can coordinate through the same document and style maps.
	*
	* @return The shared runtime registry.
	*/
	function getRuntime$12() {
		const globalScope = globalThis;
		if (globalScope.__wpStyleRuntime) return globalScope.__wpStyleRuntime;
		globalScope.__wpStyleRuntime = {
			documents: /* @__PURE__ */ new Map(),
			styles: /* @__PURE__ */ new Map(),
			injectedStyles: /* @__PURE__ */ new WeakMap()
		};
		if (typeof document !== "undefined") registerDocument$12(document);
		return globalScope.__wpStyleRuntime;
	}
	/**
	* Checks whether a document already contains a style tag for a hash.
	*
	* @param targetDocument Document to inspect.
	* @param hash           Stable hash for the transformed CSS.
	*
	* @return Whether the style hash already exists in the document.
	*/
	function documentContainsStyleHash$12(targetDocument, hash) {
		if (!targetDocument.head) return false;
		for (const style of targetDocument.head.querySelectorAll(`style[${STYLE_HASH_ATTRIBUTE$12}]`)) if (style.getAttribute(STYLE_HASH_ATTRIBUTE$12) === hash) return true;
		return false;
	}
	/**
	* Injects a registered style into a document, unless that document already
	* contains a style tag for the same hash.
	*
	* @param targetDocument Document to inject the style into.
	* @param hash           Stable hash for the transformed CSS.
	* @param css            CSS text to inject.
	*/
	function injectStyle$12(targetDocument, hash, css) {
		if (!targetDocument.head) return;
		const runtime = getRuntime$12();
		let injectedStyles = runtime.injectedStyles.get(targetDocument);
		if (!injectedStyles) {
			injectedStyles = /* @__PURE__ */ new Set();
			runtime.injectedStyles.set(targetDocument, injectedStyles);
		}
		if (injectedStyles.has(hash)) return;
		if (documentContainsStyleHash$12(targetDocument, hash)) {
			injectedStyles.add(hash);
			return;
		}
		const style = targetDocument.createElement("style");
		style.setAttribute(STYLE_HASH_ATTRIBUTE$12, hash);
		style.appendChild(targetDocument.createTextNode(css));
		targetDocument.head.appendChild(style);
		injectedStyles.add(hash);
	}
	/**
	* Registers a document as a style injection target.
	*
	* Existing registered styles are replayed into the document immediately.
	* Documents are reference-counted so multiple providers can safely register the
	* same document without one cleanup removing it while another registration is
	* still active.
	*
	* @param targetDocument Document to receive registered styles.
	* @return Cleanup function that unregisters this document registration.
	*/
	function registerDocument$12(targetDocument) {
		const runtime = getRuntime$12();
		runtime.documents.set(targetDocument, (runtime.documents.get(targetDocument) ?? 0) + 1);
		for (const [hash, css] of runtime.styles) injectStyle$12(targetDocument, hash, css);
		return () => {
			const count = runtime.documents.get(targetDocument);
			if (count === void 0) return;
			if (count <= 1) {
				runtime.documents.delete(targetDocument);
				return;
			}
			runtime.documents.set(targetDocument, count - 1);
		};
	}
	/**
	* Registers a style and injects it into all registered documents.
	*
	* The hash is used as the deduplication key, so calling this repeatedly with
	* the same hash will not add duplicate style tags to a document.
	* Registered styles are retained for the lifetime of the page so they can be
	* replayed into documents that are registered later.
	*
	* @param hash Stable hash for the transformed CSS.
	* @param css  CSS text to inject.
	*/
	function registerStyle$12(hash, css) {
		const runtime = getRuntime$12();
		runtime.styles.set(hash, css);
		for (const targetDocument of runtime.documents.keys()) injectStyle$12(targetDocument, hash, css);
	}
	registerStyle$12("eca8cf2c9c", "@charset \"UTF-8\";@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._069972d5e326bada__dropdown-motion,._66136bf671f00b1f__dropdown-motion--fade-only{--wp-ui-dropdown-slide-distance:4px;--wp-ui-dropdown-slide-duration:var(--wpds-motion-duration-md,200ms);--wp-ui-dropdown-slide-easing:var(--wpds-motion-easing-expressive,cubic-bezier(0.25,0,0,1));--wp-ui-dropdown-fade-duration:var(--wpds-motion-duration-sm,100ms);--wp-ui-dropdown-fade-easing:linear;@media not (prefers-reduced-motion){transition-duration:var(--wp-ui-dropdown-slide-duration),var(--wp-ui-dropdown-fade-duration);transition-property:transform,opacity;transition-timing-function:var(--wp-ui-dropdown-slide-easing),var(--wp-ui-dropdown-fade-easing);will-change:transform,opacity}opacity:1;&[data-instant]{transition:none}&[data-ending-style],&[data-starting-style]{opacity:0}}._069972d5e326bada__dropdown-motion{transform:translate(0);&[data-side=bottom][data-ending-style],&[data-side=bottom][data-starting-style]{transform:translateY(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=top][data-ending-style],&[data-side=top][data-starting-style]{transform:translateY(var(--wp-ui-dropdown-slide-distance))}&[data-side=left][data-ending-style],&[data-side=left][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=right][data-ending-style],&[data-side=right][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=inline-start][data-ending-style],&[data-side=inline-start][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=inline-end][data-ending-style],&[data-side=inline-end][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-start][data-ending-style],&:dir(rtl)[data-side=inline-start][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-end][data-ending-style],&:dir(rtl)[data-side=inline-end][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}}}}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.e1213f3ef6e3da3a__positioner{z-index:var(--wp-ui-menu-z-index,initial)}.cd46e66e166cbe19__popup{--wp-ui-menu-popup-padding:var(--wpds-dimension-padding-xs,4px);--wp-ui-menu-min-width:160px;--wp-ui-menu-max-width:var(--_wp-ui-item-popup-max-width,var(--available-width));--_wp-ui-menu-item-padding-inline-start:var(--wpds-dimension-padding-sm,8px);--_wp-ui-menu-item-padding-inline-end:var(--wpds-dimension-padding-sm,8px);--_wp-ui-menu-group-head-padding-base:var(--wpds-dimension-padding-sm,8px);--wp-ui-menu-group-head-padding-inline:var(--_wp-ui-menu-group-head-padding-base);--wp-ui-menu-selection-indicator-track-size:0px;--wp-ui-menu-selection-indicator-size:var(--wpds-dimension-size-2xs,16px);--wp-ui-menu-selection-indicator-gap:0px;background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-md,0 2px 3px #0000000d,0 4px 5px #0000000a,0 12px 12px #00000008,0 16px 16px #00000005);max-height:min(var(--available-height),480px,60dvh);max-width:min(var(--available-width),var(--wp-ui-menu-max-width));min-width:min(var(--available-width),var(--wp-ui-menu-min-width));outline:none;overflow-block:auto;overscroll-behavior:none;padding:var(--wp-ui-menu-popup-padding);scroll-padding:var(--wp-ui-menu-popup-padding)}.cd46e66e166cbe19__popup:has(._955d04cfa67b21cd__item-selection-indicator){--_wp-ui-menu-item-padding-inline-start:var(--wpds-dimension-padding-xs,4px);--wp-ui-menu-selection-indicator-track-size:var(--wpds-dimension-size-2xs,16px)}._8a84221d06e33c9f__list{--_wp-ui-menu-item-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--_wp-ui-menu-item-label-line-height)}._46df7e0b56cb9068__radio-group,._7062ece37a8d24ac__group,._8a84221d06e33c9f__list{--wp-ui-menu-group-prefix-gap:0px;display:grid;grid-template-columns:[item-padding-start] var(--wp-ui-menu-item-padding-inline,var(--_wp-ui-menu-item-padding-inline-start)) [selection-start] var(--wp-ui-menu-selection-indicator-track-size) [selection-end] var(--wp-ui-menu-selection-indicator-gap) [prefix-start] max-content [prefix-end] var(--wp-ui-menu-group-prefix-gap) [content-start] minmax(0,1fr) [content-end] var(--wp-ui-menu-item-padding-inline,var(--_wp-ui-menu-item-padding-inline-end)) [item-padding-end];min-width:0}._46df7e0b56cb9068__radio-group,._7062ece37a8d24ac__group{grid-column:1/-1}._46df7e0b56cb9068__radio-group:has(>._89882481a157cf79__item>._2d47a25cdef1addf__item-prefix),._7062ece37a8d24ac__group:has(>._89882481a157cf79__item>._2d47a25cdef1addf__item-prefix),._8a84221d06e33c9f__list:has(>._89882481a157cf79__item>._2d47a25cdef1addf__item-prefix){--wp-ui-menu-group-prefix-gap:var(--wpds-dimension-gap-xs,4px)}._64197a1f5dfaf53b__group-label{align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wpds-typography-line-height-xs,16px);min-height:var(--wpds-dimension-size-sm,24px);min-width:0;padding-block:var(--wpds-dimension-padding-xs,4px);text-transform:uppercase}._64197a1f5dfaf53b__group-label,._8f23904523387663__separator{grid-column:prefix-start/content-end;margin-inline:calc(var(--wp-ui-menu-group-head-padding-inline) - var(--_wp-ui-menu-group-head-padding-base))}._8f23904523387663__separator{background-color:var(--wpds-color-stroke-surface-neutral-weak,#f0f0f0);height:var(--wpds-border-width-xs,1px);margin-block:var(--wpds-dimension-gap-xs,4px)}@media (forced-colors:active){._8f23904523387663__separator{background-color:CanvasText}}._89882481a157cf79__item{--wp-ui-menu-item-height:var(--wpds-dimension-size-md,32px);--wp-ui-menu-item-padding-block:var(--wpds-dimension-padding-sm,8px);--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);align-content:center;align-items:first baseline;border-radius:var(--wpds-border-radius-sm,2px);column-gap:0;display:grid;grid-column:1/-1;grid-template-columns:[item-padding-start] var(--wp-ui-menu-item-padding-inline,var(--_wp-ui-menu-item-padding-inline-start)) [selection-start] var(--wp-ui-menu-selection-indicator-track-size) [selection-end] var(--wp-ui-menu-selection-indicator-gap) [prefix-start] max-content [prefix-end] var(--wp-ui-menu-group-prefix-gap) [content-start] minmax(0,1fr) [content-end] var(--wp-ui-menu-item-padding-inline,var(--_wp-ui-menu-item-padding-inline-end)) [item-padding-end];justify-content:stretch;min-height:var(--wp-ui-menu-item-height);min-width:0;padding-block:var(--wp-ui-menu-item-padding-block);row-gap:var(--wpds-dimension-gap-xs,4px);scroll-margin:var(--wp-ui-menu-popup-padding);text-decoration:none;user-select:none}._89882481a157cf79__item:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._89882481a157cf79__item[href]{cursor:pointer}@supports (grid-template-columns:subgrid){._89882481a157cf79__item{grid-template-columns:subgrid}}._89882481a157cf79__item[data-popup-open]:not([data-highlighted],[data-disabled],[aria-disabled=true]){background-color:var(--wpds-color-background-interactive-neutral-weak-active,#ececec)}@media (forced-colors:active){._89882481a157cf79__item[data-popup-open]:not([data-highlighted],[data-disabled],[aria-disabled=true]){--_gcd-div-outline:var(--wpds-border-width-xs,1px) solid GrayText}}._89882481a157cf79__item[data-highlighted]:not([data-disabled],[aria-disabled=true]){--_gcd-a-color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);background-color:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);outline:none}@media (forced-colors:active){._89882481a157cf79__item[data-highlighted]:not([data-disabled],[aria-disabled=true]){--_gcd-a-color:HighlightText;background-color:Highlight;color:HighlightText;forced-color-adjust:none}}._89882481a157cf79__item:is([data-disabled],[aria-disabled=true]){--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}._89882481a157cf79__item:is([data-disabled],[aria-disabled=true]):focus-visible{--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-a-outline:var(--_gcd-div-outline)}@media (forced-colors:active){._89882481a157cf79__item:is([data-disabled],[aria-disabled=true]){--_gcd-a-color:GrayText;color:GrayText}}._2d47a25cdef1addf__item-prefix,._955d04cfa67b21cd__item-selection-indicator,.ad745c3393f4fdca__item-content{grid-row:1}._2d47a25cdef1addf__item-prefix,._8028606eb25db58c__item-shortcut,._955d04cfa67b21cd__item-selection-indicator,.a8da907ad6fd910c__item-trailing,.f7479e9a031752c4__item-suffix{align-items:center;display:grid}._2d47a25cdef1addf__item-prefix:before,._8028606eb25db58c__item-shortcut:before,._955d04cfa67b21cd__item-selection-indicator:before,.a8da907ad6fd910c__item-trailing:before,.f7479e9a031752c4__item-suffix:before{content:\"​\";font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);grid-area:1/1;line-height:var(--_wp-ui-menu-item-label-line-height)}._731c3f4c24b37afc__accessory-content{align-items:center;display:flex;gap:var(--wpds-dimension-gap-xs,4px);grid-area:1/1}._955d04cfa67b21cd__item-selection-indicator{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);grid-column:selection-start/selection-end;justify-items:center;justify-self:center;margin-inline-end:var(--wpds-dimension-gap-xs,4px);pointer-events:none;position:relative;width:var(--wp-ui-menu-selection-indicator-size)}._955d04cfa67b21cd__item-selection-indicator[data-unchecked]{opacity:0}._54959f65c349221c__radio-selection-icon,._64dc78cc5d770af4__checkbox-selection-icon{grid-area:1/1}._64dc78cc5d770af4__checkbox-selection-icon{position:absolute}._54959f65c349221c__radio-selection-icon{fill:currentColor;height:var(--wpds-dimension-size-2xs,16px);width:var(--wpds-dimension-size-2xs,16px)}._2d47a25cdef1addf__item-prefix{grid-column:prefix-start/prefix-end;justify-content:center;min-width:0}.a2170b2da6c7f6ec__prefix-icon{flex-shrink:0}.ad745c3393f4fdca__item-content{align-items:first baseline;align-self:first baseline;box-sizing:border-box;display:grid;grid-column:prefix-start/content-end;grid-template-columns:[label-start] minmax(0,1fr) [label-end suffix-start] auto [suffix-end shortcut-start] auto [shortcut-end trailing-start] auto [trailing-end];min-width:0;pointer-events:none}.ad745c3393f4fdca__item-content._0261d9cdd25540c2__has-prefix{grid-column:content-start/content-end}.e9b3cbc9de50a43f__item-descriptions{align-self:start;display:flex;flex-direction:column;gap:var(--wpds-dimension-gap-xs,4px);grid-column:prefix-start/content-end;grid-row:2;min-width:0;pointer-events:none}._8ef0ddc726eef837__item-label{--_gcd-heading-color:currentColor;color:inherit;grid-column:label-start/label-end;min-width:0;overflow-wrap:anywhere}.e400f06e51151b6a__item-description{--_gcd-heading-color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);overflow-wrap:anywhere}.ad745c3393f4fdca__item-content>.f7479e9a031752c4__item-suffix{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);grid-column:suffix-start/suffix-end;margin-inline-start:var(--wpds-dimension-gap-md,12px)}.ad745c3393f4fdca__item-content>._8028606eb25db58c__item-shortcut{grid-column:shortcut-start/shortcut-end}.a8da907ad6fd910c__item-trailing,.ad745c3393f4fdca__item-content>._8028606eb25db58c__item-shortcut{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);margin-inline-start:var(--wpds-dimension-gap-md,12px)}.a8da907ad6fd910c__item-trailing{align-content:center;grid-column:trailing-start/trailing-end;height:var(--_wp-ui-menu-item-label-line-height)}._8ef0ddc726eef837__item-label+:is(.f7479e9a031752c4__item-suffix,._8028606eb25db58c__item-shortcut,.a8da907ad6fd910c__item-trailing){margin-inline-start:var(--wpds-dimension-gap-xl,24px)}._8028606eb25db58c__item-shortcut+.a8da907ad6fd910c__item-trailing{margin-inline-start:var(--wpds-dimension-gap-xs,4px)}.af0cb2a81407d830__submenu-chevron{margin-inline-end:calc(var(--wpds-dimension-gap-sm, 8px)*-1)}.af0cb2a81407d830__submenu-chevron:dir(rtl){transform:rotate(180deg)}._41a9e3ff812b9f2a__external-link-indicator{display:inline-block;font-weight:var(--wpds-typography-font-weight-default,400);line-height:1;margin-inline-start:var(--wpds-dimension-gap-xs,4px);text-decoration:none}._41a9e3ff812b9f2a__external-link-indicator:after{content:\"↗\"}._41a9e3ff812b9f2a__external-link-indicator:dir(rtl):after{content:\"↖\"}._89882481a157cf79__item:is([data-highlighted],[data-disabled],[aria-disabled=true]) ._955d04cfa67b21cd__item-selection-indicator,._89882481a157cf79__item:is([data-highlighted],[data-popup-open],[data-disabled],[aria-disabled=true]) :is(.e400f06e51151b6a__item-description,.f7479e9a031752c4__item-suffix,._8028606eb25db58c__item-shortcut,.a8da907ad6fd910c__item-trailing){--_gcd-heading-color:currentColor;color:inherit}}@layer compositions{._8ef0ddc726eef837__item-label,.e400f06e51151b6a__item-description{--_gcd-p-line-height:var(--_wp-ui-menu-item-label-line-height);line-height:var(--_wp-ui-menu-item-label-line-height)}}}");
	var style_module_default$12 = {
		"positioner": "e1213f3ef6e3da3a__positioner",
		"popup": "cd46e66e166cbe19__popup",
		"item-selection-indicator": "_955d04cfa67b21cd__item-selection-indicator",
		"is-root": "_2d74fa7f25b83675__is-root _069972d5e326bada__dropdown-motion",
		"is-submenu": "a6d422a593341b25__is-submenu _66136bf671f00b1f__dropdown-motion--fade-only",
		"list": "_8a84221d06e33c9f__list",
		"group": "_7062ece37a8d24ac__group",
		"radio-group": "_46df7e0b56cb9068__radio-group",
		"item": "_89882481a157cf79__item",
		"item-prefix": "_2d47a25cdef1addf__item-prefix",
		"group-label": "_64197a1f5dfaf53b__group-label",
		"separator": "_8f23904523387663__separator",
		"item-content": "ad745c3393f4fdca__item-content",
		"item-suffix": "f7479e9a031752c4__item-suffix",
		"item-shortcut": "_8028606eb25db58c__item-shortcut",
		"item-trailing": "a8da907ad6fd910c__item-trailing",
		"accessory-content": "_731c3f4c24b37afc__accessory-content",
		"checkbox-selection-icon": "_64dc78cc5d770af4__checkbox-selection-icon",
		"radio-selection-icon": "_54959f65c349221c__radio-selection-icon",
		"prefix-icon": "a2170b2da6c7f6ec__prefix-icon",
		"has-prefix": "_0261d9cdd25540c2__has-prefix",
		"item-descriptions": "e9b3cbc9de50a43f__item-descriptions",
		"item-label": "_8ef0ddc726eef837__item-label",
		"item-description": "e400f06e51151b6a__item-description",
		"submenu-chevron": "af0cb2a81407d830__submenu-chevron",
		"external-link-indicator": "_41a9e3ff812b9f2a__external-link-indicator"
	};
	/**
	* Renders the floating menu popup.
	*/
	const Popup = (0, _wordpress_element.forwardRef)(function MenuPopup$1({ children, className, portal, positioner, width = "sm", ...props }, ref) {
		const { isSubmenu } = useMenuContext();
		const popupContent = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MenuPopup, {
			ref,
			className: clsx(style_module_default$12.popup, getItemPopupWidthClassName(width), isSubmenu ? style_module_default$12["is-submenu"] : style_module_default$12["is-root"], className),
			...props,
			children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: style_module_default$12.list,
				children
			})
		});
		const positionedPopup = renderSlotWithChildren(positioner, /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Positioner, {}), popupContent);
		return renderSlotWithChildren(portal, /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Portal, {}), positionedPopup);
	});

// packages/ui/build-module/utils/direction-provider.mjs
/**
	* Provides WordPress's text direction to Base UI components.
	*/
	function DirectionProvider({ children }) {
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DirectionProvider$1, {
			direction: (0, _wordpress_i18n.isRTL)() ? "rtl" : "ltr",
			children
		});
	}

// packages/ui/build-module/utils/use-close-on-frame-focus.mjs
/**
	* Closes an open popup when focus moves into an iframe, such as the editor
	* canvas. Presses inside an iframe never reach Base UI's outside press
	* listeners: https://github.com/mui/base-ui/issues/5410.
	*
	* Spread the returned props onto the Base UI root.
	*
	* @param props              Root props.
	* @param props.actionsRef   Consumer actions ref, if any.
	* @param props.defaultOpen  Initial open state when uncontrolled.
	* @param props.onOpenChange Consumer open change handler.
	* @param props.open         Open state when controlled.
	*/
	function useCloseOnFrameFocus({ actionsRef, defaultOpen, onOpenChange, open }) {
		const ownActionsRef = (0, _wordpress_element.useRef)(null);
		const resolvedActionsRef = actionsRef ?? ownActionsRef;
		const [uncontrolledOpen, setUncontrolledOpen] = (0, _wordpress_element.useState)(defaultOpen ?? false);
		const isOpen = open ?? uncontrolledOpen;
		(0, _wordpress_element.useEffect)(() => {
			if (!isOpen) return;
			function closeOnFrameFocus() {
				if (document.hasFocus()) resolvedActionsRef.current?.close();
			}
			window.addEventListener("blur", closeOnFrameFocus);
			return () => window.removeEventListener("blur", closeOnFrameFocus);
		}, [isOpen, resolvedActionsRef]);
		return {
			actionsRef: resolvedActionsRef,
			onOpenChange(nextOpen, eventDetails) {
				onOpenChange?.(nextOpen, eventDetails);
				if (!eventDetails.isCanceled) setUncontrolledOpen(nextOpen);
			}
		};
	}

// packages/ui/build-module/menu/root.mjs
	const ROOT_CONTEXT_VALUE = { isSubmenu: false };
	/**
	* A menu of actions and options that opens from a trigger button.
	*
	* `Menu.Root` manages the open state and provides context for menu triggers,
	* popups, and items. Compose it with `Menu.Trigger` and `Menu.Popup` to build
	* a menu button, and with `Menu.SubmenuRoot` / `Menu.SubmenuTrigger` to build
	* nested menus.
	*
	* ```jsx
	* <Menu.Root>
	*   <Menu.Trigger>Open menu</Menu.Trigger>
	*   <Menu.Popup>
	*     <Menu.Item>
	*       <Menu.ItemLabel>Action</Menu.ItemLabel>
	*     </Menu.Item>
	*   </Menu.Popup>
	* </Menu.Root>
	* ```
	*/
	function Root$4(props) {
		const { onOpenChange } = props;
		const handleOpenChange = (nextOpen, eventDetails) => {
			const trigger = eventDetails.trigger;
			const TriggerElement = trigger?.ownerDocument.defaultView?.HTMLElement;
			const EventTargetElement = trigger?.ownerDocument.defaultView?.Element;
			const activeElementBeforeOpenChange = trigger?.ownerDocument.activeElement;
			const eventTarget = eventDetails.event.target;
			const menuElement = EventTargetElement && eventTarget instanceof EventTargetElement ? eventTarget.closest("[role=\"menu\"]") : null;
			onOpenChange?.(nextOpen, eventDetails);
			if (!nextOpen && eventDetails.reason === "item-press" && !eventDetails.isCanceled && TriggerElement && trigger instanceof TriggerElement && menuElement?.contains(activeElementBeforeOpenChange ?? null) && trigger.ownerDocument.activeElement === activeElementBeforeOpenChange) trigger.focus();
		};
		const frameFocusProps = useCloseOnFrameFocus({
			...props,
			onOpenChange: handleOpenChange
		});
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DirectionProvider, { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MenuContext.Provider, {
			value: ROOT_CONTEXT_VALUE,
			children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MenuGroupContext.Provider, {
				value: null,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MenuRoot, {
					...props,
					...frameFocusProps
				})
			})
		}) });
	}

// packages/ui/build-module/menu/separator.mjs
	const STYLE_HASH_ATTRIBUTE$11 = "data-wp-hash";
	/**
	* Returns the shared style runtime registry.
	*
	* The registry is stored on `globalThis` so separately bundled copies of this
	* package can coordinate through the same document and style maps.
	*
	* @return The shared runtime registry.
	*/
	function getRuntime$11() {
		const globalScope = globalThis;
		if (globalScope.__wpStyleRuntime) return globalScope.__wpStyleRuntime;
		globalScope.__wpStyleRuntime = {
			documents: /* @__PURE__ */ new Map(),
			styles: /* @__PURE__ */ new Map(),
			injectedStyles: /* @__PURE__ */ new WeakMap()
		};
		if (typeof document !== "undefined") registerDocument$11(document);
		return globalScope.__wpStyleRuntime;
	}
	/**
	* Checks whether a document already contains a style tag for a hash.
	*
	* @param targetDocument Document to inspect.
	* @param hash           Stable hash for the transformed CSS.
	*
	* @return Whether the style hash already exists in the document.
	*/
	function documentContainsStyleHash$11(targetDocument, hash) {
		if (!targetDocument.head) return false;
		for (const style of targetDocument.head.querySelectorAll(`style[${STYLE_HASH_ATTRIBUTE$11}]`)) if (style.getAttribute(STYLE_HASH_ATTRIBUTE$11) === hash) return true;
		return false;
	}
	/**
	* Injects a registered style into a document, unless that document already
	* contains a style tag for the same hash.
	*
	* @param targetDocument Document to inject the style into.
	* @param hash           Stable hash for the transformed CSS.
	* @param css            CSS text to inject.
	*/
	function injectStyle$11(targetDocument, hash, css) {
		if (!targetDocument.head) return;
		const runtime = getRuntime$11();
		let injectedStyles = runtime.injectedStyles.get(targetDocument);
		if (!injectedStyles) {
			injectedStyles = /* @__PURE__ */ new Set();
			runtime.injectedStyles.set(targetDocument, injectedStyles);
		}
		if (injectedStyles.has(hash)) return;
		if (documentContainsStyleHash$11(targetDocument, hash)) {
			injectedStyles.add(hash);
			return;
		}
		const style = targetDocument.createElement("style");
		style.setAttribute(STYLE_HASH_ATTRIBUTE$11, hash);
		style.appendChild(targetDocument.createTextNode(css));
		targetDocument.head.appendChild(style);
		injectedStyles.add(hash);
	}
	/**
	* Registers a document as a style injection target.
	*
	* Existing registered styles are replayed into the document immediately.
	* Documents are reference-counted so multiple providers can safely register the
	* same document without one cleanup removing it while another registration is
	* still active.
	*
	* @param targetDocument Document to receive registered styles.
	* @return Cleanup function that unregisters this document registration.
	*/
	function registerDocument$11(targetDocument) {
		const runtime = getRuntime$11();
		runtime.documents.set(targetDocument, (runtime.documents.get(targetDocument) ?? 0) + 1);
		for (const [hash, css] of runtime.styles) injectStyle$11(targetDocument, hash, css);
		return () => {
			const count = runtime.documents.get(targetDocument);
			if (count === void 0) return;
			if (count <= 1) {
				runtime.documents.delete(targetDocument);
				return;
			}
			runtime.documents.set(targetDocument, count - 1);
		};
	}
	/**
	* Registers a style and injects it into all registered documents.
	*
	* The hash is used as the deduplication key, so calling this repeatedly with
	* the same hash will not add duplicate style tags to a document.
	* Registered styles are retained for the lifetime of the page so they can be
	* replayed into documents that are registered later.
	*
	* @param hash Stable hash for the transformed CSS.
	* @param css  CSS text to inject.
	*/
	function registerStyle$11(hash, css) {
		const runtime = getRuntime$11();
		runtime.styles.set(hash, css);
		for (const targetDocument of runtime.documents.keys()) injectStyle$11(targetDocument, hash, css);
	}
	registerStyle$11("eca8cf2c9c", "@charset \"UTF-8\";@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._069972d5e326bada__dropdown-motion,._66136bf671f00b1f__dropdown-motion--fade-only{--wp-ui-dropdown-slide-distance:4px;--wp-ui-dropdown-slide-duration:var(--wpds-motion-duration-md,200ms);--wp-ui-dropdown-slide-easing:var(--wpds-motion-easing-expressive,cubic-bezier(0.25,0,0,1));--wp-ui-dropdown-fade-duration:var(--wpds-motion-duration-sm,100ms);--wp-ui-dropdown-fade-easing:linear;@media not (prefers-reduced-motion){transition-duration:var(--wp-ui-dropdown-slide-duration),var(--wp-ui-dropdown-fade-duration);transition-property:transform,opacity;transition-timing-function:var(--wp-ui-dropdown-slide-easing),var(--wp-ui-dropdown-fade-easing);will-change:transform,opacity}opacity:1;&[data-instant]{transition:none}&[data-ending-style],&[data-starting-style]{opacity:0}}._069972d5e326bada__dropdown-motion{transform:translate(0);&[data-side=bottom][data-ending-style],&[data-side=bottom][data-starting-style]{transform:translateY(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=top][data-ending-style],&[data-side=top][data-starting-style]{transform:translateY(var(--wp-ui-dropdown-slide-distance))}&[data-side=left][data-ending-style],&[data-side=left][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=right][data-ending-style],&[data-side=right][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=inline-start][data-ending-style],&[data-side=inline-start][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=inline-end][data-ending-style],&[data-side=inline-end][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-start][data-ending-style],&:dir(rtl)[data-side=inline-start][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-end][data-ending-style],&:dir(rtl)[data-side=inline-end][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}}}}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.e1213f3ef6e3da3a__positioner{z-index:var(--wp-ui-menu-z-index,initial)}.cd46e66e166cbe19__popup{--wp-ui-menu-popup-padding:var(--wpds-dimension-padding-xs,4px);--wp-ui-menu-min-width:160px;--wp-ui-menu-max-width:var(--_wp-ui-item-popup-max-width,var(--available-width));--_wp-ui-menu-item-padding-inline-start:var(--wpds-dimension-padding-sm,8px);--_wp-ui-menu-item-padding-inline-end:var(--wpds-dimension-padding-sm,8px);--_wp-ui-menu-group-head-padding-base:var(--wpds-dimension-padding-sm,8px);--wp-ui-menu-group-head-padding-inline:var(--_wp-ui-menu-group-head-padding-base);--wp-ui-menu-selection-indicator-track-size:0px;--wp-ui-menu-selection-indicator-size:var(--wpds-dimension-size-2xs,16px);--wp-ui-menu-selection-indicator-gap:0px;background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-md,0 2px 3px #0000000d,0 4px 5px #0000000a,0 12px 12px #00000008,0 16px 16px #00000005);max-height:min(var(--available-height),480px,60dvh);max-width:min(var(--available-width),var(--wp-ui-menu-max-width));min-width:min(var(--available-width),var(--wp-ui-menu-min-width));outline:none;overflow-block:auto;overscroll-behavior:none;padding:var(--wp-ui-menu-popup-padding);scroll-padding:var(--wp-ui-menu-popup-padding)}.cd46e66e166cbe19__popup:has(._955d04cfa67b21cd__item-selection-indicator){--_wp-ui-menu-item-padding-inline-start:var(--wpds-dimension-padding-xs,4px);--wp-ui-menu-selection-indicator-track-size:var(--wpds-dimension-size-2xs,16px)}._8a84221d06e33c9f__list{--_wp-ui-menu-item-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--_wp-ui-menu-item-label-line-height)}._46df7e0b56cb9068__radio-group,._7062ece37a8d24ac__group,._8a84221d06e33c9f__list{--wp-ui-menu-group-prefix-gap:0px;display:grid;grid-template-columns:[item-padding-start] var(--wp-ui-menu-item-padding-inline,var(--_wp-ui-menu-item-padding-inline-start)) [selection-start] var(--wp-ui-menu-selection-indicator-track-size) [selection-end] var(--wp-ui-menu-selection-indicator-gap) [prefix-start] max-content [prefix-end] var(--wp-ui-menu-group-prefix-gap) [content-start] minmax(0,1fr) [content-end] var(--wp-ui-menu-item-padding-inline,var(--_wp-ui-menu-item-padding-inline-end)) [item-padding-end];min-width:0}._46df7e0b56cb9068__radio-group,._7062ece37a8d24ac__group{grid-column:1/-1}._46df7e0b56cb9068__radio-group:has(>._89882481a157cf79__item>._2d47a25cdef1addf__item-prefix),._7062ece37a8d24ac__group:has(>._89882481a157cf79__item>._2d47a25cdef1addf__item-prefix),._8a84221d06e33c9f__list:has(>._89882481a157cf79__item>._2d47a25cdef1addf__item-prefix){--wp-ui-menu-group-prefix-gap:var(--wpds-dimension-gap-xs,4px)}._64197a1f5dfaf53b__group-label{align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wpds-typography-line-height-xs,16px);min-height:var(--wpds-dimension-size-sm,24px);min-width:0;padding-block:var(--wpds-dimension-padding-xs,4px);text-transform:uppercase}._64197a1f5dfaf53b__group-label,._8f23904523387663__separator{grid-column:prefix-start/content-end;margin-inline:calc(var(--wp-ui-menu-group-head-padding-inline) - var(--_wp-ui-menu-group-head-padding-base))}._8f23904523387663__separator{background-color:var(--wpds-color-stroke-surface-neutral-weak,#f0f0f0);height:var(--wpds-border-width-xs,1px);margin-block:var(--wpds-dimension-gap-xs,4px)}@media (forced-colors:active){._8f23904523387663__separator{background-color:CanvasText}}._89882481a157cf79__item{--wp-ui-menu-item-height:var(--wpds-dimension-size-md,32px);--wp-ui-menu-item-padding-block:var(--wpds-dimension-padding-sm,8px);--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);align-content:center;align-items:first baseline;border-radius:var(--wpds-border-radius-sm,2px);column-gap:0;display:grid;grid-column:1/-1;grid-template-columns:[item-padding-start] var(--wp-ui-menu-item-padding-inline,var(--_wp-ui-menu-item-padding-inline-start)) [selection-start] var(--wp-ui-menu-selection-indicator-track-size) [selection-end] var(--wp-ui-menu-selection-indicator-gap) [prefix-start] max-content [prefix-end] var(--wp-ui-menu-group-prefix-gap) [content-start] minmax(0,1fr) [content-end] var(--wp-ui-menu-item-padding-inline,var(--_wp-ui-menu-item-padding-inline-end)) [item-padding-end];justify-content:stretch;min-height:var(--wp-ui-menu-item-height);min-width:0;padding-block:var(--wp-ui-menu-item-padding-block);row-gap:var(--wpds-dimension-gap-xs,4px);scroll-margin:var(--wp-ui-menu-popup-padding);text-decoration:none;user-select:none}._89882481a157cf79__item:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._89882481a157cf79__item[href]{cursor:pointer}@supports (grid-template-columns:subgrid){._89882481a157cf79__item{grid-template-columns:subgrid}}._89882481a157cf79__item[data-popup-open]:not([data-highlighted],[data-disabled],[aria-disabled=true]){background-color:var(--wpds-color-background-interactive-neutral-weak-active,#ececec)}@media (forced-colors:active){._89882481a157cf79__item[data-popup-open]:not([data-highlighted],[data-disabled],[aria-disabled=true]){--_gcd-div-outline:var(--wpds-border-width-xs,1px) solid GrayText}}._89882481a157cf79__item[data-highlighted]:not([data-disabled],[aria-disabled=true]){--_gcd-a-color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);background-color:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);outline:none}@media (forced-colors:active){._89882481a157cf79__item[data-highlighted]:not([data-disabled],[aria-disabled=true]){--_gcd-a-color:HighlightText;background-color:Highlight;color:HighlightText;forced-color-adjust:none}}._89882481a157cf79__item:is([data-disabled],[aria-disabled=true]){--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}._89882481a157cf79__item:is([data-disabled],[aria-disabled=true]):focus-visible{--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-a-outline:var(--_gcd-div-outline)}@media (forced-colors:active){._89882481a157cf79__item:is([data-disabled],[aria-disabled=true]){--_gcd-a-color:GrayText;color:GrayText}}._2d47a25cdef1addf__item-prefix,._955d04cfa67b21cd__item-selection-indicator,.ad745c3393f4fdca__item-content{grid-row:1}._2d47a25cdef1addf__item-prefix,._8028606eb25db58c__item-shortcut,._955d04cfa67b21cd__item-selection-indicator,.a8da907ad6fd910c__item-trailing,.f7479e9a031752c4__item-suffix{align-items:center;display:grid}._2d47a25cdef1addf__item-prefix:before,._8028606eb25db58c__item-shortcut:before,._955d04cfa67b21cd__item-selection-indicator:before,.a8da907ad6fd910c__item-trailing:before,.f7479e9a031752c4__item-suffix:before{content:\"​\";font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,\"Segoe UI\",\"Roboto\",\"Oxygen-Sans\",\"Ubuntu\",\"Cantarell\",\"Helvetica Neue\",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);grid-area:1/1;line-height:var(--_wp-ui-menu-item-label-line-height)}._731c3f4c24b37afc__accessory-content{align-items:center;display:flex;gap:var(--wpds-dimension-gap-xs,4px);grid-area:1/1}._955d04cfa67b21cd__item-selection-indicator{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);grid-column:selection-start/selection-end;justify-items:center;justify-self:center;margin-inline-end:var(--wpds-dimension-gap-xs,4px);pointer-events:none;position:relative;width:var(--wp-ui-menu-selection-indicator-size)}._955d04cfa67b21cd__item-selection-indicator[data-unchecked]{opacity:0}._54959f65c349221c__radio-selection-icon,._64dc78cc5d770af4__checkbox-selection-icon{grid-area:1/1}._64dc78cc5d770af4__checkbox-selection-icon{position:absolute}._54959f65c349221c__radio-selection-icon{fill:currentColor;height:var(--wpds-dimension-size-2xs,16px);width:var(--wpds-dimension-size-2xs,16px)}._2d47a25cdef1addf__item-prefix{grid-column:prefix-start/prefix-end;justify-content:center;min-width:0}.a2170b2da6c7f6ec__prefix-icon{flex-shrink:0}.ad745c3393f4fdca__item-content{align-items:first baseline;align-self:first baseline;box-sizing:border-box;display:grid;grid-column:prefix-start/content-end;grid-template-columns:[label-start] minmax(0,1fr) [label-end suffix-start] auto [suffix-end shortcut-start] auto [shortcut-end trailing-start] auto [trailing-end];min-width:0;pointer-events:none}.ad745c3393f4fdca__item-content._0261d9cdd25540c2__has-prefix{grid-column:content-start/content-end}.e9b3cbc9de50a43f__item-descriptions{align-self:start;display:flex;flex-direction:column;gap:var(--wpds-dimension-gap-xs,4px);grid-column:prefix-start/content-end;grid-row:2;min-width:0;pointer-events:none}._8ef0ddc726eef837__item-label{--_gcd-heading-color:currentColor;color:inherit;grid-column:label-start/label-end;min-width:0;overflow-wrap:anywhere}.e400f06e51151b6a__item-description{--_gcd-heading-color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);overflow-wrap:anywhere}.ad745c3393f4fdca__item-content>.f7479e9a031752c4__item-suffix{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);grid-column:suffix-start/suffix-end;margin-inline-start:var(--wpds-dimension-gap-md,12px)}.ad745c3393f4fdca__item-content>._8028606eb25db58c__item-shortcut{grid-column:shortcut-start/shortcut-end}.a8da907ad6fd910c__item-trailing,.ad745c3393f4fdca__item-content>._8028606eb25db58c__item-shortcut{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);margin-inline-start:var(--wpds-dimension-gap-md,12px)}.a8da907ad6fd910c__item-trailing{align-content:center;grid-column:trailing-start/trailing-end;height:var(--_wp-ui-menu-item-label-line-height)}._8ef0ddc726eef837__item-label+:is(.f7479e9a031752c4__item-suffix,._8028606eb25db58c__item-shortcut,.a8da907ad6fd910c__item-trailing){margin-inline-start:var(--wpds-dimension-gap-xl,24px)}._8028606eb25db58c__item-shortcut+.a8da907ad6fd910c__item-trailing{margin-inline-start:var(--wpds-dimension-gap-xs,4px)}.af0cb2a81407d830__submenu-chevron{margin-inline-end:calc(var(--wpds-dimension-gap-sm, 8px)*-1)}.af0cb2a81407d830__submenu-chevron:dir(rtl){transform:rotate(180deg)}._41a9e3ff812b9f2a__external-link-indicator{display:inline-block;font-weight:var(--wpds-typography-font-weight-default,400);line-height:1;margin-inline-start:var(--wpds-dimension-gap-xs,4px);text-decoration:none}._41a9e3ff812b9f2a__external-link-indicator:after{content:\"↗\"}._41a9e3ff812b9f2a__external-link-indicator:dir(rtl):after{content:\"↖\"}._89882481a157cf79__item:is([data-highlighted],[data-disabled],[aria-disabled=true]) ._955d04cfa67b21cd__item-selection-indicator,._89882481a157cf79__item:is([data-highlighted],[data-popup-open],[data-disabled],[aria-disabled=true]) :is(.e400f06e51151b6a__item-description,.f7479e9a031752c4__item-suffix,._8028606eb25db58c__item-shortcut,.a8da907ad6fd910c__item-trailing){--_gcd-heading-color:currentColor;color:inherit}}@layer compositions{._8ef0ddc726eef837__item-label,.e400f06e51151b6a__item-description{--_gcd-p-line-height:var(--_wp-ui-menu-item-label-line-height);line-height:var(--_wp-ui-menu-item-label-line-height)}}}");
	var style_module_default$11 = {
		"positioner": "e1213f3ef6e3da3a__positioner",
		"popup": "cd46e66e166cbe19__popup",
		"item-selection-indicator": "_955d04cfa67b21cd__item-selection-indicator",
		"is-root": "_2d74fa7f25b83675__is-root _069972d5e326bada__dropdown-motion",
		"is-submenu": "a6d422a593341b25__is-submenu _66136bf671f00b1f__dropdown-motion--fade-only",
		"list": "_8a84221d06e33c9f__list",
		"group": "_7062ece37a8d24ac__group",
		"radio-group": "_46df7e0b56cb9068__radio-group",
		"item": "_89882481a157cf79__item",
		"item-prefix": "_2d47a25cdef1addf__item-prefix",
		"group-label": "_64197a1f5dfaf53b__group-label",
		"separator": "_8f23904523387663__separator",
		"item-content": "ad745c3393f4fdca__item-content",
		"item-suffix": "f7479e9a031752c4__item-suffix",
		"item-shortcut": "_8028606eb25db58c__item-shortcut",
		"item-trailing": "a8da907ad6fd910c__item-trailing",
		"accessory-content": "_731c3f4c24b37afc__accessory-content",
		"checkbox-selection-icon": "_64dc78cc5d770af4__checkbox-selection-icon",
		"radio-selection-icon": "_54959f65c349221c__radio-selection-icon",
		"prefix-icon": "a2170b2da6c7f6ec__prefix-icon",
		"has-prefix": "_0261d9cdd25540c2__has-prefix",
		"item-descriptions": "e9b3cbc9de50a43f__item-descriptions",
		"item-label": "_8ef0ddc726eef837__item-label",
		"item-description": "e400f06e51151b6a__item-description",
		"submenu-chevron": "af0cb2a81407d830__submenu-chevron",
		"external-link-indicator": "_41a9e3ff812b9f2a__external-link-indicator"
	};
	/**
	* Renders a visual and semantic separator between menu items.
	*/
	const Separator = (0, _wordpress_element.forwardRef)(function MenuSeparator({ className, ...props }, ref) {
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Separator$1, {
			ref,
			className: clsx(style_module_default$11.separator, className),
			...props
		});
	});

// packages/ui/build-module/menu/trigger.mjs
/**
	* Renders the button that opens the menu.
	*/
	const Trigger$1 = (0, _wordpress_element.forwardRef)(function MenuTrigger$1(props, ref) {
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MenuTrigger, {
			ref,
			...props
		});
	});

// packages/ui/build-module/card/root.mjs
	const STYLE_HASH_ATTRIBUTE$10 = "data-wp-hash";
	/**
	* Returns the shared style runtime registry.
	*
	* The registry is stored on `globalThis` so separately bundled copies of this
	* package can coordinate through the same document and style maps.
	*
	* @return The shared runtime registry.
	*/
	function getRuntime$10() {
		const globalScope = globalThis;
		if (globalScope.__wpStyleRuntime) return globalScope.__wpStyleRuntime;
		globalScope.__wpStyleRuntime = {
			documents: /* @__PURE__ */ new Map(),
			styles: /* @__PURE__ */ new Map(),
			injectedStyles: /* @__PURE__ */ new WeakMap()
		};
		if (typeof document !== "undefined") registerDocument$10(document);
		return globalScope.__wpStyleRuntime;
	}
	/**
	* Checks whether a document already contains a style tag for a hash.
	*
	* @param targetDocument Document to inspect.
	* @param hash           Stable hash for the transformed CSS.
	*
	* @return Whether the style hash already exists in the document.
	*/
	function documentContainsStyleHash$10(targetDocument, hash) {
		if (!targetDocument.head) return false;
		for (const style of targetDocument.head.querySelectorAll(`style[${STYLE_HASH_ATTRIBUTE$10}]`)) if (style.getAttribute(STYLE_HASH_ATTRIBUTE$10) === hash) return true;
		return false;
	}
	/**
	* Injects a registered style into a document, unless that document already
	* contains a style tag for the same hash.
	*
	* @param targetDocument Document to inject the style into.
	* @param hash           Stable hash for the transformed CSS.
	* @param css            CSS text to inject.
	*/
	function injectStyle$10(targetDocument, hash, css) {
		if (!targetDocument.head) return;
		const runtime = getRuntime$10();
		let injectedStyles = runtime.injectedStyles.get(targetDocument);
		if (!injectedStyles) {
			injectedStyles = /* @__PURE__ */ new Set();
			runtime.injectedStyles.set(targetDocument, injectedStyles);
		}
		if (injectedStyles.has(hash)) return;
		if (documentContainsStyleHash$10(targetDocument, hash)) {
			injectedStyles.add(hash);
			return;
		}
		const style = targetDocument.createElement("style");
		style.setAttribute(STYLE_HASH_ATTRIBUTE$10, hash);
		style.appendChild(targetDocument.createTextNode(css));
		targetDocument.head.appendChild(style);
		injectedStyles.add(hash);
	}
	/**
	* Registers a document as a style injection target.
	*
	* Existing registered styles are replayed into the document immediately.
	* Documents are reference-counted so multiple providers can safely register the
	* same document without one cleanup removing it while another registration is
	* still active.
	*
	* @param targetDocument Document to receive registered styles.
	* @return Cleanup function that unregisters this document registration.
	*/
	function registerDocument$10(targetDocument) {
		const runtime = getRuntime$10();
		runtime.documents.set(targetDocument, (runtime.documents.get(targetDocument) ?? 0) + 1);
		for (const [hash, css] of runtime.styles) injectStyle$10(targetDocument, hash, css);
		return () => {
			const count = runtime.documents.get(targetDocument);
			if (count === void 0) return;
			if (count <= 1) {
				runtime.documents.delete(targetDocument);
				return;
			}
			runtime.documents.set(targetDocument, count - 1);
		};
	}
	/**
	* Registers a style and injects it into all registered documents.
	*
	* The hash is used as the deduplication key, so calling this repeatedly with
	* the same hash will not add duplicate style tags to a document.
	* Registered styles are retained for the lifetime of the page so they can be
	* replayed into documents that are registered later.
	*
	* @param hash Stable hash for the transformed CSS.
	* @param css  CSS text to inject.
	*/
	function registerStyle$10(hash, css) {
		const runtime = getRuntime$10();
		runtime.styles.set(hash, css);
		for (const targetDocument of runtime.documents.keys()) injectStyle$10(targetDocument, hash, css);
	}
	registerStyle$10("37477070fb", "@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");
	var resets_module_default$1 = { "box-sizing": "ccc29f9575c4c758__box-sizing" };
	registerStyle$10("ada2aa0e9f", "@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.bced04d30c075714__root{--wp-ui-card-padding:var(--wpds-dimension-padding-2xl,24px);--wp-ui-card-header-content-gap:var(--wpds-dimension-gap-xl,24px);--wp-ui-card-header-content-margin:calc(var(--wp-ui-card-header-content-gap) - var(--wp-ui-card-padding));background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:1px solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-lg,8px);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);display:flex;flex-direction:column;overflow:clip}.b4b2578de6f75764__header,.cadd1062398e929c__content{padding:var(--wp-ui-card-padding);&:not(:first-child):not(:last-child){padding-block-end:0}}.b4b2578de6f75764__header+.cadd1062398e929c__content{margin-block-start:var(--wp-ui-card-header-content-margin);padding-block-start:0}.c25959d41c245c8c__fullbleed{margin-inline:calc(var(--wp-ui-card-padding)*-1);width:calc(100% + var(--wp-ui-card-padding)*2)}.bced04d30c075714__root>:is(.b4b2578de6f75764__header,.cadd1062398e929c__content):first-child>.c25959d41c245c8c__fullbleed:first-child{margin-block-start:calc(var(--wp-ui-card-padding)*-1)}:is(.b4b2578de6f75764__header,.cadd1062398e929c__content):last-child>.c25959d41c245c8c__fullbleed:last-child{margin-block-end:calc(var(--wp-ui-card-padding)*-1)}}}");
	var style_module_default$10 = {
		"root": "bced04d30c075714__root",
		"header": "b4b2578de6f75764__header",
		"content": "cadd1062398e929c__content",
		"fullbleed": "c25959d41c245c8c__fullbleed"
	};
	/**
	* A visually contained surface that groups related content and actions.
	*
	* ```jsx
	* import { Card } from '@wordpress/ui';
	*
	* function MyComponent() {
	* 	return (
	* 		<Card.Root>
	* 			<Card.Header>
	* 				<Card.Title>Heading</Card.Title>
	* 			</Card.Header>
	* 			<Card.Content>
	* 				<p>Main content here.</p>
	* 			</Card.Content>
	* 		</Card.Root>
	* 	);
	* }
	* ```
	*/
	const Root$3 = (0, _wordpress_element.forwardRef)(function Card({ render, ...restProps }, ref) {
		const mergedClassName = clsx(style_module_default$10.root, resets_module_default$1["box-sizing"]);
		return useRender({
			defaultTagName: "div",
			render,
			ref,
			props: mergeProps({ className: mergedClassName }, restProps)
		});
	});

// packages/ui/build-module/card/header.mjs
	const STYLE_HASH_ATTRIBUTE$9 = "data-wp-hash";
	/**
	* Returns the shared style runtime registry.
	*
	* The registry is stored on `globalThis` so separately bundled copies of this
	* package can coordinate through the same document and style maps.
	*
	* @return The shared runtime registry.
	*/
	function getRuntime$9() {
		const globalScope = globalThis;
		if (globalScope.__wpStyleRuntime) return globalScope.__wpStyleRuntime;
		globalScope.__wpStyleRuntime = {
			documents: /* @__PURE__ */ new Map(),
			styles: /* @__PURE__ */ new Map(),
			injectedStyles: /* @__PURE__ */ new WeakMap()
		};
		if (typeof document !== "undefined") registerDocument$9(document);
		return globalScope.__wpStyleRuntime;
	}
	/**
	* Checks whether a document already contains a style tag for a hash.
	*
	* @param targetDocument Document to inspect.
	* @param hash           Stable hash for the transformed CSS.
	*
	* @return Whether the style hash already exists in the document.
	*/
	function documentContainsStyleHash$9(targetDocument, hash) {
		if (!targetDocument.head) return false;
		for (const style of targetDocument.head.querySelectorAll(`style[${STYLE_HASH_ATTRIBUTE$9}]`)) if (style.getAttribute(STYLE_HASH_ATTRIBUTE$9) === hash) return true;
		return false;
	}
	/**
	* Injects a registered style into a document, unless that document already
	* contains a style tag for the same hash.
	*
	* @param targetDocument Document to inject the style into.
	* @param hash           Stable hash for the transformed CSS.
	* @param css            CSS text to inject.
	*/
	function injectStyle$9(targetDocument, hash, css) {
		if (!targetDocument.head) return;
		const runtime = getRuntime$9();
		let injectedStyles = runtime.injectedStyles.get(targetDocument);
		if (!injectedStyles) {
			injectedStyles = /* @__PURE__ */ new Set();
			runtime.injectedStyles.set(targetDocument, injectedStyles);
		}
		if (injectedStyles.has(hash)) return;
		if (documentContainsStyleHash$9(targetDocument, hash)) {
			injectedStyles.add(hash);
			return;
		}
		const style = targetDocument.createElement("style");
		style.setAttribute(STYLE_HASH_ATTRIBUTE$9, hash);
		style.appendChild(targetDocument.createTextNode(css));
		targetDocument.head.appendChild(style);
		injectedStyles.add(hash);
	}
	/**
	* Registers a document as a style injection target.
	*
	* Existing registered styles are replayed into the document immediately.
	* Documents are reference-counted so multiple providers can safely register the
	* same document without one cleanup removing it while another registration is
	* still active.
	*
	* @param targetDocument Document to receive registered styles.
	* @return Cleanup function that unregisters this document registration.
	*/
	function registerDocument$9(targetDocument) {
		const runtime = getRuntime$9();
		runtime.documents.set(targetDocument, (runtime.documents.get(targetDocument) ?? 0) + 1);
		for (const [hash, css] of runtime.styles) injectStyle$9(targetDocument, hash, css);
		return () => {
			const count = runtime.documents.get(targetDocument);
			if (count === void 0) return;
			if (count <= 1) {
				runtime.documents.delete(targetDocument);
				return;
			}
			runtime.documents.set(targetDocument, count - 1);
		};
	}
	/**
	* Registers a style and injects it into all registered documents.
	*
	* The hash is used as the deduplication key, so calling this repeatedly with
	* the same hash will not add duplicate style tags to a document.
	* Registered styles are retained for the lifetime of the page so they can be
	* replayed into documents that are registered later.
	*
	* @param hash Stable hash for the transformed CSS.
	* @param css  CSS text to inject.
	*/
	function registerStyle$9(hash, css) {
		const runtime = getRuntime$9();
		runtime.styles.set(hash, css);
		for (const targetDocument of runtime.documents.keys()) injectStyle$9(targetDocument, hash, css);
	}
	registerStyle$9("ada2aa0e9f", "@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.bced04d30c075714__root{--wp-ui-card-padding:var(--wpds-dimension-padding-2xl,24px);--wp-ui-card-header-content-gap:var(--wpds-dimension-gap-xl,24px);--wp-ui-card-header-content-margin:calc(var(--wp-ui-card-header-content-gap) - var(--wp-ui-card-padding));background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:1px solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-lg,8px);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);display:flex;flex-direction:column;overflow:clip}.b4b2578de6f75764__header,.cadd1062398e929c__content{padding:var(--wp-ui-card-padding);&:not(:first-child):not(:last-child){padding-block-end:0}}.b4b2578de6f75764__header+.cadd1062398e929c__content{margin-block-start:var(--wp-ui-card-header-content-margin);padding-block-start:0}.c25959d41c245c8c__fullbleed{margin-inline:calc(var(--wp-ui-card-padding)*-1);width:calc(100% + var(--wp-ui-card-padding)*2)}.bced04d30c075714__root>:is(.b4b2578de6f75764__header,.cadd1062398e929c__content):first-child>.c25959d41c245c8c__fullbleed:first-child{margin-block-start:calc(var(--wp-ui-card-padding)*-1)}:is(.b4b2578de6f75764__header,.cadd1062398e929c__content):last-child>.c25959d41c245c8c__fullbleed:last-child{margin-block-end:calc(var(--wp-ui-card-padding)*-1)}}}");
	var style_module_default$9 = {
		"root": "bced04d30c075714__root",
		"header": "b4b2578de6f75764__header",
		"content": "cadd1062398e929c__content",
		"fullbleed": "c25959d41c245c8c__fullbleed"
	};
	/**
	* A structural container for the card's heading area, typically containing
	* `Card.Title`.
	*/
	const Header$2 = (0, _wordpress_element.forwardRef)(function CardHeader({ render, ...props }, ref) {
		return useRender({
			defaultTagName: "div",
			render,
			ref,
			props: mergeProps({ className: style_module_default$9.header }, props)
		});
	});

// packages/ui/build-module/card/content.mjs
	const STYLE_HASH_ATTRIBUTE$8 = "data-wp-hash";
	/**
	* Returns the shared style runtime registry.
	*
	* The registry is stored on `globalThis` so separately bundled copies of this
	* package can coordinate through the same document and style maps.
	*
	* @return The shared runtime registry.
	*/
	function getRuntime$8() {
		const globalScope = globalThis;
		if (globalScope.__wpStyleRuntime) return globalScope.__wpStyleRuntime;
		globalScope.__wpStyleRuntime = {
			documents: /* @__PURE__ */ new Map(),
			styles: /* @__PURE__ */ new Map(),
			injectedStyles: /* @__PURE__ */ new WeakMap()
		};
		if (typeof document !== "undefined") registerDocument$8(document);
		return globalScope.__wpStyleRuntime;
	}
	/**
	* Checks whether a document already contains a style tag for a hash.
	*
	* @param targetDocument Document to inspect.
	* @param hash           Stable hash for the transformed CSS.
	*
	* @return Whether the style hash already exists in the document.
	*/
	function documentContainsStyleHash$8(targetDocument, hash) {
		if (!targetDocument.head) return false;
		for (const style of targetDocument.head.querySelectorAll(`style[${STYLE_HASH_ATTRIBUTE$8}]`)) if (style.getAttribute(STYLE_HASH_ATTRIBUTE$8) === hash) return true;
		return false;
	}
	/**
	* Injects a registered style into a document, unless that document already
	* contains a style tag for the same hash.
	*
	* @param targetDocument Document to inject the style into.
	* @param hash           Stable hash for the transformed CSS.
	* @param css            CSS text to inject.
	*/
	function injectStyle$8(targetDocument, hash, css) {
		if (!targetDocument.head) return;
		const runtime = getRuntime$8();
		let injectedStyles = runtime.injectedStyles.get(targetDocument);
		if (!injectedStyles) {
			injectedStyles = /* @__PURE__ */ new Set();
			runtime.injectedStyles.set(targetDocument, injectedStyles);
		}
		if (injectedStyles.has(hash)) return;
		if (documentContainsStyleHash$8(targetDocument, hash)) {
			injectedStyles.add(hash);
			return;
		}
		const style = targetDocument.createElement("style");
		style.setAttribute(STYLE_HASH_ATTRIBUTE$8, hash);
		style.appendChild(targetDocument.createTextNode(css));
		targetDocument.head.appendChild(style);
		injectedStyles.add(hash);
	}
	/**
	* Registers a document as a style injection target.
	*
	* Existing registered styles are replayed into the document immediately.
	* Documents are reference-counted so multiple providers can safely register the
	* same document without one cleanup removing it while another registration is
	* still active.
	*
	* @param targetDocument Document to receive registered styles.
	* @return Cleanup function that unregisters this document registration.
	*/
	function registerDocument$8(targetDocument) {
		const runtime = getRuntime$8();
		runtime.documents.set(targetDocument, (runtime.documents.get(targetDocument) ?? 0) + 1);
		for (const [hash, css] of runtime.styles) injectStyle$8(targetDocument, hash, css);
		return () => {
			const count = runtime.documents.get(targetDocument);
			if (count === void 0) return;
			if (count <= 1) {
				runtime.documents.delete(targetDocument);
				return;
			}
			runtime.documents.set(targetDocument, count - 1);
		};
	}
	/**
	* Registers a style and injects it into all registered documents.
	*
	* The hash is used as the deduplication key, so calling this repeatedly with
	* the same hash will not add duplicate style tags to a document.
	* Registered styles are retained for the lifetime of the page so they can be
	* replayed into documents that are registered later.
	*
	* @param hash Stable hash for the transformed CSS.
	* @param css  CSS text to inject.
	*/
	function registerStyle$8(hash, css) {
		const runtime = getRuntime$8();
		runtime.styles.set(hash, css);
		for (const targetDocument of runtime.documents.keys()) injectStyle$8(targetDocument, hash, css);
	}
	registerStyle$8("ada2aa0e9f", "@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.bced04d30c075714__root{--wp-ui-card-padding:var(--wpds-dimension-padding-2xl,24px);--wp-ui-card-header-content-gap:var(--wpds-dimension-gap-xl,24px);--wp-ui-card-header-content-margin:calc(var(--wp-ui-card-header-content-gap) - var(--wp-ui-card-padding));background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:1px solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-lg,8px);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);display:flex;flex-direction:column;overflow:clip}.b4b2578de6f75764__header,.cadd1062398e929c__content{padding:var(--wp-ui-card-padding);&:not(:first-child):not(:last-child){padding-block-end:0}}.b4b2578de6f75764__header+.cadd1062398e929c__content{margin-block-start:var(--wp-ui-card-header-content-margin);padding-block-start:0}.c25959d41c245c8c__fullbleed{margin-inline:calc(var(--wp-ui-card-padding)*-1);width:calc(100% + var(--wp-ui-card-padding)*2)}.bced04d30c075714__root>:is(.b4b2578de6f75764__header,.cadd1062398e929c__content):first-child>.c25959d41c245c8c__fullbleed:first-child{margin-block-start:calc(var(--wp-ui-card-padding)*-1)}:is(.b4b2578de6f75764__header,.cadd1062398e929c__content):last-child>.c25959d41c245c8c__fullbleed:last-child{margin-block-end:calc(var(--wp-ui-card-padding)*-1)}}}");
	var style_module_default$8 = {
		"root": "bced04d30c075714__root",
		"header": "b4b2578de6f75764__header",
		"content": "cadd1062398e929c__content",
		"fullbleed": "c25959d41c245c8c__fullbleed"
	};
	/**
	* The main content area of the card.
	*/
	const Content$1 = (0, _wordpress_element.forwardRef)(function CardContent({ render, ...props }, ref) {
		return useRender({
			defaultTagName: "div",
			render,
			ref,
			props: mergeProps({ className: style_module_default$8.content }, props)
		});
	});

// packages/ui/build-module/card/title.mjs
	const DEFAULT_TAG = /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {});
	/**
	* The title for a card. Renders as a `<div>` by default — use the `render`
	* prop to swap in a semantic heading element when appropriate.
	*/
	const Title$1 = (0, _wordpress_element.forwardRef)(function CardTitle({ render = DEFAULT_TAG, children, ...props }, ref) {
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Text, {
			ref,
			variant: "heading-lg",
			render,
			...props,
			children
		});
	});

// packages/ui/build-module/collapsible/panel.mjs
/**
	* A panel with the collapsible contents. Hidden when collapsed, visible
	* when expanded.
	*
	* `Collapsible` is a collection of React components that combine to render
	* a collapsible panel controlled by a button.
	*/
	const Panel$1 = (0, _wordpress_element.forwardRef)(function CollapsiblePanel$1(props, forwardedRef) {
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CollapsiblePanel, {
			ref: forwardedRef,
			...props
		});
	});

// packages/ui/build-module/collapsible/root.mjs
/**
	* A panel that the user can expand and collapse with a button.
	*
	* `Collapsible.Root` groups the `Collapsible.Trigger` button and the
	* `Collapsible.Panel` that it controls.
	*/
	const Root$2 = (0, _wordpress_element.forwardRef)(function CollapsibleRoot$1(props, forwardedRef) {
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CollapsibleRoot, {
			ref: forwardedRef,
			...props
		});
	});

// packages/ui/build-module/collapsible/trigger.mjs
/**
	* A button that opens and closes the collapsible panel.
	*
	* `Collapsible` is a collection of React components that combine to render
	* a collapsible panel controlled by a button.
	*/
	const Trigger = (0, _wordpress_element.forwardRef)(function CollapsibleTrigger$1(props, forwardedRef) {
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CollapsibleTrigger, {
			ref: forwardedRef,
			...props
		});
	});

// packages/ui/build-module/collapsible-card/root.mjs
/**
	* A card that can be expanded and collapsed. When collapsed, only the
	* header is visible.
	*
	* ```jsx
	* import { CollapsibleCard, Card } from '@wordpress/ui';
	*
	* function MyComponent() {
	* 	return (
	* 		<CollapsibleCard.Root defaultOpen>
	* 			<CollapsibleCard.Header>
	* 				<Card.Title>Heading</Card.Title>
	* 			</CollapsibleCard.Header>
	* 			<CollapsibleCard.Content>
	* 				<p>Collapsible content here.</p>
	* 			</CollapsibleCard.Content>
	* 		</CollapsibleCard.Root>
	* 	);
	* }
	* ```
	*/
	const Root$1 = (0, _wordpress_element.forwardRef)(function CollapsibleCardRoot({ render, ...restProps }, ref) {
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Root$2, {
			ref,
			render: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Root$3, { render }),
			...restProps
		});
	});

// packages/ui/build-module/collapsible-card/context.mjs
	const HeaderDescriptionIdContext = (0, _wordpress_element.createContext)(null);

// packages/ui/build-module/collapsible-card/header.mjs
	const STYLE_HASH_ATTRIBUTE$7 = "data-wp-hash";
	/**
	* Returns the shared style runtime registry.
	*
	* The registry is stored on `globalThis` so separately bundled copies of this
	* package can coordinate through the same document and style maps.
	*
	* @return The shared runtime registry.
	*/
	function getRuntime$7() {
		const globalScope = globalThis;
		if (globalScope.__wpStyleRuntime) return globalScope.__wpStyleRuntime;
		globalScope.__wpStyleRuntime = {
			documents: /* @__PURE__ */ new Map(),
			styles: /* @__PURE__ */ new Map(),
			injectedStyles: /* @__PURE__ */ new WeakMap()
		};
		if (typeof document !== "undefined") registerDocument$7(document);
		return globalScope.__wpStyleRuntime;
	}
	/**
	* Checks whether a document already contains a style tag for a hash.
	*
	* @param targetDocument Document to inspect.
	* @param hash           Stable hash for the transformed CSS.
	*
	* @return Whether the style hash already exists in the document.
	*/
	function documentContainsStyleHash$7(targetDocument, hash) {
		if (!targetDocument.head) return false;
		for (const style of targetDocument.head.querySelectorAll(`style[${STYLE_HASH_ATTRIBUTE$7}]`)) if (style.getAttribute(STYLE_HASH_ATTRIBUTE$7) === hash) return true;
		return false;
	}
	/**
	* Injects a registered style into a document, unless that document already
	* contains a style tag for the same hash.
	*
	* @param targetDocument Document to inject the style into.
	* @param hash           Stable hash for the transformed CSS.
	* @param css            CSS text to inject.
	*/
	function injectStyle$7(targetDocument, hash, css) {
		if (!targetDocument.head) return;
		const runtime = getRuntime$7();
		let injectedStyles = runtime.injectedStyles.get(targetDocument);
		if (!injectedStyles) {
			injectedStyles = /* @__PURE__ */ new Set();
			runtime.injectedStyles.set(targetDocument, injectedStyles);
		}
		if (injectedStyles.has(hash)) return;
		if (documentContainsStyleHash$7(targetDocument, hash)) {
			injectedStyles.add(hash);
			return;
		}
		const style = targetDocument.createElement("style");
		style.setAttribute(STYLE_HASH_ATTRIBUTE$7, hash);
		style.appendChild(targetDocument.createTextNode(css));
		targetDocument.head.appendChild(style);
		injectedStyles.add(hash);
	}
	/**
	* Registers a document as a style injection target.
	*
	* Existing registered styles are replayed into the document immediately.
	* Documents are reference-counted so multiple providers can safely register the
	* same document without one cleanup removing it while another registration is
	* still active.
	*
	* @param targetDocument Document to receive registered styles.
	* @return Cleanup function that unregisters this document registration.
	*/
	function registerDocument$7(targetDocument) {
		const runtime = getRuntime$7();
		runtime.documents.set(targetDocument, (runtime.documents.get(targetDocument) ?? 0) + 1);
		for (const [hash, css] of runtime.styles) injectStyle$7(targetDocument, hash, css);
		return () => {
			const count = runtime.documents.get(targetDocument);
			if (count === void 0) return;
			if (count <= 1) {
				runtime.documents.delete(targetDocument);
				return;
			}
			runtime.documents.set(targetDocument, count - 1);
		};
	}
	/**
	* Registers a style and injects it into all registered documents.
	*
	* The hash is used as the deduplication key, so calling this repeatedly with
	* the same hash will not add duplicate style tags to a document.
	* Registered styles are retained for the lifetime of the page so they can be
	* replayed into documents that are registered later.
	*
	* @param hash Stable hash for the transformed CSS.
	* @param css  CSS text to inject.
	*/
	function registerStyle$7(hash, css) {
		const runtime = getRuntime$7();
		runtime.styles.set(hash, css);
		for (const targetDocument of runtime.documents.keys()) injectStyle$7(targetDocument, hash, css);
	}
	registerStyle$7("e22ec45532", "@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._484f83288277da29__heading-wrapper{--_gcd-heading-color:inherit;--_gcd-heading-font-size:inherit;--_gcd-heading-font-weight:inherit;--_gcd-heading-margin:0;font-family:inherit;line-height:inherit}._4fee3a3e009dae9f__header-content{flex:1;min-width:0}._2838915f723f3cbb__header-description{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e)}._4b48d41c2a73e69c__header-trigger-positioner{align-self:flex-start;flex-shrink:0;margin-block-start:calc(var(--wpds-typography-line-height-sm, 20px)/2);max-height:0;overflow:visible}._2cb898d3ad49eead__header-trigger-wrapper{border-radius:var(--wpds-border-radius-sm,2px);display:flex;translate:0 -50%}.bef5fab86bda54b1__header:focus-visible ._2cb898d3ad49eead__header-trigger-wrapper{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}@media not (prefers-reduced-motion){.f06e0d313ae8dc92__header-trigger{transition:rotate .15s ease-out}}.bef5fab86bda54b1__header[data-panel-open] .f06e0d313ae8dc92__header-trigger{rotate:180deg}.bef5fab86bda54b1__header[data-disabled] .f06e0d313ae8dc92__header-trigger{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}._24a50c7e67058f85__content{height:var(--collapsible-panel-height);margin-block-start:var(--wp-ui-card-header-content-margin);overflow:hidden}._24a50c7e67058f85__content._6e1506ad6163cc30__overflow-visible{overflow:visible}._24a50c7e67058f85__content[hidden]:not([hidden=until-found]){display:none}._24a50c7e67058f85__content[data-ending-style],._24a50c7e67058f85__content[data-starting-style]{height:0}@media not (prefers-reduced-motion){._24a50c7e67058f85__content{transition:all .15s ease-out}}}@layer compositions{.c2ee4a01a828e686__content-inner{padding-block-start:0}.bef5fab86bda54b1__header{align-items:stretch;display:flex;flex-direction:row;gap:var(--wpds-dimension-gap-sm,8px);outline:none}.bef5fab86bda54b1__header:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}}}");
	var style_module_default$7 = {
		"heading-wrapper": "_484f83288277da29__heading-wrapper",
		"header-content": "_4fee3a3e009dae9f__header-content",
		"header-description": "_2838915f723f3cbb__header-description",
		"header-trigger-positioner": "_4b48d41c2a73e69c__header-trigger-positioner",
		"header-trigger-wrapper": "_2cb898d3ad49eead__header-trigger-wrapper",
		"header": "bef5fab86bda54b1__header",
		"header-trigger": "f06e0d313ae8dc92__header-trigger",
		"content": "_24a50c7e67058f85__content",
		"overflow-visible": "_6e1506ad6163cc30__overflow-visible",
		"content-inner": "c2ee4a01a828e686__content-inner"
	};
	registerStyle$7("b92a7a208a", ".b09f93ca9db3975d__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._3b1f4d7ae484fd26__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}.fb17c95f73a15f65__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:\"*\";inherits:false}@property --_gcd-a-outline{syntax:\"*\";inherits:false}._9accb800c6690ecb__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._34eaa4d831dd080e__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._582c55aabf0291c9__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}.ff54babdded157be__a,.ff54babdded157be__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}.a975f2dfdaa36915__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}.b653a0298d3bb01d__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span.af98d421cd1131bd__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}");
	var global_css_defense_module_default = {
		"button": "b09f93ca9db3975d__button",
		"input": "_3b1f4d7ae484fd26__input",
		"textarea": "fb17c95f73a15f65__textarea",
		"div": "_9accb800c6690ecb__div",
		"p": "_34eaa4d831dd080e__p",
		"heading": "_582c55aabf0291c9__heading",
		"a": "ff54babdded157be__a",
		"ol": "a975f2dfdaa36915__ol",
		"li": "b653a0298d3bb01d__li",
		"span": "af98d421cd1131bd__span"
	};
	/**
	* The header of a collapsible card. Always visible, and acts as the
	* toggle trigger — clicking anywhere on it expands or collapses the
	* card's content.
	*
	* Defaults to a `<div>` wrapper around the trigger. Since the right heading
	* level depends on the surrounding document outline, the consumer is
	* expected to opt in to heading semantics. Pass `role="heading"` and
	* `aria-level` (e.g. `role="heading" aria-level={ 2 }`) to expose the
	* wrapper as a heading around the trigger, following the W3C APG accordion
	* pattern (heading wraps button). Avoid rendering the wrapper as a native
	* `<h1>`–`<h6>` element: the trigger is a `<div>`, which a native heading
	* can't contain.
	*
	* The trigger is a button. Its text content is the button's accessible
	* name, and any `CollapsibleCard.HeaderDescription` is its accessible
	* description. As a result:
	*
	* - Don't place interactive elements (links, buttons, inputs) in the header.
	*   A button can't contain them, and stopping event propagation doesn't
	*   change that.
	* - Don't place rich content (headings, lists, paragraphs) in the header.
	*   A button's children are presentational, so assistive technologies may
	*   not convey their structure.
	* - Keep it short. When the header receives focus, a screen reader may
	*   announce both its name and its description.
	*
	* Use the header to say what the section is, and optionally what state it is
	* in or what it is for.
	* Place everything else, including links and full-bleed media, in
	* `CollapsibleCard.Content`.
	*/
	const Header$1 = (0, _wordpress_element.forwardRef)(function CollapsibleCardHeader({ children, className, render, "aria-describedby": ariaDescribedByProp, ...restProps }, ref) {
		const [descriptionIds, setDescriptionIds] = (0, _wordpress_element.useState)([]);
		const [orderedDescriptionIds, setOrderedDescriptionIds] = (0, _wordpress_element.useState)([]);
		const headerContentRef = (0, _wordpress_element.useRef)(null);
		const registerDescriptionId = (0, _wordpress_element.useCallback)((id) => {
			setDescriptionIds((currentDescriptionIds) => {
				if (currentDescriptionIds.includes(id)) return currentDescriptionIds;
				return [...currentDescriptionIds, id];
			});
			return () => {
				setDescriptionIds((currentDescriptionIds) => currentDescriptionIds.filter((descriptionId) => descriptionId !== id));
			};
		}, []);
		const contextValue = (0, _wordpress_element.useMemo)(() => ({ registerDescriptionId }), [registerDescriptionId]);
		(0, _wordpress_compose.useIsomorphicLayoutEffect)(() => {
			const registeredDescriptionIds = new Set(descriptionIds);
			const nextDescriptionIds = Array.from(headerContentRef.current?.querySelectorAll("[id]") ?? []).map((element) => element.id).filter((id) => registeredDescriptionIds.has(id));
			setOrderedDescriptionIds((currentDescriptionIds) => {
				if (currentDescriptionIds.length === nextDescriptionIds.length && currentDescriptionIds.every((id, index) => id === nextDescriptionIds[index])) return currentDescriptionIds;
				return nextDescriptionIds;
			});
		});
		const ariaDescribedBy = Array.from(/* @__PURE__ */ new Set([...ariaDescribedByProp?.split(/\s+/).filter(Boolean) ?? [], ...orderedDescriptionIds])).join(" ") || void 0;
		return useRender({
			defaultTagName: "div",
			render,
			ref,
			props: mergeProps(restProps, {
				className: clsx(global_css_defense_module_default.heading, style_module_default$7["heading-wrapper"], className),
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(HeaderDescriptionIdContext.Provider, {
					value: contextValue,
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Trigger, {
						className: style_module_default$7.header,
						render: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$2, {}),
						nativeButton: false,
						"aria-describedby": ariaDescribedBy,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							ref: headerContentRef,
							className: style_module_default$7["header-content"],
							children
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: clsx(style_module_default$7["header-trigger-positioner"]),
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: clsx(style_module_default$7["header-trigger-wrapper"], global_css_defense_module_default.div),
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, {
									icon: chevron_down_default,
									className: style_module_default$7["header-trigger"]
								})
							})
						})]
					})
				})
			})
		});
	});

// packages/ui/build-module/collapsible-card/content.mjs
	const STYLE_HASH_ATTRIBUTE$6 = "data-wp-hash";
	/**
	* Returns the shared style runtime registry.
	*
	* The registry is stored on `globalThis` so separately bundled copies of this
	* package can coordinate through the same document and style maps.
	*
	* @return The shared runtime registry.
	*/
	function getRuntime$6() {
		const globalScope = globalThis;
		if (globalScope.__wpStyleRuntime) return globalScope.__wpStyleRuntime;
		globalScope.__wpStyleRuntime = {
			documents: /* @__PURE__ */ new Map(),
			styles: /* @__PURE__ */ new Map(),
			injectedStyles: /* @__PURE__ */ new WeakMap()
		};
		if (typeof document !== "undefined") registerDocument$6(document);
		return globalScope.__wpStyleRuntime;
	}
	/**
	* Checks whether a document already contains a style tag for a hash.
	*
	* @param targetDocument Document to inspect.
	* @param hash           Stable hash for the transformed CSS.
	*
	* @return Whether the style hash already exists in the document.
	*/
	function documentContainsStyleHash$6(targetDocument, hash) {
		if (!targetDocument.head) return false;
		for (const style of targetDocument.head.querySelectorAll(`style[${STYLE_HASH_ATTRIBUTE$6}]`)) if (style.getAttribute(STYLE_HASH_ATTRIBUTE$6) === hash) return true;
		return false;
	}
	/**
	* Injects a registered style into a document, unless that document already
	* contains a style tag for the same hash.
	*
	* @param targetDocument Document to inject the style into.
	* @param hash           Stable hash for the transformed CSS.
	* @param css            CSS text to inject.
	*/
	function injectStyle$6(targetDocument, hash, css) {
		if (!targetDocument.head) return;
		const runtime = getRuntime$6();
		let injectedStyles = runtime.injectedStyles.get(targetDocument);
		if (!injectedStyles) {
			injectedStyles = /* @__PURE__ */ new Set();
			runtime.injectedStyles.set(targetDocument, injectedStyles);
		}
		if (injectedStyles.has(hash)) return;
		if (documentContainsStyleHash$6(targetDocument, hash)) {
			injectedStyles.add(hash);
			return;
		}
		const style = targetDocument.createElement("style");
		style.setAttribute(STYLE_HASH_ATTRIBUTE$6, hash);
		style.appendChild(targetDocument.createTextNode(css));
		targetDocument.head.appendChild(style);
		injectedStyles.add(hash);
	}
	/**
	* Registers a document as a style injection target.
	*
	* Existing registered styles are replayed into the document immediately.
	* Documents are reference-counted so multiple providers can safely register the
	* same document without one cleanup removing it while another registration is
	* still active.
	*
	* @param targetDocument Document to receive registered styles.
	* @return Cleanup function that unregisters this document registration.
	*/
	function registerDocument$6(targetDocument) {
		const runtime = getRuntime$6();
		runtime.documents.set(targetDocument, (runtime.documents.get(targetDocument) ?? 0) + 1);
		for (const [hash, css] of runtime.styles) injectStyle$6(targetDocument, hash, css);
		return () => {
			const count = runtime.documents.get(targetDocument);
			if (count === void 0) return;
			if (count <= 1) {
				runtime.documents.delete(targetDocument);
				return;
			}
			runtime.documents.set(targetDocument, count - 1);
		};
	}
	/**
	* Registers a style and injects it into all registered documents.
	*
	* The hash is used as the deduplication key, so calling this repeatedly with
	* the same hash will not add duplicate style tags to a document.
	* Registered styles are retained for the lifetime of the page so they can be
	* replayed into documents that are registered later.
	*
	* @param hash Stable hash for the transformed CSS.
	* @param css  CSS text to inject.
	*/
	function registerStyle$6(hash, css) {
		const runtime = getRuntime$6();
		runtime.styles.set(hash, css);
		for (const targetDocument of runtime.documents.keys()) injectStyle$6(targetDocument, hash, css);
	}
	registerStyle$6("e22ec45532", "@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._484f83288277da29__heading-wrapper{--_gcd-heading-color:inherit;--_gcd-heading-font-size:inherit;--_gcd-heading-font-weight:inherit;--_gcd-heading-margin:0;font-family:inherit;line-height:inherit}._4fee3a3e009dae9f__header-content{flex:1;min-width:0}._2838915f723f3cbb__header-description{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e)}._4b48d41c2a73e69c__header-trigger-positioner{align-self:flex-start;flex-shrink:0;margin-block-start:calc(var(--wpds-typography-line-height-sm, 20px)/2);max-height:0;overflow:visible}._2cb898d3ad49eead__header-trigger-wrapper{border-radius:var(--wpds-border-radius-sm,2px);display:flex;translate:0 -50%}.bef5fab86bda54b1__header:focus-visible ._2cb898d3ad49eead__header-trigger-wrapper{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}@media not (prefers-reduced-motion){.f06e0d313ae8dc92__header-trigger{transition:rotate .15s ease-out}}.bef5fab86bda54b1__header[data-panel-open] .f06e0d313ae8dc92__header-trigger{rotate:180deg}.bef5fab86bda54b1__header[data-disabled] .f06e0d313ae8dc92__header-trigger{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}._24a50c7e67058f85__content{height:var(--collapsible-panel-height);margin-block-start:var(--wp-ui-card-header-content-margin);overflow:hidden}._24a50c7e67058f85__content._6e1506ad6163cc30__overflow-visible{overflow:visible}._24a50c7e67058f85__content[hidden]:not([hidden=until-found]){display:none}._24a50c7e67058f85__content[data-ending-style],._24a50c7e67058f85__content[data-starting-style]{height:0}@media not (prefers-reduced-motion){._24a50c7e67058f85__content{transition:all .15s ease-out}}}@layer compositions{.c2ee4a01a828e686__content-inner{padding-block-start:0}.bef5fab86bda54b1__header{align-items:stretch;display:flex;flex-direction:row;gap:var(--wpds-dimension-gap-sm,8px);outline:none}.bef5fab86bda54b1__header:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}}}");
	var style_module_default$6 = {
		"heading-wrapper": "_484f83288277da29__heading-wrapper",
		"header-content": "_4fee3a3e009dae9f__header-content",
		"header-description": "_2838915f723f3cbb__header-description",
		"header-trigger-positioner": "_4b48d41c2a73e69c__header-trigger-positioner",
		"header-trigger-wrapper": "_2cb898d3ad49eead__header-trigger-wrapper",
		"header": "bef5fab86bda54b1__header",
		"header-trigger": "f06e0d313ae8dc92__header-trigger",
		"content": "_24a50c7e67058f85__content",
		"overflow-visible": "_6e1506ad6163cc30__overflow-visible",
		"content-inner": "c2ee4a01a828e686__content-inner"
	};
	/**
	* The collapsible content area of the card. Hidden when collapsed,
	* visible when expanded.
	*/
	const Content = (0, _wordpress_element.forwardRef)(function CollapsibleCardContent({ className, render, children, hiddenUntilFound = true, ...restProps }, ref) {
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Panel$1, {
			ref,
			className: (state) => clsx(style_module_default$6.content, state.open && state.transitionStatus === "idle" && style_module_default$6["overflow-visible"], className),
			hiddenUntilFound,
			...restProps,
			children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Content$1, {
				className: style_module_default$6["content-inner"],
				render,
				children
			})
		});
	});

// packages/ui/build-module/stack/stack.mjs
	const STYLE_HASH_ATTRIBUTE$5 = "data-wp-hash";
	/**
	* Returns the shared style runtime registry.
	*
	* The registry is stored on `globalThis` so separately bundled copies of this
	* package can coordinate through the same document and style maps.
	*
	* @return The shared runtime registry.
	*/
	function getRuntime$5() {
		const globalScope = globalThis;
		if (globalScope.__wpStyleRuntime) return globalScope.__wpStyleRuntime;
		globalScope.__wpStyleRuntime = {
			documents: /* @__PURE__ */ new Map(),
			styles: /* @__PURE__ */ new Map(),
			injectedStyles: /* @__PURE__ */ new WeakMap()
		};
		if (typeof document !== "undefined") registerDocument$5(document);
		return globalScope.__wpStyleRuntime;
	}
	/**
	* Checks whether a document already contains a style tag for a hash.
	*
	* @param targetDocument Document to inspect.
	* @param hash           Stable hash for the transformed CSS.
	*
	* @return Whether the style hash already exists in the document.
	*/
	function documentContainsStyleHash$5(targetDocument, hash) {
		if (!targetDocument.head) return false;
		for (const style of targetDocument.head.querySelectorAll(`style[${STYLE_HASH_ATTRIBUTE$5}]`)) if (style.getAttribute(STYLE_HASH_ATTRIBUTE$5) === hash) return true;
		return false;
	}
	/**
	* Injects a registered style into a document, unless that document already
	* contains a style tag for the same hash.
	*
	* @param targetDocument Document to inject the style into.
	* @param hash           Stable hash for the transformed CSS.
	* @param css            CSS text to inject.
	*/
	function injectStyle$5(targetDocument, hash, css) {
		if (!targetDocument.head) return;
		const runtime = getRuntime$5();
		let injectedStyles = runtime.injectedStyles.get(targetDocument);
		if (!injectedStyles) {
			injectedStyles = /* @__PURE__ */ new Set();
			runtime.injectedStyles.set(targetDocument, injectedStyles);
		}
		if (injectedStyles.has(hash)) return;
		if (documentContainsStyleHash$5(targetDocument, hash)) {
			injectedStyles.add(hash);
			return;
		}
		const style = targetDocument.createElement("style");
		style.setAttribute(STYLE_HASH_ATTRIBUTE$5, hash);
		style.appendChild(targetDocument.createTextNode(css));
		targetDocument.head.appendChild(style);
		injectedStyles.add(hash);
	}
	/**
	* Registers a document as a style injection target.
	*
	* Existing registered styles are replayed into the document immediately.
	* Documents are reference-counted so multiple providers can safely register the
	* same document without one cleanup removing it while another registration is
	* still active.
	*
	* @param targetDocument Document to receive registered styles.
	* @return Cleanup function that unregisters this document registration.
	*/
	function registerDocument$5(targetDocument) {
		const runtime = getRuntime$5();
		runtime.documents.set(targetDocument, (runtime.documents.get(targetDocument) ?? 0) + 1);
		for (const [hash, css] of runtime.styles) injectStyle$5(targetDocument, hash, css);
		return () => {
			const count = runtime.documents.get(targetDocument);
			if (count === void 0) return;
			if (count <= 1) {
				runtime.documents.delete(targetDocument);
				return;
			}
			runtime.documents.set(targetDocument, count - 1);
		};
	}
	/**
	* Registers a style and injects it into all registered documents.
	*
	* The hash is used as the deduplication key, so calling this repeatedly with
	* the same hash will not add duplicate style tags to a document.
	* Registered styles are retained for the lifetime of the page so they can be
	* replayed into documents that are registered later.
	*
	* @param hash Stable hash for the transformed CSS.
	* @param css  CSS text to inject.
	*/
	function registerStyle$5(hash, css) {
		const runtime = getRuntime$5();
		runtime.styles.set(hash, css);
		for (const targetDocument of runtime.documents.keys()) injectStyle$5(targetDocument, hash, css);
	}
	registerStyle$5("67591fa198", "@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8e8e79c1a2eec43b__stack{display:flex}}}");
	var style_module_default$5 = { "stack": "_8e8e79c1a2eec43b__stack" };
	const gapTokens = {
		xs: "var(--wpds-dimension-gap-xs, 4px)",
		sm: "var(--wpds-dimension-gap-sm, 8px)",
		md: "var(--wpds-dimension-gap-md, 12px)",
		lg: "var(--wpds-dimension-gap-lg, 16px)",
		xl: "var(--wpds-dimension-gap-xl, 24px)",
		"2xl": "var(--wpds-dimension-gap-2xl, 32px)",
		"3xl": "var(--wpds-dimension-gap-3xl, 40px)"
	};
	/**
	* A flexible layout component using CSS Flexbox for consistent spacing and alignment.
	* Built on design tokens for predictable spacing values.
	*/
	const Stack = (0, _wordpress_element.forwardRef)(function UnforwardedStack({ direction, gap, align, justify, wrap, render, ...props }, ref) {
		const style = {
			gap: gap && gapTokens[gap],
			alignItems: align,
			justifyContent: justify,
			flexDirection: direction,
			flexWrap: wrap
		};
		return useRender({
			render,
			ref,
			props: mergeProps(props, {
				style,
				className: style_module_default$5.stack
			})
		});
	});

// packages/ui/build-module/notice/root.mjs
	const STYLE_HASH_ATTRIBUTE$4 = "data-wp-hash";
	/**
	* Returns the shared style runtime registry.
	*
	* The registry is stored on `globalThis` so separately bundled copies of this
	* package can coordinate through the same document and style maps.
	*
	* @return The shared runtime registry.
	*/
	function getRuntime$4() {
		const globalScope = globalThis;
		if (globalScope.__wpStyleRuntime) return globalScope.__wpStyleRuntime;
		globalScope.__wpStyleRuntime = {
			documents: /* @__PURE__ */ new Map(),
			styles: /* @__PURE__ */ new Map(),
			injectedStyles: /* @__PURE__ */ new WeakMap()
		};
		if (typeof document !== "undefined") registerDocument$4(document);
		return globalScope.__wpStyleRuntime;
	}
	/**
	* Checks whether a document already contains a style tag for a hash.
	*
	* @param targetDocument Document to inspect.
	* @param hash           Stable hash for the transformed CSS.
	*
	* @return Whether the style hash already exists in the document.
	*/
	function documentContainsStyleHash$4(targetDocument, hash) {
		if (!targetDocument.head) return false;
		for (const style of targetDocument.head.querySelectorAll(`style[${STYLE_HASH_ATTRIBUTE$4}]`)) if (style.getAttribute(STYLE_HASH_ATTRIBUTE$4) === hash) return true;
		return false;
	}
	/**
	* Injects a registered style into a document, unless that document already
	* contains a style tag for the same hash.
	*
	* @param targetDocument Document to inject the style into.
	* @param hash           Stable hash for the transformed CSS.
	* @param css            CSS text to inject.
	*/
	function injectStyle$4(targetDocument, hash, css) {
		if (!targetDocument.head) return;
		const runtime = getRuntime$4();
		let injectedStyles = runtime.injectedStyles.get(targetDocument);
		if (!injectedStyles) {
			injectedStyles = /* @__PURE__ */ new Set();
			runtime.injectedStyles.set(targetDocument, injectedStyles);
		}
		if (injectedStyles.has(hash)) return;
		if (documentContainsStyleHash$4(targetDocument, hash)) {
			injectedStyles.add(hash);
			return;
		}
		const style = targetDocument.createElement("style");
		style.setAttribute(STYLE_HASH_ATTRIBUTE$4, hash);
		style.appendChild(targetDocument.createTextNode(css));
		targetDocument.head.appendChild(style);
		injectedStyles.add(hash);
	}
	/**
	* Registers a document as a style injection target.
	*
	* Existing registered styles are replayed into the document immediately.
	* Documents are reference-counted so multiple providers can safely register the
	* same document without one cleanup removing it while another registration is
	* still active.
	*
	* @param targetDocument Document to receive registered styles.
	* @return Cleanup function that unregisters this document registration.
	*/
	function registerDocument$4(targetDocument) {
		const runtime = getRuntime$4();
		runtime.documents.set(targetDocument, (runtime.documents.get(targetDocument) ?? 0) + 1);
		for (const [hash, css] of runtime.styles) injectStyle$4(targetDocument, hash, css);
		return () => {
			const count = runtime.documents.get(targetDocument);
			if (count === void 0) return;
			if (count <= 1) {
				runtime.documents.delete(targetDocument);
				return;
			}
			runtime.documents.set(targetDocument, count - 1);
		};
	}
	/**
	* Registers a style and injects it into all registered documents.
	*
	* The hash is used as the deduplication key, so calling this repeatedly with
	* the same hash will not add duplicate style tags to a document.
	* Registered styles are retained for the lifetime of the page so they can be
	* replayed into documents that are registered later.
	*
	* @param hash Stable hash for the transformed CSS.
	* @param css  CSS text to inject.
	*/
	function registerStyle$4(hash, css) {
		const runtime = getRuntime$4();
		runtime.styles.set(hash, css);
		for (const targetDocument of runtime.documents.keys()) injectStyle$4(targetDocument, hash, css);
	}
	registerStyle$4("37477070fb", "@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");
	var resets_module_default = { "box-sizing": "ccc29f9575c4c758__box-sizing" };
	registerStyle$4("7f409b5974", "@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._4fcc3ec10785101f__notice{--icon-height:var(--wpds-dimension-size-sm,24px);--text-vertical-padding:calc((var(--icon-height) - var(--wpds-typography-line-height-sm, 20px))/2);--wp-ui-notice-background-color:var(--wpds-color-background-surface-neutral-weak,#f3f3f3);--wp-ui-notice-border-color:var(--wpds-color-stroke-surface-neutral,#dbdbdb);--wp-ui-notice-text-color:var(--wpds-color-foreground-content-neutral,#1e1e1e);--wp-ui-notice-decorative-icon-color:var(--wpds-color-foreground-content-neutral,#1e1e1e);align-items:start;background-color:var(--wp-ui-notice-background-color);border:1px solid var(--wp-ui-notice-border-color);border-radius:var(--wpds-border-radius-lg,8px);container-type:inline-size;display:grid;grid-template-columns:auto 1fr auto;isolation:isolate;padding:var(--wpds-dimension-padding-md,12px)}._74ca1ccd439025f4__icon{color:var(--wp-ui-notice-decorative-icon-color);grid-column:1;grid-row:1;margin-inline-end:var(--wpds-dimension-gap-xs,4px)}.f19c24799aecdfc5__description{color:var(--wp-ui-notice-text-color);grid-column:2;padding-block:var(--text-vertical-padding)}._100c5d3a700ec2ac__actions{display:flex;flex-wrap:wrap;gap:var(--wpds-dimension-gap-md,12px);grid-column:2}._4fcc3ec10785101f__notice:has(._50e4e4eddbe03cd8__title) ._100c5d3a700ec2ac__actions,._4fcc3ec10785101f__notice:has(.f19c24799aecdfc5__description) ._100c5d3a700ec2ac__actions{margin-block-start:var(--wpds-dimension-gap-sm,8px)}._7c7ec66a1dc6b297__action-button{flex-shrink:0}._4691919b558484f8__action-link{flex-shrink:0;&:not(:first-child){margin-inline-start:var(--wpds-dimension-gap-xs,4px)}&:not(:last-child){margin-inline-end:var(--wpds-dimension-gap-xs,4px)}}._90875e884ded854f__close-icon{grid-column:3;grid-row:1;margin-inline-start:var(--wpds-dimension-gap-xs,4px)}.ce72fd4cad1504e2__is-info{--wp-ui-notice-background-color:var(--wpds-color-background-surface-info-weak,#f3f9ff);--wp-ui-notice-border-color:var(--wpds-color-stroke-surface-info,#acc5e2);--wp-ui-notice-text-color:var(--wpds-color-foreground-content-info,#001b4f);--wp-ui-notice-decorative-icon-color:var(--wpds-color-foreground-content-info-weak,#0069d5)}.a5920c712fea2eaa__is-warning{--wp-ui-notice-background-color:var(--wpds-color-background-surface-warning-weak,#fff7e1);--wp-ui-notice-border-color:var(--wpds-color-stroke-surface-warning,#e0bc7d);--wp-ui-notice-text-color:var(--wpds-color-foreground-content-warning,#2e1900);--wp-ui-notice-decorative-icon-color:var(--wpds-color-foreground-content-warning-weak,#906200)}._142aecffdc313859__is-success{--wp-ui-notice-background-color:var(--wpds-color-background-surface-success-weak,#ebffed);--wp-ui-notice-border-color:var(--wpds-color-stroke-surface-success,#91d29c);--wp-ui-notice-text-color:var(--wpds-color-foreground-content-success,#002900);--wp-ui-notice-decorative-icon-color:var(--wpds-color-foreground-content-success-weak,#007e2e)}.dc5849c75608480d__is-error{--wp-ui-notice-background-color:var(--wpds-color-background-surface-error-weak,#fff6f5);--wp-ui-notice-border-color:var(--wpds-color-stroke-surface-error,#e1b1a9);--wp-ui-notice-text-color:var(--wpds-color-foreground-content-error,#470000);--wp-ui-notice-decorative-icon-color:var(--wpds-color-foreground-content-error-weak,#cc1818)}@container (max-width: 320px){._4fcc3ec10785101f__notice:has(._50e4e4eddbe03cd8__title) ._100c5d3a700ec2ac__actions,._4fcc3ec10785101f__notice:has(._50e4e4eddbe03cd8__title) .f19c24799aecdfc5__description{grid-column:1/3}}}@layer compositions{._50e4e4eddbe03cd8__title{--_gcd-heading-color:var(--wp-ui-notice-text-color);color:var(--wp-ui-notice-text-color);grid-column:2;padding-block:var(--text-vertical-padding)}._4691919b558484f8__action-link{margin-block:auto}._4691919b558484f8__action-link,._7c7ec66a1dc6b297__action-button,._90875e884ded854f__close-icon{mix-blend-mode:luminosity;@media (forced-colors:active){mix-blend-mode:normal}}}}");
	var style_module_default$4 = {
		"notice": "_4fcc3ec10785101f__notice",
		"icon": "_74ca1ccd439025f4__icon",
		"description": "f19c24799aecdfc5__description",
		"actions": "_100c5d3a700ec2ac__actions",
		"title": "_50e4e4eddbe03cd8__title",
		"action-button": "_7c7ec66a1dc6b297__action-button",
		"action-link": "_4691919b558484f8__action-link",
		"close-icon": "_90875e884ded854f__close-icon",
		"is-info": "ce72fd4cad1504e2__is-info",
		"is-warning": "a5920c712fea2eaa__is-warning",
		"is-success": "_142aecffdc313859__is-success",
		"is-error": "dc5849c75608480d__is-error"
	};
	const icons = {
		neutral: null,
		info: info_default,
		warning: caution_default,
		success: published_default,
		error: error_default
	};
	/**
	* A notice component that communicates system status and provides actions.
	* Render inside `Notice.List` to announce added or changed messages. Outside
	* a list, it does not announce its content to assistive technology.
	*
	* ```jsx
	* import { Notice } from '@wordpress/ui';
	*
	* function MyComponent() {
	* 	return (
	* 		<Notice.Root intent="info">
	* 			<Notice.Title>Heading</Notice.Title>
	* 			<Notice.Description>Body text</Notice.Description>
	* 			<Notice.Actions>
	* 				<Notice.ActionButton>Action</Notice.ActionButton>
	* 			</Notice.Actions>
	* 			<Notice.CloseIconButton onClick={() => {}} />
	* 		</Notice.Root>
	* 	);
	* }
	* ```
	*/
	const Root = (0, _wordpress_element.forwardRef)(function Notice({ intent = "neutral", children, icon, render, politeness = "polite", spokenMessage, ...restProps }, ref) {
		const iconElement = icon === null ? null : icon ?? icons[intent];
		const defaultProps = {
			className: clsx(style_module_default$4.notice, style_module_default$4[`is-${intent}`], resets_module_default["box-sizing"]),
			"data-wp-ui-notice-politeness": politeness,
			"data-wp-ui-notice-spoken-message": spokenMessage,
			children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [children, iconElement && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Icon, {
				className: style_module_default$4.icon,
				icon: iconElement
			})] })
		};
		return useRender({
			defaultTagName: "div",
			render,
			ref,
			props: mergeProps(defaultProps, restProps)
		});
	});

// packages/ui/build-module/notice/title.mjs
	const STYLE_HASH_ATTRIBUTE$3 = "data-wp-hash";
	/**
	* Returns the shared style runtime registry.
	*
	* The registry is stored on `globalThis` so separately bundled copies of this
	* package can coordinate through the same document and style maps.
	*
	* @return The shared runtime registry.
	*/
	function getRuntime$3() {
		const globalScope = globalThis;
		if (globalScope.__wpStyleRuntime) return globalScope.__wpStyleRuntime;
		globalScope.__wpStyleRuntime = {
			documents: /* @__PURE__ */ new Map(),
			styles: /* @__PURE__ */ new Map(),
			injectedStyles: /* @__PURE__ */ new WeakMap()
		};
		if (typeof document !== "undefined") registerDocument$3(document);
		return globalScope.__wpStyleRuntime;
	}
	/**
	* Checks whether a document already contains a style tag for a hash.
	*
	* @param targetDocument Document to inspect.
	* @param hash           Stable hash for the transformed CSS.
	*
	* @return Whether the style hash already exists in the document.
	*/
	function documentContainsStyleHash$3(targetDocument, hash) {
		if (!targetDocument.head) return false;
		for (const style of targetDocument.head.querySelectorAll(`style[${STYLE_HASH_ATTRIBUTE$3}]`)) if (style.getAttribute(STYLE_HASH_ATTRIBUTE$3) === hash) return true;
		return false;
	}
	/**
	* Injects a registered style into a document, unless that document already
	* contains a style tag for the same hash.
	*
	* @param targetDocument Document to inject the style into.
	* @param hash           Stable hash for the transformed CSS.
	* @param css            CSS text to inject.
	*/
	function injectStyle$3(targetDocument, hash, css) {
		if (!targetDocument.head) return;
		const runtime = getRuntime$3();
		let injectedStyles = runtime.injectedStyles.get(targetDocument);
		if (!injectedStyles) {
			injectedStyles = /* @__PURE__ */ new Set();
			runtime.injectedStyles.set(targetDocument, injectedStyles);
		}
		if (injectedStyles.has(hash)) return;
		if (documentContainsStyleHash$3(targetDocument, hash)) {
			injectedStyles.add(hash);
			return;
		}
		const style = targetDocument.createElement("style");
		style.setAttribute(STYLE_HASH_ATTRIBUTE$3, hash);
		style.appendChild(targetDocument.createTextNode(css));
		targetDocument.head.appendChild(style);
		injectedStyles.add(hash);
	}
	/**
	* Registers a document as a style injection target.
	*
	* Existing registered styles are replayed into the document immediately.
	* Documents are reference-counted so multiple providers can safely register the
	* same document without one cleanup removing it while another registration is
	* still active.
	*
	* @param targetDocument Document to receive registered styles.
	* @return Cleanup function that unregisters this document registration.
	*/
	function registerDocument$3(targetDocument) {
		const runtime = getRuntime$3();
		runtime.documents.set(targetDocument, (runtime.documents.get(targetDocument) ?? 0) + 1);
		for (const [hash, css] of runtime.styles) injectStyle$3(targetDocument, hash, css);
		return () => {
			const count = runtime.documents.get(targetDocument);
			if (count === void 0) return;
			if (count <= 1) {
				runtime.documents.delete(targetDocument);
				return;
			}
			runtime.documents.set(targetDocument, count - 1);
		};
	}
	/**
	* Registers a style and injects it into all registered documents.
	*
	* The hash is used as the deduplication key, so calling this repeatedly with
	* the same hash will not add duplicate style tags to a document.
	* Registered styles are retained for the lifetime of the page so they can be
	* replayed into documents that are registered later.
	*
	* @param hash Stable hash for the transformed CSS.
	* @param css  CSS text to inject.
	*/
	function registerStyle$3(hash, css) {
		const runtime = getRuntime$3();
		runtime.styles.set(hash, css);
		for (const targetDocument of runtime.documents.keys()) injectStyle$3(targetDocument, hash, css);
	}
	registerStyle$3("7f409b5974", "@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._4fcc3ec10785101f__notice{--icon-height:var(--wpds-dimension-size-sm,24px);--text-vertical-padding:calc((var(--icon-height) - var(--wpds-typography-line-height-sm, 20px))/2);--wp-ui-notice-background-color:var(--wpds-color-background-surface-neutral-weak,#f3f3f3);--wp-ui-notice-border-color:var(--wpds-color-stroke-surface-neutral,#dbdbdb);--wp-ui-notice-text-color:var(--wpds-color-foreground-content-neutral,#1e1e1e);--wp-ui-notice-decorative-icon-color:var(--wpds-color-foreground-content-neutral,#1e1e1e);align-items:start;background-color:var(--wp-ui-notice-background-color);border:1px solid var(--wp-ui-notice-border-color);border-radius:var(--wpds-border-radius-lg,8px);container-type:inline-size;display:grid;grid-template-columns:auto 1fr auto;isolation:isolate;padding:var(--wpds-dimension-padding-md,12px)}._74ca1ccd439025f4__icon{color:var(--wp-ui-notice-decorative-icon-color);grid-column:1;grid-row:1;margin-inline-end:var(--wpds-dimension-gap-xs,4px)}.f19c24799aecdfc5__description{color:var(--wp-ui-notice-text-color);grid-column:2;padding-block:var(--text-vertical-padding)}._100c5d3a700ec2ac__actions{display:flex;flex-wrap:wrap;gap:var(--wpds-dimension-gap-md,12px);grid-column:2}._4fcc3ec10785101f__notice:has(._50e4e4eddbe03cd8__title) ._100c5d3a700ec2ac__actions,._4fcc3ec10785101f__notice:has(.f19c24799aecdfc5__description) ._100c5d3a700ec2ac__actions{margin-block-start:var(--wpds-dimension-gap-sm,8px)}._7c7ec66a1dc6b297__action-button{flex-shrink:0}._4691919b558484f8__action-link{flex-shrink:0;&:not(:first-child){margin-inline-start:var(--wpds-dimension-gap-xs,4px)}&:not(:last-child){margin-inline-end:var(--wpds-dimension-gap-xs,4px)}}._90875e884ded854f__close-icon{grid-column:3;grid-row:1;margin-inline-start:var(--wpds-dimension-gap-xs,4px)}.ce72fd4cad1504e2__is-info{--wp-ui-notice-background-color:var(--wpds-color-background-surface-info-weak,#f3f9ff);--wp-ui-notice-border-color:var(--wpds-color-stroke-surface-info,#acc5e2);--wp-ui-notice-text-color:var(--wpds-color-foreground-content-info,#001b4f);--wp-ui-notice-decorative-icon-color:var(--wpds-color-foreground-content-info-weak,#0069d5)}.a5920c712fea2eaa__is-warning{--wp-ui-notice-background-color:var(--wpds-color-background-surface-warning-weak,#fff7e1);--wp-ui-notice-border-color:var(--wpds-color-stroke-surface-warning,#e0bc7d);--wp-ui-notice-text-color:var(--wpds-color-foreground-content-warning,#2e1900);--wp-ui-notice-decorative-icon-color:var(--wpds-color-foreground-content-warning-weak,#906200)}._142aecffdc313859__is-success{--wp-ui-notice-background-color:var(--wpds-color-background-surface-success-weak,#ebffed);--wp-ui-notice-border-color:var(--wpds-color-stroke-surface-success,#91d29c);--wp-ui-notice-text-color:var(--wpds-color-foreground-content-success,#002900);--wp-ui-notice-decorative-icon-color:var(--wpds-color-foreground-content-success-weak,#007e2e)}.dc5849c75608480d__is-error{--wp-ui-notice-background-color:var(--wpds-color-background-surface-error-weak,#fff6f5);--wp-ui-notice-border-color:var(--wpds-color-stroke-surface-error,#e1b1a9);--wp-ui-notice-text-color:var(--wpds-color-foreground-content-error,#470000);--wp-ui-notice-decorative-icon-color:var(--wpds-color-foreground-content-error-weak,#cc1818)}@container (max-width: 320px){._4fcc3ec10785101f__notice:has(._50e4e4eddbe03cd8__title) ._100c5d3a700ec2ac__actions,._4fcc3ec10785101f__notice:has(._50e4e4eddbe03cd8__title) .f19c24799aecdfc5__description{grid-column:1/3}}}@layer compositions{._50e4e4eddbe03cd8__title{--_gcd-heading-color:var(--wp-ui-notice-text-color);color:var(--wp-ui-notice-text-color);grid-column:2;padding-block:var(--text-vertical-padding)}._4691919b558484f8__action-link{margin-block:auto}._4691919b558484f8__action-link,._7c7ec66a1dc6b297__action-button,._90875e884ded854f__close-icon{mix-blend-mode:luminosity;@media (forced-colors:active){mix-blend-mode:normal}}}}");
	var style_module_default$3 = {
		"notice": "_4fcc3ec10785101f__notice",
		"icon": "_74ca1ccd439025f4__icon",
		"description": "f19c24799aecdfc5__description",
		"actions": "_100c5d3a700ec2ac__actions",
		"title": "_50e4e4eddbe03cd8__title",
		"action-button": "_7c7ec66a1dc6b297__action-button",
		"action-link": "_4691919b558484f8__action-link",
		"close-icon": "_90875e884ded854f__close-icon",
		"is-info": "ce72fd4cad1504e2__is-info",
		"is-warning": "a5920c712fea2eaa__is-warning",
		"is-success": "_142aecffdc313859__is-success",
		"is-error": "dc5849c75608480d__is-error"
	};
	/**
	* A short heading that communicates the main message of the notice.
	*/
	const Title = (0, _wordpress_element.forwardRef)(function NoticeTitle({ className, ...props }, ref) {
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Text, {
			ref,
			variant: "heading-md",
			className: clsx(style_module_default$3.title, className),
			...props
		});
	});

// packages/ui/build-module/notice/description.mjs
	const STYLE_HASH_ATTRIBUTE$2 = "data-wp-hash";
	/**
	* Returns the shared style runtime registry.
	*
	* The registry is stored on `globalThis` so separately bundled copies of this
	* package can coordinate through the same document and style maps.
	*
	* @return The shared runtime registry.
	*/
	function getRuntime$2() {
		const globalScope = globalThis;
		if (globalScope.__wpStyleRuntime) return globalScope.__wpStyleRuntime;
		globalScope.__wpStyleRuntime = {
			documents: /* @__PURE__ */ new Map(),
			styles: /* @__PURE__ */ new Map(),
			injectedStyles: /* @__PURE__ */ new WeakMap()
		};
		if (typeof document !== "undefined") registerDocument$2(document);
		return globalScope.__wpStyleRuntime;
	}
	/**
	* Checks whether a document already contains a style tag for a hash.
	*
	* @param targetDocument Document to inspect.
	* @param hash           Stable hash for the transformed CSS.
	*
	* @return Whether the style hash already exists in the document.
	*/
	function documentContainsStyleHash$2(targetDocument, hash) {
		if (!targetDocument.head) return false;
		for (const style of targetDocument.head.querySelectorAll(`style[${STYLE_HASH_ATTRIBUTE$2}]`)) if (style.getAttribute(STYLE_HASH_ATTRIBUTE$2) === hash) return true;
		return false;
	}
	/**
	* Injects a registered style into a document, unless that document already
	* contains a style tag for the same hash.
	*
	* @param targetDocument Document to inject the style into.
	* @param hash           Stable hash for the transformed CSS.
	* @param css            CSS text to inject.
	*/
	function injectStyle$2(targetDocument, hash, css) {
		if (!targetDocument.head) return;
		const runtime = getRuntime$2();
		let injectedStyles = runtime.injectedStyles.get(targetDocument);
		if (!injectedStyles) {
			injectedStyles = /* @__PURE__ */ new Set();
			runtime.injectedStyles.set(targetDocument, injectedStyles);
		}
		if (injectedStyles.has(hash)) return;
		if (documentContainsStyleHash$2(targetDocument, hash)) {
			injectedStyles.add(hash);
			return;
		}
		const style = targetDocument.createElement("style");
		style.setAttribute(STYLE_HASH_ATTRIBUTE$2, hash);
		style.appendChild(targetDocument.createTextNode(css));
		targetDocument.head.appendChild(style);
		injectedStyles.add(hash);
	}
	/**
	* Registers a document as a style injection target.
	*
	* Existing registered styles are replayed into the document immediately.
	* Documents are reference-counted so multiple providers can safely register the
	* same document without one cleanup removing it while another registration is
	* still active.
	*
	* @param targetDocument Document to receive registered styles.
	* @return Cleanup function that unregisters this document registration.
	*/
	function registerDocument$2(targetDocument) {
		const runtime = getRuntime$2();
		runtime.documents.set(targetDocument, (runtime.documents.get(targetDocument) ?? 0) + 1);
		for (const [hash, css] of runtime.styles) injectStyle$2(targetDocument, hash, css);
		return () => {
			const count = runtime.documents.get(targetDocument);
			if (count === void 0) return;
			if (count <= 1) {
				runtime.documents.delete(targetDocument);
				return;
			}
			runtime.documents.set(targetDocument, count - 1);
		};
	}
	/**
	* Registers a style and injects it into all registered documents.
	*
	* The hash is used as the deduplication key, so calling this repeatedly with
	* the same hash will not add duplicate style tags to a document.
	* Registered styles are retained for the lifetime of the page so they can be
	* replayed into documents that are registered later.
	*
	* @param hash Stable hash for the transformed CSS.
	* @param css  CSS text to inject.
	*/
	function registerStyle$2(hash, css) {
		const runtime = getRuntime$2();
		runtime.styles.set(hash, css);
		for (const targetDocument of runtime.documents.keys()) injectStyle$2(targetDocument, hash, css);
	}
	registerStyle$2("7f409b5974", "@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._4fcc3ec10785101f__notice{--icon-height:var(--wpds-dimension-size-sm,24px);--text-vertical-padding:calc((var(--icon-height) - var(--wpds-typography-line-height-sm, 20px))/2);--wp-ui-notice-background-color:var(--wpds-color-background-surface-neutral-weak,#f3f3f3);--wp-ui-notice-border-color:var(--wpds-color-stroke-surface-neutral,#dbdbdb);--wp-ui-notice-text-color:var(--wpds-color-foreground-content-neutral,#1e1e1e);--wp-ui-notice-decorative-icon-color:var(--wpds-color-foreground-content-neutral,#1e1e1e);align-items:start;background-color:var(--wp-ui-notice-background-color);border:1px solid var(--wp-ui-notice-border-color);border-radius:var(--wpds-border-radius-lg,8px);container-type:inline-size;display:grid;grid-template-columns:auto 1fr auto;isolation:isolate;padding:var(--wpds-dimension-padding-md,12px)}._74ca1ccd439025f4__icon{color:var(--wp-ui-notice-decorative-icon-color);grid-column:1;grid-row:1;margin-inline-end:var(--wpds-dimension-gap-xs,4px)}.f19c24799aecdfc5__description{color:var(--wp-ui-notice-text-color);grid-column:2;padding-block:var(--text-vertical-padding)}._100c5d3a700ec2ac__actions{display:flex;flex-wrap:wrap;gap:var(--wpds-dimension-gap-md,12px);grid-column:2}._4fcc3ec10785101f__notice:has(._50e4e4eddbe03cd8__title) ._100c5d3a700ec2ac__actions,._4fcc3ec10785101f__notice:has(.f19c24799aecdfc5__description) ._100c5d3a700ec2ac__actions{margin-block-start:var(--wpds-dimension-gap-sm,8px)}._7c7ec66a1dc6b297__action-button{flex-shrink:0}._4691919b558484f8__action-link{flex-shrink:0;&:not(:first-child){margin-inline-start:var(--wpds-dimension-gap-xs,4px)}&:not(:last-child){margin-inline-end:var(--wpds-dimension-gap-xs,4px)}}._90875e884ded854f__close-icon{grid-column:3;grid-row:1;margin-inline-start:var(--wpds-dimension-gap-xs,4px)}.ce72fd4cad1504e2__is-info{--wp-ui-notice-background-color:var(--wpds-color-background-surface-info-weak,#f3f9ff);--wp-ui-notice-border-color:var(--wpds-color-stroke-surface-info,#acc5e2);--wp-ui-notice-text-color:var(--wpds-color-foreground-content-info,#001b4f);--wp-ui-notice-decorative-icon-color:var(--wpds-color-foreground-content-info-weak,#0069d5)}.a5920c712fea2eaa__is-warning{--wp-ui-notice-background-color:var(--wpds-color-background-surface-warning-weak,#fff7e1);--wp-ui-notice-border-color:var(--wpds-color-stroke-surface-warning,#e0bc7d);--wp-ui-notice-text-color:var(--wpds-color-foreground-content-warning,#2e1900);--wp-ui-notice-decorative-icon-color:var(--wpds-color-foreground-content-warning-weak,#906200)}._142aecffdc313859__is-success{--wp-ui-notice-background-color:var(--wpds-color-background-surface-success-weak,#ebffed);--wp-ui-notice-border-color:var(--wpds-color-stroke-surface-success,#91d29c);--wp-ui-notice-text-color:var(--wpds-color-foreground-content-success,#002900);--wp-ui-notice-decorative-icon-color:var(--wpds-color-foreground-content-success-weak,#007e2e)}.dc5849c75608480d__is-error{--wp-ui-notice-background-color:var(--wpds-color-background-surface-error-weak,#fff6f5);--wp-ui-notice-border-color:var(--wpds-color-stroke-surface-error,#e1b1a9);--wp-ui-notice-text-color:var(--wpds-color-foreground-content-error,#470000);--wp-ui-notice-decorative-icon-color:var(--wpds-color-foreground-content-error-weak,#cc1818)}@container (max-width: 320px){._4fcc3ec10785101f__notice:has(._50e4e4eddbe03cd8__title) ._100c5d3a700ec2ac__actions,._4fcc3ec10785101f__notice:has(._50e4e4eddbe03cd8__title) .f19c24799aecdfc5__description{grid-column:1/3}}}@layer compositions{._50e4e4eddbe03cd8__title{--_gcd-heading-color:var(--wp-ui-notice-text-color);color:var(--wp-ui-notice-text-color);grid-column:2;padding-block:var(--text-vertical-padding)}._4691919b558484f8__action-link{margin-block:auto}._4691919b558484f8__action-link,._7c7ec66a1dc6b297__action-button,._90875e884ded854f__close-icon{mix-blend-mode:luminosity;@media (forced-colors:active){mix-blend-mode:normal}}}}");
	var style_module_default$2 = {
		"notice": "_4fcc3ec10785101f__notice",
		"icon": "_74ca1ccd439025f4__icon",
		"description": "f19c24799aecdfc5__description",
		"actions": "_100c5d3a700ec2ac__actions",
		"title": "_50e4e4eddbe03cd8__title",
		"action-button": "_7c7ec66a1dc6b297__action-button",
		"action-link": "_4691919b558484f8__action-link",
		"close-icon": "_90875e884ded854f__close-icon",
		"is-info": "ce72fd4cad1504e2__is-info",
		"is-warning": "a5920c712fea2eaa__is-warning",
		"is-success": "_142aecffdc313859__is-success",
		"is-error": "dc5849c75608480d__is-error"
	};
	/**
	* The description text for a notice.
	*/
	const Description = (0, _wordpress_element.forwardRef)(function NoticeDescription({ className, ...props }, ref) {
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Text, {
			ref,
			variant: "body-md",
			className: clsx(style_module_default$2.description, className),
			...props
		});
	});

// packages/ui/build-module/notice/actions.mjs
	const STYLE_HASH_ATTRIBUTE$1 = "data-wp-hash";
	/**
	* Returns the shared style runtime registry.
	*
	* The registry is stored on `globalThis` so separately bundled copies of this
	* package can coordinate through the same document and style maps.
	*
	* @return The shared runtime registry.
	*/
	function getRuntime$1() {
		const globalScope = globalThis;
		if (globalScope.__wpStyleRuntime) return globalScope.__wpStyleRuntime;
		globalScope.__wpStyleRuntime = {
			documents: /* @__PURE__ */ new Map(),
			styles: /* @__PURE__ */ new Map(),
			injectedStyles: /* @__PURE__ */ new WeakMap()
		};
		if (typeof document !== "undefined") registerDocument$1(document);
		return globalScope.__wpStyleRuntime;
	}
	/**
	* Checks whether a document already contains a style tag for a hash.
	*
	* @param targetDocument Document to inspect.
	* @param hash           Stable hash for the transformed CSS.
	*
	* @return Whether the style hash already exists in the document.
	*/
	function documentContainsStyleHash$1(targetDocument, hash) {
		if (!targetDocument.head) return false;
		for (const style of targetDocument.head.querySelectorAll(`style[${STYLE_HASH_ATTRIBUTE$1}]`)) if (style.getAttribute(STYLE_HASH_ATTRIBUTE$1) === hash) return true;
		return false;
	}
	/**
	* Injects a registered style into a document, unless that document already
	* contains a style tag for the same hash.
	*
	* @param targetDocument Document to inject the style into.
	* @param hash           Stable hash for the transformed CSS.
	* @param css            CSS text to inject.
	*/
	function injectStyle$1(targetDocument, hash, css) {
		if (!targetDocument.head) return;
		const runtime = getRuntime$1();
		let injectedStyles = runtime.injectedStyles.get(targetDocument);
		if (!injectedStyles) {
			injectedStyles = /* @__PURE__ */ new Set();
			runtime.injectedStyles.set(targetDocument, injectedStyles);
		}
		if (injectedStyles.has(hash)) return;
		if (documentContainsStyleHash$1(targetDocument, hash)) {
			injectedStyles.add(hash);
			return;
		}
		const style = targetDocument.createElement("style");
		style.setAttribute(STYLE_HASH_ATTRIBUTE$1, hash);
		style.appendChild(targetDocument.createTextNode(css));
		targetDocument.head.appendChild(style);
		injectedStyles.add(hash);
	}
	/**
	* Registers a document as a style injection target.
	*
	* Existing registered styles are replayed into the document immediately.
	* Documents are reference-counted so multiple providers can safely register the
	* same document without one cleanup removing it while another registration is
	* still active.
	*
	* @param targetDocument Document to receive registered styles.
	* @return Cleanup function that unregisters this document registration.
	*/
	function registerDocument$1(targetDocument) {
		const runtime = getRuntime$1();
		runtime.documents.set(targetDocument, (runtime.documents.get(targetDocument) ?? 0) + 1);
		for (const [hash, css] of runtime.styles) injectStyle$1(targetDocument, hash, css);
		return () => {
			const count = runtime.documents.get(targetDocument);
			if (count === void 0) return;
			if (count <= 1) {
				runtime.documents.delete(targetDocument);
				return;
			}
			runtime.documents.set(targetDocument, count - 1);
		};
	}
	/**
	* Registers a style and injects it into all registered documents.
	*
	* The hash is used as the deduplication key, so calling this repeatedly with
	* the same hash will not add duplicate style tags to a document.
	* Registered styles are retained for the lifetime of the page so they can be
	* replayed into documents that are registered later.
	*
	* @param hash Stable hash for the transformed CSS.
	* @param css  CSS text to inject.
	*/
	function registerStyle$1(hash, css) {
		const runtime = getRuntime$1();
		runtime.styles.set(hash, css);
		for (const targetDocument of runtime.documents.keys()) injectStyle$1(targetDocument, hash, css);
	}
	registerStyle$1("7f409b5974", "@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._4fcc3ec10785101f__notice{--icon-height:var(--wpds-dimension-size-sm,24px);--text-vertical-padding:calc((var(--icon-height) - var(--wpds-typography-line-height-sm, 20px))/2);--wp-ui-notice-background-color:var(--wpds-color-background-surface-neutral-weak,#f3f3f3);--wp-ui-notice-border-color:var(--wpds-color-stroke-surface-neutral,#dbdbdb);--wp-ui-notice-text-color:var(--wpds-color-foreground-content-neutral,#1e1e1e);--wp-ui-notice-decorative-icon-color:var(--wpds-color-foreground-content-neutral,#1e1e1e);align-items:start;background-color:var(--wp-ui-notice-background-color);border:1px solid var(--wp-ui-notice-border-color);border-radius:var(--wpds-border-radius-lg,8px);container-type:inline-size;display:grid;grid-template-columns:auto 1fr auto;isolation:isolate;padding:var(--wpds-dimension-padding-md,12px)}._74ca1ccd439025f4__icon{color:var(--wp-ui-notice-decorative-icon-color);grid-column:1;grid-row:1;margin-inline-end:var(--wpds-dimension-gap-xs,4px)}.f19c24799aecdfc5__description{color:var(--wp-ui-notice-text-color);grid-column:2;padding-block:var(--text-vertical-padding)}._100c5d3a700ec2ac__actions{display:flex;flex-wrap:wrap;gap:var(--wpds-dimension-gap-md,12px);grid-column:2}._4fcc3ec10785101f__notice:has(._50e4e4eddbe03cd8__title) ._100c5d3a700ec2ac__actions,._4fcc3ec10785101f__notice:has(.f19c24799aecdfc5__description) ._100c5d3a700ec2ac__actions{margin-block-start:var(--wpds-dimension-gap-sm,8px)}._7c7ec66a1dc6b297__action-button{flex-shrink:0}._4691919b558484f8__action-link{flex-shrink:0;&:not(:first-child){margin-inline-start:var(--wpds-dimension-gap-xs,4px)}&:not(:last-child){margin-inline-end:var(--wpds-dimension-gap-xs,4px)}}._90875e884ded854f__close-icon{grid-column:3;grid-row:1;margin-inline-start:var(--wpds-dimension-gap-xs,4px)}.ce72fd4cad1504e2__is-info{--wp-ui-notice-background-color:var(--wpds-color-background-surface-info-weak,#f3f9ff);--wp-ui-notice-border-color:var(--wpds-color-stroke-surface-info,#acc5e2);--wp-ui-notice-text-color:var(--wpds-color-foreground-content-info,#001b4f);--wp-ui-notice-decorative-icon-color:var(--wpds-color-foreground-content-info-weak,#0069d5)}.a5920c712fea2eaa__is-warning{--wp-ui-notice-background-color:var(--wpds-color-background-surface-warning-weak,#fff7e1);--wp-ui-notice-border-color:var(--wpds-color-stroke-surface-warning,#e0bc7d);--wp-ui-notice-text-color:var(--wpds-color-foreground-content-warning,#2e1900);--wp-ui-notice-decorative-icon-color:var(--wpds-color-foreground-content-warning-weak,#906200)}._142aecffdc313859__is-success{--wp-ui-notice-background-color:var(--wpds-color-background-surface-success-weak,#ebffed);--wp-ui-notice-border-color:var(--wpds-color-stroke-surface-success,#91d29c);--wp-ui-notice-text-color:var(--wpds-color-foreground-content-success,#002900);--wp-ui-notice-decorative-icon-color:var(--wpds-color-foreground-content-success-weak,#007e2e)}.dc5849c75608480d__is-error{--wp-ui-notice-background-color:var(--wpds-color-background-surface-error-weak,#fff6f5);--wp-ui-notice-border-color:var(--wpds-color-stroke-surface-error,#e1b1a9);--wp-ui-notice-text-color:var(--wpds-color-foreground-content-error,#470000);--wp-ui-notice-decorative-icon-color:var(--wpds-color-foreground-content-error-weak,#cc1818)}@container (max-width: 320px){._4fcc3ec10785101f__notice:has(._50e4e4eddbe03cd8__title) ._100c5d3a700ec2ac__actions,._4fcc3ec10785101f__notice:has(._50e4e4eddbe03cd8__title) .f19c24799aecdfc5__description{grid-column:1/3}}}@layer compositions{._50e4e4eddbe03cd8__title{--_gcd-heading-color:var(--wp-ui-notice-text-color);color:var(--wp-ui-notice-text-color);grid-column:2;padding-block:var(--text-vertical-padding)}._4691919b558484f8__action-link{margin-block:auto}._4691919b558484f8__action-link,._7c7ec66a1dc6b297__action-button,._90875e884ded854f__close-icon{mix-blend-mode:luminosity;@media (forced-colors:active){mix-blend-mode:normal}}}}");
	var style_module_default$1 = {
		"notice": "_4fcc3ec10785101f__notice",
		"icon": "_74ca1ccd439025f4__icon",
		"description": "f19c24799aecdfc5__description",
		"actions": "_100c5d3a700ec2ac__actions",
		"title": "_50e4e4eddbe03cd8__title",
		"action-button": "_7c7ec66a1dc6b297__action-button",
		"action-link": "_4691919b558484f8__action-link",
		"close-icon": "_90875e884ded854f__close-icon",
		"is-info": "ce72fd4cad1504e2__is-info",
		"is-warning": "a5920c712fea2eaa__is-warning",
		"is-success": "_142aecffdc313859__is-success",
		"is-error": "dc5849c75608480d__is-error"
	};
	/**
	* A container for Notice.ActionButton, Notice.ActionButtonLink and Notice.ActionLink.
	*/
	const Actions = (0, _wordpress_element.forwardRef)(function NoticeActions({ render, ...props }, ref) {
		return useRender({
			defaultTagName: "div",
			render,
			ref,
			props: mergeProps({ className: style_module_default$1.actions }, props)
		});
	});

// packages/ui/build-module/notice/action-button.mjs
	const STYLE_HASH_ATTRIBUTE = "data-wp-hash";
	/**
	* Returns the shared style runtime registry.
	*
	* The registry is stored on `globalThis` so separately bundled copies of this
	* package can coordinate through the same document and style maps.
	*
	* @return The shared runtime registry.
	*/
	function getRuntime() {
		const globalScope = globalThis;
		if (globalScope.__wpStyleRuntime) return globalScope.__wpStyleRuntime;
		globalScope.__wpStyleRuntime = {
			documents: /* @__PURE__ */ new Map(),
			styles: /* @__PURE__ */ new Map(),
			injectedStyles: /* @__PURE__ */ new WeakMap()
		};
		if (typeof document !== "undefined") registerDocument(document);
		return globalScope.__wpStyleRuntime;
	}
	/**
	* Checks whether a document already contains a style tag for a hash.
	*
	* @param targetDocument Document to inspect.
	* @param hash           Stable hash for the transformed CSS.
	*
	* @return Whether the style hash already exists in the document.
	*/
	function documentContainsStyleHash(targetDocument, hash) {
		if (!targetDocument.head) return false;
		for (const style of targetDocument.head.querySelectorAll(`style[${STYLE_HASH_ATTRIBUTE}]`)) if (style.getAttribute(STYLE_HASH_ATTRIBUTE) === hash) return true;
		return false;
	}
	/**
	* Injects a registered style into a document, unless that document already
	* contains a style tag for the same hash.
	*
	* @param targetDocument Document to inject the style into.
	* @param hash           Stable hash for the transformed CSS.
	* @param css            CSS text to inject.
	*/
	function injectStyle(targetDocument, hash, css) {
		if (!targetDocument.head) return;
		const runtime = getRuntime();
		let injectedStyles = runtime.injectedStyles.get(targetDocument);
		if (!injectedStyles) {
			injectedStyles = /* @__PURE__ */ new Set();
			runtime.injectedStyles.set(targetDocument, injectedStyles);
		}
		if (injectedStyles.has(hash)) return;
		if (documentContainsStyleHash(targetDocument, hash)) {
			injectedStyles.add(hash);
			return;
		}
		const style = targetDocument.createElement("style");
		style.setAttribute(STYLE_HASH_ATTRIBUTE, hash);
		style.appendChild(targetDocument.createTextNode(css));
		targetDocument.head.appendChild(style);
		injectedStyles.add(hash);
	}
	/**
	* Registers a document as a style injection target.
	*
	* Existing registered styles are replayed into the document immediately.
	* Documents are reference-counted so multiple providers can safely register the
	* same document without one cleanup removing it while another registration is
	* still active.
	*
	* @param targetDocument Document to receive registered styles.
	* @return Cleanup function that unregisters this document registration.
	*/
	function registerDocument(targetDocument) {
		const runtime = getRuntime();
		runtime.documents.set(targetDocument, (runtime.documents.get(targetDocument) ?? 0) + 1);
		for (const [hash, css] of runtime.styles) injectStyle(targetDocument, hash, css);
		return () => {
			const count = runtime.documents.get(targetDocument);
			if (count === void 0) return;
			if (count <= 1) {
				runtime.documents.delete(targetDocument);
				return;
			}
			runtime.documents.set(targetDocument, count - 1);
		};
	}
	/**
	* Registers a style and injects it into all registered documents.
	*
	* The hash is used as the deduplication key, so calling this repeatedly with
	* the same hash will not add duplicate style tags to a document.
	* Registered styles are retained for the lifetime of the page so they can be
	* replayed into documents that are registered later.
	*
	* @param hash Stable hash for the transformed CSS.
	* @param css  CSS text to inject.
	*/
	function registerStyle(hash, css) {
		const runtime = getRuntime();
		runtime.styles.set(hash, css);
		for (const targetDocument of runtime.documents.keys()) injectStyle(targetDocument, hash, css);
	}
	registerStyle("7f409b5974", "@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._4fcc3ec10785101f__notice{--icon-height:var(--wpds-dimension-size-sm,24px);--text-vertical-padding:calc((var(--icon-height) - var(--wpds-typography-line-height-sm, 20px))/2);--wp-ui-notice-background-color:var(--wpds-color-background-surface-neutral-weak,#f3f3f3);--wp-ui-notice-border-color:var(--wpds-color-stroke-surface-neutral,#dbdbdb);--wp-ui-notice-text-color:var(--wpds-color-foreground-content-neutral,#1e1e1e);--wp-ui-notice-decorative-icon-color:var(--wpds-color-foreground-content-neutral,#1e1e1e);align-items:start;background-color:var(--wp-ui-notice-background-color);border:1px solid var(--wp-ui-notice-border-color);border-radius:var(--wpds-border-radius-lg,8px);container-type:inline-size;display:grid;grid-template-columns:auto 1fr auto;isolation:isolate;padding:var(--wpds-dimension-padding-md,12px)}._74ca1ccd439025f4__icon{color:var(--wp-ui-notice-decorative-icon-color);grid-column:1;grid-row:1;margin-inline-end:var(--wpds-dimension-gap-xs,4px)}.f19c24799aecdfc5__description{color:var(--wp-ui-notice-text-color);grid-column:2;padding-block:var(--text-vertical-padding)}._100c5d3a700ec2ac__actions{display:flex;flex-wrap:wrap;gap:var(--wpds-dimension-gap-md,12px);grid-column:2}._4fcc3ec10785101f__notice:has(._50e4e4eddbe03cd8__title) ._100c5d3a700ec2ac__actions,._4fcc3ec10785101f__notice:has(.f19c24799aecdfc5__description) ._100c5d3a700ec2ac__actions{margin-block-start:var(--wpds-dimension-gap-sm,8px)}._7c7ec66a1dc6b297__action-button{flex-shrink:0}._4691919b558484f8__action-link{flex-shrink:0;&:not(:first-child){margin-inline-start:var(--wpds-dimension-gap-xs,4px)}&:not(:last-child){margin-inline-end:var(--wpds-dimension-gap-xs,4px)}}._90875e884ded854f__close-icon{grid-column:3;grid-row:1;margin-inline-start:var(--wpds-dimension-gap-xs,4px)}.ce72fd4cad1504e2__is-info{--wp-ui-notice-background-color:var(--wpds-color-background-surface-info-weak,#f3f9ff);--wp-ui-notice-border-color:var(--wpds-color-stroke-surface-info,#acc5e2);--wp-ui-notice-text-color:var(--wpds-color-foreground-content-info,#001b4f);--wp-ui-notice-decorative-icon-color:var(--wpds-color-foreground-content-info-weak,#0069d5)}.a5920c712fea2eaa__is-warning{--wp-ui-notice-background-color:var(--wpds-color-background-surface-warning-weak,#fff7e1);--wp-ui-notice-border-color:var(--wpds-color-stroke-surface-warning,#e0bc7d);--wp-ui-notice-text-color:var(--wpds-color-foreground-content-warning,#2e1900);--wp-ui-notice-decorative-icon-color:var(--wpds-color-foreground-content-warning-weak,#906200)}._142aecffdc313859__is-success{--wp-ui-notice-background-color:var(--wpds-color-background-surface-success-weak,#ebffed);--wp-ui-notice-border-color:var(--wpds-color-stroke-surface-success,#91d29c);--wp-ui-notice-text-color:var(--wpds-color-foreground-content-success,#002900);--wp-ui-notice-decorative-icon-color:var(--wpds-color-foreground-content-success-weak,#007e2e)}.dc5849c75608480d__is-error{--wp-ui-notice-background-color:var(--wpds-color-background-surface-error-weak,#fff6f5);--wp-ui-notice-border-color:var(--wpds-color-stroke-surface-error,#e1b1a9);--wp-ui-notice-text-color:var(--wpds-color-foreground-content-error,#470000);--wp-ui-notice-decorative-icon-color:var(--wpds-color-foreground-content-error-weak,#cc1818)}@container (max-width: 320px){._4fcc3ec10785101f__notice:has(._50e4e4eddbe03cd8__title) ._100c5d3a700ec2ac__actions,._4fcc3ec10785101f__notice:has(._50e4e4eddbe03cd8__title) .f19c24799aecdfc5__description{grid-column:1/3}}}@layer compositions{._50e4e4eddbe03cd8__title{--_gcd-heading-color:var(--wp-ui-notice-text-color);color:var(--wp-ui-notice-text-color);grid-column:2;padding-block:var(--text-vertical-padding)}._4691919b558484f8__action-link{margin-block:auto}._4691919b558484f8__action-link,._7c7ec66a1dc6b297__action-button,._90875e884ded854f__close-icon{mix-blend-mode:luminosity;@media (forced-colors:active){mix-blend-mode:normal}}}}");
	var style_module_default = {
		"notice": "_4fcc3ec10785101f__notice",
		"icon": "_74ca1ccd439025f4__icon",
		"description": "f19c24799aecdfc5__description",
		"actions": "_100c5d3a700ec2ac__actions",
		"title": "_50e4e4eddbe03cd8__title",
		"action-button": "_7c7ec66a1dc6b297__action-button",
		"action-link": "_4691919b558484f8__action-link",
		"close-icon": "_90875e884ded854f__close-icon",
		"is-info": "ce72fd4cad1504e2__is-info",
		"is-warning": "a5920c712fea2eaa__is-warning",
		"is-success": "_142aecffdc313859__is-success",
		"is-error": "dc5849c75608480d__is-error"
	};
	/**
	* An action button for use within Notice.Actions.
	*/
	const ActionButton = (0, _wordpress_element.forwardRef)(function NoticeActionButton({ className, loading, loadingAnnouncement, variant, ...props }, ref) {
		const loadingProps = loading !== void 0 ? {
			loading,
			loadingAnnouncement: loadingAnnouncement ?? ""
		} : {};
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Button$7, {
			...props,
			...loadingProps,
			ref,
			size: "compact",
			tone: "neutral",
			variant,
			className: clsx(style_module_default["action-button"], style_module_default[`is-action-button-${variant}`], className)
		});
	});

// packages/admin-ui/build-module/navigable-region/index.mjs
	const NavigableRegion = (0, _wordpress_element.forwardRef)(({ children, className, ariaLabel, as: Tag = "div", ...props }, ref) => {
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Tag, {
			ref,
			className: clsx("admin-ui-navigable-region", className),
			"aria-label": ariaLabel,
			role: "region",
			tabIndex: "-1",
			...props,
			children
		});
	});
	NavigableRegion.displayName = "NavigableRegion";

// packages/admin-ui/build-module/admin-theme-colors/index.mjs
	const DEFAULT_THEME_COLORS = {
		primary: "#3858e9",
		background: "#121514"
	};
	const ADMIN_THEME_COLORS = /* @__PURE__ */ new Map([
		["modern", DEFAULT_THEME_COLORS],
		["fresh", {
			primary: "#006daa",
			background: "#121618"
		}],
		["midnight", {
			primary: "#bf332b",
			background: "#111416"
		}],
		["coffee", {
			primary: "#916745",
			background: "#5b534d"
		}],
		["ocean", {
			primary: "#567958",
			background: "#5f787f"
		}],
		["blue", {
			primary: "#437aa8",
			background: "#24567e"
		}],
		["ectoplasm", {
			primary: "#606e00",
			background: "#544769"
		}],
		["sunrise", {
			primary: "#ad631e",
			background: "#933330"
		}],
		["light", {
			primary: "#007cba",
			background: "#eaeeed"
		}]
	]);
	/**
	* Reads the active WordPress admin color scheme from the `admin-color-*` body
	* class and returns its primary and background colors. Intended to seed a
	* `ThemeProvider` (`color` prop) so the design system matches the user's chosen
	* admin color scheme.
	*
	* @return The primary and background colors for the active admin color scheme.
	*/
	function getAdminThemeColors() {
		const scheme = document.body.className.match(/admin-color-([\w-]+)/)?.[1] ?? "modern";
		return ADMIN_THEME_COLORS.get(scheme) ?? DEFAULT_THEME_COLORS;
	}

// packages/interface/build-module/components/interface-skeleton/index.mjs
	const ANIMATION_DURATION = .25;
	const commonTransition = {
		type: "tween",
		duration: ANIMATION_DURATION,
		ease: [
			.6,
			0,
			.4,
			1
		]
	};
	function useHTMLClass(className) {
		(0, _wordpress_element.useEffect)(() => {
			const element = document && document.querySelector(`html:not(.${className})`);
			if (!element) return;
			element.classList.toggle(className);
			return () => {
				element.classList.toggle(className);
			};
		}, [className]);
	}
	const headerVariants = {
		hidden: {
			opacity: 1,
			marginTop: -60
		},
		visible: {
			opacity: 1,
			marginTop: 0
		},
		distractionFreeHover: {
			opacity: 1,
			marginTop: 0,
			transition: {
				...commonTransition,
				delay: .2,
				delayChildren: .2
			}
		},
		distractionFreeHidden: {
			opacity: 0,
			marginTop: -60
		},
		distractionFreeDisabled: {
			opacity: 0,
			marginTop: 0,
			transition: {
				...commonTransition,
				delay: .8,
				delayChildren: .8
			}
		}
	};
	function InterfaceSkeleton({ isDistractionFree, footer, header, editorNotices, sidebar, secondarySidebar, content, actions, labels, className }, ref) {
		const isMobileViewport = (0, _wordpress_compose.useViewportMatch)("medium", "<");
		const defaultTransition = {
			type: "tween",
			duration: (0, _wordpress_compose.useReducedMotion)() ? 0 : ANIMATION_DURATION,
			ease: [
				.6,
				0,
				.4,
				1
			]
		};
		useHTMLClass("interface-interface-skeleton__html-container");
		const mergedLabels = {
			header: (0, _wordpress_i18n._x)(
				/** translators: accessibility text for the top bar landmark region. */
				"Header",
				"header landmark area"
			),
			body: (0, _wordpress_i18n.__)(
				/** translators: accessibility text for the content landmark region. */
				"Content"
			),
			secondarySidebar: (0, _wordpress_i18n.__)(
				/** translators: accessibility text for the secondary sidebar landmark region. */
				"Block Library"
			),
			sidebar: (0, _wordpress_i18n._x)(
				/** translators: accessibility text for the settings landmark region. */
				"Settings",
				"settings landmark area"
			),
			actions: (0, _wordpress_i18n.__)(
				/** translators: accessibility text for the publish landmark region. */
				"Publish"
			),
			footer: (0, _wordpress_i18n.__)(
				/** translators: accessibility text for the footer landmark region. */
				"Footer"
			),
			...labels
		};
		return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			ref,
			className: clsx(className, "interface-interface-skeleton", !!footer && "has-footer"),
			children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "interface-interface-skeleton__editor",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_components.__unstableAnimatePresence, {
						initial: false,
						children: !!header && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(NavigableRegion, {
							as: _wordpress_components.__unstableMotion.div,
							className: "interface-interface-skeleton__header",
							ariaLabel: mergedLabels.header,
							initial: isDistractionFree && !isMobileViewport ? "distractionFreeHidden" : "hidden",
							whileHover: isDistractionFree && !isMobileViewport ? "distractionFreeHover" : "visible",
							animate: isDistractionFree && !isMobileViewport ? "distractionFreeDisabled" : "visible",
							exit: isDistractionFree && !isMobileViewport ? "distractionFreeHidden" : "hidden",
							variants: headerVariants,
							transition: defaultTransition,
							children: header
						})
					}),
					isDistractionFree && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "interface-interface-skeleton__header",
						children: editorNotices
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "interface-interface-skeleton__body",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_components.__unstableAnimatePresence, {
								initial: false,
								children: !!secondarySidebar && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(NavigableRegion, {
									className: "interface-interface-skeleton__secondary-sidebar",
									ariaLabel: mergedLabels.secondarySidebar,
									as: _wordpress_components.__unstableMotion.div,
									initial: "closed",
									animate: "open",
									exit: "closed",
									variants: {
										open: { width: "auto" },
										closed: { width: 0 }
									},
									transition: defaultTransition,
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_components.__unstableMotion.div, {
										style: {
											width: isMobileViewport ? "100vw" : "max-content",
											height: "100%"
										},
										variants: {
											open: { x: 0 },
											closed: { x: (0, _wordpress_i18n.isRTL)() ? "100%" : "-100%" }
										},
										transition: defaultTransition,
										children: secondarySidebar
									})
								})
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(NavigableRegion, {
								className: "interface-interface-skeleton__content",
								ariaLabel: mergedLabels.body,
								children: content
							}),
							!!sidebar && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(NavigableRegion, {
								className: "interface-interface-skeleton__sidebar",
								ariaLabel: mergedLabels.sidebar,
								children: sidebar
							}),
							!!actions && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(NavigableRegion, {
								className: "interface-interface-skeleton__actions",
								ariaLabel: mergedLabels.actions,
								children: actions
							})
						]
					})
				]
			}), !!footer && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(NavigableRegion, {
				className: "interface-interface-skeleton__footer",
				ariaLabel: mergedLabels.footer,
				children: footer
			})]
		});
	}
	var interface_skeleton_default = (0, _wordpress_element.forwardRef)(InterfaceSkeleton);

// packages/edit-widgets/build-module/store/transformers.mjs
/**
	* Converts a widget entity record into a block.
	*
	* @param widget The widget entity record.
	* @return a block (converted from the entity record).
	*/
	function transformWidgetToBlock(widget) {
		if (widget.id_base === "block") {
			const parsedBlocks = (0, _wordpress_blocks.parse)(widget.instance.raw.content, { __unstableSkipAutop: true });
			if (!parsedBlocks.length) return (0, _wordpress_widgets.addWidgetIdToBlock)((0, _wordpress_blocks.createBlock)("core/paragraph", {}, []), widget.id);
			return (0, _wordpress_widgets.addWidgetIdToBlock)(parsedBlocks[0], widget.id);
		}
		let attributes;
		if (widget._embedded.about[0].is_multi) attributes = {
			idBase: widget.id_base,
			instance: widget.instance
		};
		else attributes = { id: widget.id };
		return (0, _wordpress_widgets.addWidgetIdToBlock)((0, _wordpress_blocks.createBlock)("core/legacy-widget", attributes, []), widget.id);
	}
	/**
	* Converts a block to a widget entity record.
	*
	* @param block         The block.
	* @param relatedWidget A related widget entity record from the API (optional).
	* @return the widget object (converted from block).
	*/
	function transformBlockToWidget(block, relatedWidget = {}) {
		let widget;
		if (block.name === "core/legacy-widget" && (block.attributes.id || block.attributes.instance)) widget = {
			...relatedWidget,
			id: block.attributes.id ?? relatedWidget.id,
			id_base: block.attributes.idBase ?? relatedWidget.id_base,
			instance: block.attributes.instance ?? relatedWidget.instance
		};
		else widget = {
			...relatedWidget,
			id_base: "block",
			instance: { raw: { content: (0, _wordpress_blocks.serialize)(block) } }
		};
		delete widget.rendered;
		delete widget.rendered_form;
		return widget;
	}

// packages/edit-widgets/build-module/store/utils.mjs
/**
	* "Kind" of the navigation post.
	*/
	const KIND = "root";
	/**
	* "post type" of the navigation post.
	*/
	const WIDGET_AREA_ENTITY_TYPE = "sidebar";
	/**
	* "post type" of the widget area post.
	*/
	const POST_TYPE = "postType";
	/**
	* Builds an ID for a new widget area post.
	*
	* @param widgetAreaId Widget area id.
	* @return An ID.
	*/
	const buildWidgetAreaPostId = (widgetAreaId) => `widget-area-${widgetAreaId}`;
	/**
	* Builds an ID for a global widget areas post.
	*
	* @return An ID.
	*/
	const buildWidgetAreasPostId = () => `widget-areas`;
	/**
	* Builds a query to resolve sidebars.
	*
	* @return Query.
	*/
	function buildWidgetAreasQuery() {
		return { per_page: -1 };
	}
	/**
	* Builds a query to resolve widgets.
	*
	* @return Query.
	*/
	function buildWidgetsQuery() {
		return {
			per_page: -1,
			_embed: "about"
		};
	}
	/**
	* Creates a stub post with given id and set of blocks. Used as a governing entity records
	* for all widget areas.
	*
	* @param id     Post ID.
	* @param blocks The list of blocks.
	* @return A stub post object formatted in compliance with the data layer.
	*/
	const createStubPost = (id, blocks) => ({
		id,
		slug: id,
		status: "draft",
		type: "page",
		blocks,
		meta: { widgetAreaId: id }
	});

// packages/edit-widgets/build-module/store/constants.mjs
/**
	* Module Constants
	*/
	const STORE_NAME = "core/edit-widgets";

// packages/edit-widgets/build-module/store/actions.mjs
	var actions_exports = /* @__PURE__ */ __exportAll({
		closeGeneralSidebar: () => closeGeneralSidebar,
		lockWidgetSaving: () => lockWidgetSaving,
		moveBlockToWidgetArea: () => moveBlockToWidgetArea,
		persistStubPost: () => persistStubPost,
		saveEditedWidgetAreas: () => saveEditedWidgetAreas,
		saveWidgetArea: () => saveWidgetArea,
		saveWidgetAreas: () => saveWidgetAreas,
		setIsInserterOpened: () => setIsInserterOpened,
		setIsListViewOpened: () => setIsListViewOpened,
		setIsWidgetAreaOpen: () => setIsWidgetAreaOpen,
		setWidgetAreasOpenState: () => setWidgetAreasOpenState,
		setWidgetIdForClientId: () => setWidgetIdForClientId,
		unlockWidgetSaving: () => unlockWidgetSaving
	}, 1);
	/**
	* Persists a stub post with given ID to core data store. The post is meant to be in-memory only and
	* shouldn't be saved via the API.
	*
	* @param id     Post ID.
	* @param blocks Blocks the post should consist of.
	* @return The post object.
	*/
	const persistStubPost = (id, blocks) => ({ registry }) => {
		const stubPost = createStubPost(id, blocks);
		registry.dispatch(_wordpress_core_data.store).receiveEntityRecords(KIND, POST_TYPE, stubPost, { id: stubPost.id }, false);
		return stubPost;
	};
	/**
	* Converts all the blocks from edited widget areas into widgets,
	* and submits a batch request to save everything at once.
	*
	* Creates a snackbar notice on either success or error.
	*
	* @return An action creator.
	*/
	const saveEditedWidgetAreas = () => async ({ select, dispatch, registry }) => {
		const editedWidgetAreas = select.getEditedWidgetAreas();
		if (!editedWidgetAreas?.length) return;
		try {
			await dispatch.saveWidgetAreas(editedWidgetAreas);
			registry.dispatch(_wordpress_notices.store).createSuccessNotice((0, _wordpress_i18n.__)("Widgets saved."), { type: "snackbar" });
		} catch (e) {
			registry.dispatch(_wordpress_notices.store).createErrorNotice((0, _wordpress_i18n.sprintf)(
				/** translators: %s: The error message. */
				(0, _wordpress_i18n.__)("There was an error. %s"),
				e.message
			), { type: "snackbar" });
		}
	};
	/**
	* Converts all the blocks from specified widget areas into widgets,
	* and submits a batch request to save everything at once.
	*
	* @param widgetAreas Widget areas to save.
	* @return An action creator.
	*/
	const saveWidgetAreas = (widgetAreas) => async ({ dispatch, registry }) => {
		try {
			for (const widgetArea of widgetAreas) await dispatch.saveWidgetArea(widgetArea.id);
		} finally {
			await registry.dispatch(_wordpress_core_data.store).finishResolution("getEntityRecords", [
				KIND,
				WIDGET_AREA_ENTITY_TYPE,
				buildWidgetAreasQuery()
			]);
		}
	};
	/**
	* Converts all the blocks from a widget area specified by ID into widgets,
	* and submits a batch request to save everything at once.
	*
	* @param widgetAreaId ID of the widget area to process.
	* @return An action creator.
	*/
	const saveWidgetArea = (widgetAreaId) => async ({ select, registry }) => {
		const widgets = select.getWidgets();
		const post = registry.select(_wordpress_core_data.store).getEditedEntityRecord(KIND, POST_TYPE, buildWidgetAreaPostId(widgetAreaId));
		const areaWidgets = Object.values(widgets).filter(({ sidebar }) => sidebar === widgetAreaId);
		const usedReferenceWidgets = [];
		const widgetsBlocks = post.blocks.filter((block) => {
			const { id } = block.attributes;
			if (block.name === "core/legacy-widget" && id) {
				if (usedReferenceWidgets.includes(id)) return false;
				usedReferenceWidgets.push(id);
			}
			return true;
		});
		const deletedWidgets = [];
		for (const widget of areaWidgets) if (!select.getWidgetAreaForWidgetId(widget.id)) deletedWidgets.push(widget);
		const batchMeta = [];
		const batchTasks = [];
		const sidebarWidgetsIds = [];
		const claimedWidgetIds = /* @__PURE__ */ new Set();
		for (let i = 0; i < widgetsBlocks.length; i++) {
			const block = widgetsBlocks[i];
			let widgetId = (0, _wordpress_widgets.getWidgetIdFromBlock)(block);
			if (widgetId) {
				if (claimedWidgetIds.has(widgetId) || select.getWidgetAreaForWidgetId(widgetId)?.id !== widgetAreaId) {
					widgetId = void 0;
					delete block.attributes.__internalWidgetId;
				} else claimedWidgetIds.add(widgetId);
			}
			const oldWidget = widgets[widgetId];
			const widget = transformBlockToWidget(block, oldWidget);
			sidebarWidgetsIds.push(widgetId);
			if (oldWidget) {
				registry.dispatch(_wordpress_core_data.store).editEntityRecord("root", "widget", widgetId, {
					...widget,
					sidebar: widgetAreaId
				}, { undoIgnore: true });
				if (!registry.select(_wordpress_core_data.store).hasEditsForEntityRecord("root", "widget", widgetId)) continue;
				batchTasks.push(({ saveEditedEntityRecord }) => saveEditedEntityRecord("root", "widget", widgetId));
			} else batchTasks.push(({ saveEntityRecord }) => saveEntityRecord("root", "widget", {
				...widget,
				sidebar: widgetAreaId
			}));
			batchMeta.push({
				block,
				position: i,
				clientId: block.clientId
			});
		}
		for (const widget of deletedWidgets) batchTasks.push(({ deleteEntityRecord }) => deleteEntityRecord("root", "widget", widget.id, { force: true }));
		const preservedRecords = (await registry.dispatch(_wordpress_core_data.store).__experimentalBatch(batchTasks)).filter((record) => !record.hasOwnProperty("deleted"));
		const failedWidgetNames = [];
		for (let i = 0; i < preservedRecords.length; i++) {
			const widget = preservedRecords[i];
			const { block, position } = batchMeta[i];
			block.attributes.__internalWidgetId = widget.id;
			if (registry.select(_wordpress_core_data.store).getLastEntitySaveError("root", "widget", widget.id)) failedWidgetNames.push(block.attributes?.name || block?.name);
			if (!sidebarWidgetsIds[position]) sidebarWidgetsIds[position] = widget.id;
		}
		if (failedWidgetNames.length) throw new Error((0, _wordpress_i18n.sprintf)(
			/** translators: %s: List of widget names */
			(0, _wordpress_i18n.__)("Could not save the following widgets: %s."),
			failedWidgetNames.join(", ")
		));
		registry.dispatch(_wordpress_core_data.store).editEntityRecord(KIND, WIDGET_AREA_ENTITY_TYPE, widgetAreaId, { widgets: sidebarWidgetsIds }, { undoIgnore: true });
		await registry.dispatch(_wordpress_core_data.store).saveEditedEntityRecord(KIND, WIDGET_AREA_ENTITY_TYPE, widgetAreaId, { throwOnError: true });
		registry.dispatch(_wordpress_core_data.store).receiveEntityRecords(KIND, POST_TYPE, post, void 0);
	};
	/**
	* Sets the clientId stored for a particular widgetId.
	*
	* @param clientId Client id.
	* @param widgetId Widget id.
	*
	* @return Action.
	*/
	function setWidgetIdForClientId(clientId, widgetId) {
		return {
			type: "SET_WIDGET_ID_FOR_CLIENT_ID",
			clientId,
			widgetId
		};
	}
	/**
	* Sets the open state of all the widget areas.
	*
	* @param widgetAreasOpenState The open states of all the widget areas.
	*
	* @return Action.
	*/
	function setWidgetAreasOpenState(widgetAreasOpenState) {
		return {
			type: "SET_WIDGET_AREAS_OPEN_STATE",
			widgetAreasOpenState
		};
	}
	/**
	* Sets the open state of the widget area.
	*
	* @param clientId The clientId of the widget area.
	* @param isOpen   Whether the widget area should be opened.
	*
	* @return Action.
	*/
	function setIsWidgetAreaOpen(clientId, isOpen) {
		return {
			type: "SET_IS_WIDGET_AREA_OPEN",
			clientId,
			isOpen
		};
	}
	/**
	* Returns an action object used to open/close the inserter.
	*
	* @param          value                Whether the inserter should be
	*                                      opened (true) or closed (false).
	*                                      To specify an insertion point,
	*                                      use an object.
	* @param {string} value.rootClientId   The root client ID to insert at.
	* @param {number} value.insertionIndex The index to insert at.
	*
	* @return Action object.
	*/
	function setIsInserterOpened(value) {
		return {
			type: "SET_IS_INSERTER_OPENED",
			value
		};
	}
	/**
	* Returns an action object used to open/close the list view.
	*
	* @param isOpen A boolean representing whether the list view should be opened or closed.
	* @return Action object.
	*/
	function setIsListViewOpened(isOpen) {
		return {
			type: "SET_IS_LIST_VIEW_OPENED",
			isOpen
		};
	}
	/**
	* Returns an action object signalling that the user closed the sidebar.
	*
	* @return Action creator.
	*/
	const closeGeneralSidebar = () => ({ registry }) => {
		registry.dispatch(store$18).disableComplementaryArea(STORE_NAME);
	};
	/**
	* Action that handles moving a block between widget areas
	*
	* @param clientId     The clientId of the block to move.
	* @param widgetAreaId The id of the widget area to move the block to.
	*/
	const moveBlockToWidgetArea = (clientId, widgetAreaId) => async ({ dispatch, select, registry }) => {
		const sourceRootClientId = registry.select(_wordpress_block_editor.store).getBlockRootClientId(clientId);
		const destinationRootClientId = registry.select(_wordpress_block_editor.store).getBlocks().find(({ attributes }) => attributes.id === widgetAreaId).clientId;
		const destinationIndex = registry.select(_wordpress_block_editor.store).getBlockOrder(destinationRootClientId).length;
		if (!select.getIsWidgetAreaOpen(destinationRootClientId)) dispatch.setIsWidgetAreaOpen(destinationRootClientId, true);
		registry.dispatch(_wordpress_block_editor.store).moveBlocksToPosition([clientId], sourceRootClientId, destinationRootClientId, destinationIndex);
	};
	/**
	* Returns an action object used to signal that widget saving is unlocked.
	*
	* @param lockName The lock name.
	*
	* @example
	* ```js
	* import { store as widgetStore } from '@wordpress/edit-widgets';
	* import { useDispatch } from '@wordpress/data';
	*
	* const ExampleComponent = () => {
	* 	const { unlockWidgetSaving } = useDispatch( widgetStore );
	* 	return (
	* 		<Button onClick={ () => unlockWidgetSaving( 'lockName' ) }>
	* 			{ __( 'Unlock Widget Saving' ) }
	* 		</Button>
	* 	);
	* };
	* ```
	*
	* @return Action object
	*/
	function unlockWidgetSaving(lockName) {
		return {
			type: "UNLOCK_WIDGET_SAVING",
			lockName
		};
	}
	/**
	* Returns an action object used to signal that widget saving is locked.
	*
	* @param lockName The lock name.
	*
	* @example
	* ```js
	* import { store as widgetStore } from '@wordpress/edit-widgets';
	* import { useDispatch } from '@wordpress/data';
	*
	* const ExampleComponent = () => {
	* 	const { lockWidgetSaving } = useDispatch( widgetStore );
	* 	return (
	* 		<Button onClick={ () => lockWidgetSaving( 'lockName' ) }>
	* 			{ __( 'Lock Widget Saving' ) }
	* 		</Button>
	* 	);
	* };
	* ```
	*
	* @return Action object
	*/
	function lockWidgetSaving(lockName) {
		return {
			type: "LOCK_WIDGET_SAVING",
			lockName
		};
	}

// packages/edit-widgets/build-module/store/resolvers.mjs
	var resolvers_exports = /* @__PURE__ */ __exportAll({
		getWidgetAreas: () => getWidgetAreas$1,
		getWidgets: () => getWidgets$1
	}, 1);
	/**
	* Creates a "stub" widgets post reflecting all available widget areas. The
	* post is meant as a convenient to only exists in runtime and should never be saved. It
	* enables a convenient way of editing the widgets by using a regular post editor.
	*
	* Fetches all widgets from all widgets aras, converts them into blocks, and hydrates a new post with them.
	*
	* @return An action creator.
	*/
	const getWidgetAreas$1 = () => async ({ dispatch, registry }) => {
		const query = buildWidgetAreasQuery();
		const widgetAreas = await registry.resolveSelect(_wordpress_core_data.store).getEntityRecords(KIND, WIDGET_AREA_ENTITY_TYPE, query);
		const widgetAreaBlocks = [];
		const sortedWidgetAreas = widgetAreas.sort((a, b) => {
			if (a.id === "wp_inactive_widgets") return 1;
			if (b.id === "wp_inactive_widgets") return -1;
			return 0;
		});
		for (const widgetArea of sortedWidgetAreas) {
			widgetAreaBlocks.push((0, _wordpress_blocks.createBlock)("core/widget-area", {
				id: widgetArea.id,
				name: widgetArea.name
			}));
			if (!widgetArea.widgets.length) dispatch(persistStubPost(buildWidgetAreaPostId(widgetArea.id), []));
		}
		const widgetAreasOpenState = {};
		widgetAreaBlocks.forEach((widgetAreaBlock, index) => {
			widgetAreasOpenState[widgetAreaBlock.clientId] = index === 0;
		});
		dispatch(setWidgetAreasOpenState(widgetAreasOpenState));
		dispatch(persistStubPost(buildWidgetAreasPostId(), widgetAreaBlocks));
	};
	/**
	* Fetches all widgets from all widgets ares, and groups them by widget area Id.
	*
	* @return An action creator.
	*/
	const getWidgets$1 = () => async ({ dispatch, registry }) => {
		const query = buildWidgetsQuery();
		const widgets = await registry.resolveSelect(_wordpress_core_data.store).getEntityRecords("root", "widget", query);
		const groupedBySidebar = {};
		for (const widget of widgets) {
			const block = transformWidgetToBlock(widget);
			groupedBySidebar[widget.sidebar] = groupedBySidebar[widget.sidebar] || [];
			groupedBySidebar[widget.sidebar].push(block);
		}
		for (const sidebarId in groupedBySidebar) if (groupedBySidebar.hasOwnProperty(sidebarId)) dispatch(persistStubPost(buildWidgetAreaPostId(sidebarId), groupedBySidebar[sidebarId]));
	};

// packages/edit-widgets/build-module/store/selectors.mjs
	var selectors_exports = /* @__PURE__ */ __exportAll({
		__experimentalGetInsertionPoint: () => __experimentalGetInsertionPoint,
		canInsertBlockInWidgetArea: () => canInsertBlockInWidgetArea,
		getEditedWidgetAreas: () => getEditedWidgetAreas,
		getIsWidgetAreaOpen: () => getIsWidgetAreaOpen,
		getParentWidgetAreaBlock: () => getParentWidgetAreaBlock,
		getReferenceWidgetBlocks: () => getReferenceWidgetBlocks,
		getWidget: () => getWidget,
		getWidgetAreaForWidgetId: () => getWidgetAreaForWidgetId,
		getWidgetAreas: () => getWidgetAreas,
		getWidgets: () => getWidgets,
		isInserterOpened: () => isInserterOpened,
		isListViewOpened: () => isListViewOpened,
		isSavingWidgetAreas: () => isSavingWidgetAreas,
		isWidgetSavingLocked: () => isWidgetSavingLocked
	}, 1);
	const EMPTY_INSERTION_POINT = {
		rootClientId: void 0,
		insertionIndex: void 0
	};
	/**
	* Returns all API widgets.
	*
	* @return {Object[]} API List of widgets.
	*/
	const getWidgets = (0, _wordpress_data.createRegistrySelector)((select) => (0, _wordpress_data.createSelector)(() => {
		return select(_wordpress_core_data.store).getEntityRecords("root", "widget", buildWidgetsQuery())?.reduce((allWidgets, widget) => ({
			...allWidgets,
			[widget.id]: widget
		}), {}) ?? {};
	}, () => [select(_wordpress_core_data.store).getEntityRecords("root", "widget", buildWidgetsQuery())]));
	/**
	* Returns API widget data for a particular widget ID.
	*
	* @param {string} id Widget ID.
	*
	* @return {Object} API widget data for a particular widget ID.
	*/
	const getWidget = (0, _wordpress_data.createRegistrySelector)((select) => (state, id) => {
		return select(STORE_NAME).getWidgets()[id];
	});
	/**
	* Returns all API widget areas.
	*
	* @return {Object[]} API List of widget areas.
	*/
	const getWidgetAreas = (0, _wordpress_data.createRegistrySelector)((select) => () => {
		const query = buildWidgetAreasQuery();
		return select(_wordpress_core_data.store).getEntityRecords(KIND, WIDGET_AREA_ENTITY_TYPE, query);
	});
	/**
	* Returns widgetArea containing a block identify by given widgetId
	*
	* @param {string} widgetId The ID of the widget.
	* @return {Object} Containing widget area.
	*/
	const getWidgetAreaForWidgetId = (0, _wordpress_data.createRegistrySelector)((select) => (state, widgetId) => {
		return select(STORE_NAME).getWidgetAreas().find((widgetArea) => {
			return select(_wordpress_core_data.store).getEditedEntityRecord(KIND, POST_TYPE, buildWidgetAreaPostId(widgetArea.id)).blocks.map((block) => (0, _wordpress_widgets.getWidgetIdFromBlock)(block)).includes(widgetId);
		});
	});
	/**
	* Given a child client id, returns the parent widget area block.
	*
	* @param {string} clientId The client id of a block in a widget area.
	*
	* @return {Block | null} The widget area block.
	*/
	const getParentWidgetAreaBlock = (0, _wordpress_data.createRegistrySelector)((select) => (state, clientId) => {
		const { getBlock, getBlockName, getBlockParents } = select(_wordpress_block_editor.store);
		return getBlock(getBlockParents(clientId).find((parentClientId) => getBlockName(parentClientId) === "core/widget-area"));
	});
	/**
	* Returns all edited widget area entity records.
	*
	* @return {Object[]} List of edited widget area entity records.
	*/
	const getEditedWidgetAreas = (0, _wordpress_data.createRegistrySelector)((select) => (state, ids) => {
		let widgetAreas = select(STORE_NAME).getWidgetAreas();
		if (!widgetAreas) return [];
		if (ids) widgetAreas = widgetAreas.filter(({ id }) => ids.includes(id));
		return widgetAreas.filter(({ id }) => select(_wordpress_core_data.store).hasEditsForEntityRecord(KIND, POST_TYPE, buildWidgetAreaPostId(id))).map(({ id }) => select(_wordpress_core_data.store).getEditedEntityRecord(KIND, WIDGET_AREA_ENTITY_TYPE, id));
	});
	/**
	* Returns all blocks representing reference widgets.
	*
	* @param {string} referenceWidgetName Optional. If given, only reference widgets with this name will be returned.
	* @return {Array}  List of all blocks representing reference widgets
	*/
	const getReferenceWidgetBlocks = (0, _wordpress_data.createRegistrySelector)((select) => (state, referenceWidgetName = null) => {
		const results = [];
		const widgetAreas = select(STORE_NAME).getWidgetAreas();
		for (const _widgetArea of widgetAreas) {
			const post = select(_wordpress_core_data.store).getEditedEntityRecord(KIND, POST_TYPE, buildWidgetAreaPostId(_widgetArea.id));
			for (const block of post.blocks) if (block.name === "core/legacy-widget" && (!referenceWidgetName || block.attributes?.referenceWidgetName === referenceWidgetName)) results.push(block);
		}
		return results;
	});
	/**
	* Returns true if any widget area is currently being saved.
	*
	* @return {boolean} True if any widget area is currently being saved. False otherwise.
	*/
	const isSavingWidgetAreas = (0, _wordpress_data.createRegistrySelector)((select) => () => {
		const widgetAreasIds = select(STORE_NAME).getWidgetAreas()?.map(({ id }) => id);
		if (!widgetAreasIds) return false;
		for (const id of widgetAreasIds) if (select(_wordpress_core_data.store).isSavingEntityRecord("root", "sidebar", id)) return true;
		const widgetIds = [...Object.keys(select(STORE_NAME).getWidgets()), void 0];
		for (const id of widgetIds) if (select(_wordpress_core_data.store).isSavingEntityRecord("root", "widget", id)) return true;
		return false;
	});
	/**
	* Gets whether the widget area is opened.
	*
	* @param state    The open state of the widget areas.
	* @param clientId The clientId of the widget area.
	*
	* @return True if the widget area is open.
	*/
	const getIsWidgetAreaOpen = (state, clientId) => {
		const { widgetAreasOpenState } = state;
		return !!widgetAreasOpenState[clientId];
	};
	/**
	* Returns true if the inserter is opened.
	*
	* @param state Global application state.
	*
	* @return Whether the inserter is opened.
	*/
	function isInserterOpened(state) {
		return !!state.blockInserterPanel;
	}
	/**
	* Get the insertion point for the inserter.
	*
	* @param state Global application state.
	*
	* @return The root client ID and index to insert at.
	*/
	function __experimentalGetInsertionPoint(state) {
		if (typeof state.blockInserterPanel === "boolean") return EMPTY_INSERTION_POINT;
		return state.blockInserterPanel;
	}
	/**
	* Returns true if a block can be inserted into a widget area.
	*
	* @param state     The open state of the widget areas.
	* @param blockName The name of the block being inserted.
	*
	* @return True if the block can be inserted in a widget area.
	*/
	const canInsertBlockInWidgetArea = (0, _wordpress_data.createRegistrySelector)((select) => (state, blockName) => {
		const [firstWidgetArea] = select(_wordpress_block_editor.store).getBlocks();
		if (!firstWidgetArea) return false;
		return select(_wordpress_block_editor.store).canInsertBlockType(blockName, firstWidgetArea.clientId);
	});
	/**
	* Returns true if the list view is opened.
	*
	* @param state Global application state.
	*
	* @return Whether the list view is opened.
	*/
	function isListViewOpened(state) {
		return state.listViewPanel;
	}
	/**
	* Returns whether widget saving is locked.
	*
	* @param state Global application state.
	*
	* @example
	* ```jsx
	* import { __ } from '@wordpress/i18n';
	* import { store as widgetStore } from '@wordpress/edit-widgets';
	* import { useSelect } from '@wordpress/data';
	*
	* const ExampleComponent = () => {
	* 	const isSavingLocked = useSelect(
	* 		( select ) => select( widgetStore ).isWidgetSavingLocked(),
	* 		[]
	* 	);
	*
	* 	return isSavingLocked ? (
	* 		<p>{ __( 'Widget saving is locked' ) }</p>
	* 	) : (
	* 		<p>{ __( 'Widget saving is not locked' ) }</p>
	* 	);
	* };
	* ```
	*
	* @return Is locked.
	*/
	function isWidgetSavingLocked(state) {
		return Object.keys(state.widgetSavingLock).length > 0;
	}

// packages/edit-widgets/build-module/store/private-selectors.mjs
	var private_selectors_exports = /* @__PURE__ */ __exportAll({
		getInserterSidebarToggleRef: () => getInserterSidebarToggleRef,
		getListViewToggleRef: () => getListViewToggleRef
	}, 1);
	function getListViewToggleRef(state) {
		return state.listViewToggleRef;
	}
	function getInserterSidebarToggleRef(state) {
		return state.inserterSidebarToggleRef;
	}

// packages/edit-widgets/build-module/lock-unlock.mjs
	const { lock, unlock } = (0, _wordpress_private_apis.__dangerousOptInToUnstableAPIsOnlyForCoreModules)("I acknowledge private features are not for use in themes or plugins and doing so will break in the next version of WordPress.", "@wordpress/edit-widgets");

// packages/edit-widgets/build-module/store/index.mjs
/**
	* Store definition for the edit widgets namespace.
	*
	* @see https://github.com/WordPress/gutenberg/blob/HEAD/packages/data/README.md#createReduxStore
	*/
	const store = (0, _wordpress_data.createReduxStore)(STORE_NAME, {
		reducer: reducer_default$1,
		selectors: selectors_exports,
		resolvers: resolvers_exports,
		actions: actions_exports
	});
	(0, _wordpress_data.register)(store);
	_wordpress_api_fetch.default.use(function(options, next) {
		if (options.path?.indexOf("/wp/v2/types/widget-area") === 0) return Promise.resolve({});
		return next(options);
	});
	unlock(store).registerPrivateSelectors(private_selectors_exports);

// packages/edit-widgets/build-module/filters/move-to-widget-area.mjs
	const withMoveToWidgetAreaToolbarItem = (0, _wordpress_compose.createHigherOrderComponent)((BlockEdit) => (props) => {
		const { clientId, name: blockName } = props;
		const { widgetAreas, currentWidgetAreaId, canInsertBlockInWidgetArea } = (0, _wordpress_data.useSelect)((select) => {
			if (blockName === "core/widget-area") return {};
			const selectors = select(store);
			const widgetAreaBlock = selectors.getParentWidgetAreaBlock(clientId);
			return {
				widgetAreas: selectors.getWidgetAreas(),
				currentWidgetAreaId: widgetAreaBlock?.attributes?.id,
				canInsertBlockInWidgetArea: selectors.canInsertBlockInWidgetArea(blockName)
			};
		}, [clientId, blockName]);
		const { moveBlockToWidgetArea } = (0, _wordpress_data.useDispatch)(store);
		const hasMultipleWidgetAreas = widgetAreas?.length > 1;
		const isMoveToWidgetAreaVisible = blockName !== "core/widget-area" && hasMultipleWidgetAreas && canInsertBlockInWidgetArea;
		return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(BlockEdit, { ...props }, "edit"), isMoveToWidgetAreaVisible && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_block_editor.BlockControls, { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_widgets.MoveToWidgetArea, {
			widgetAreas,
			currentWidgetAreaId,
			onSelect: (widgetAreaId) => {
				moveBlockToWidgetArea(props.clientId, widgetAreaId);
			}
		}) })] });
	}, "withMoveToWidgetAreaToolbarItem");
	(0, _wordpress_hooks.addFilter)("editor.BlockEdit", "core/edit-widgets/block-edit", withMoveToWidgetAreaToolbarItem);

// packages/edit-widgets/build-module/filters/replace-media-upload.mjs
	const replaceMediaUpload = () => _wordpress_media_utils.MediaUpload;
	(0, _wordpress_hooks.addFilter)("editor.MediaUpload", "core/edit-widgets/replace-media-upload", replaceMediaUpload);

// packages/edit-widgets/build-module/blocks/widget-area/block.json
	var block_default = {
		$schema: "https://schemas.wp.org/trunk/block.json",
		apiVersion: 3,
		name: "core/widget-area",
		title: "Widget Area",
		category: "widgets",
		attributes: {
			"id": { "type": "string" },
			"name": { "type": "string" }
		},
		supports: {
			"html": false,
			"inserter": false,
			"customClassName": false,
			"reusable": false,
			"renaming": false,
			"visibility": false,
			"__experimentalToolbar": false,
			"__experimentalParentSelector": false,
			"__experimentalDisableBlockOverlay": true
		},
		editorStyle: "wp-block-widget-area-editor",
		style: "wp-block-widget-area"
	};

// packages/edit-widgets/build-module/blocks/widget-area/edit/use-is-dragging-within.mjs
/**
	* A React hook to determine if it's dragging within the target element.
	*
	* @param elementRef The target elementRef object.
	*
	* @return Is dragging within the target element.
	*/
	const useIsDraggingWithin = (elementRef) => {
		const [isDraggingWithin, setIsDraggingWithin] = (0, _wordpress_element.useState)(false);
		(0, _wordpress_element.useEffect)(() => {
			const { ownerDocument } = elementRef.current;
			function handleDragStart(event) {
				handleDragEnter(event);
			}
			function handleDragEnd() {
				setIsDraggingWithin(false);
			}
			function handleDragEnter(event) {
				if (elementRef.current.contains(event.target)) setIsDraggingWithin(true);
				else setIsDraggingWithin(false);
			}
			ownerDocument.addEventListener("dragstart", handleDragStart);
			ownerDocument.addEventListener("dragend", handleDragEnd);
			ownerDocument.addEventListener("dragenter", handleDragEnter);
			return () => {
				ownerDocument.removeEventListener("dragstart", handleDragStart);
				ownerDocument.removeEventListener("dragend", handleDragEnd);
				ownerDocument.removeEventListener("dragenter", handleDragEnter);
			};
		}, []);
		return isDraggingWithin;
	};

// packages/edit-widgets/build-module/blocks/widget-area/edit/inner-blocks.mjs
	function WidgetAreaInnerBlocks({ id }) {
		const [blocks, onInput, onChange] = (0, _wordpress_core_data.useEntityBlockEditor)("root", "postType");
		const innerBlocksRef = (0, _wordpress_element.useRef)(void 0);
		const shouldHighlightDropZone = useIsDraggingWithin(innerBlocksRef);
		const innerBlocksProps = (0, _wordpress_block_editor.useInnerBlocksProps)({ ref: innerBlocksRef }, {
			value: blocks,
			onInput,
			onChange,
			templateLock: false,
			renderAppender: _wordpress_block_editor.InnerBlocks.ButtonBlockAppender
		});
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
			"data-widget-area-id": id,
			className: clsx("wp-block-widget-area__inner-blocks block-editor-inner-blocks editor-styles-wrapper", { "wp-block-widget-area__highlight-drop-zone": shouldHighlightDropZone }),
			children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { ...innerBlocksProps })
		});
	}

// packages/edit-widgets/build-module/blocks/widget-area/edit/index.mjs
	function WidgetAreaEdit({ clientId, attributes: { id, name } }) {
		const isOpen = (0, _wordpress_data.useSelect)((select) => select(store).getIsWidgetAreaOpen(clientId), [clientId]);
		const { setIsWidgetAreaOpen } = (0, _wordpress_data.useDispatch)(store);
		const wrapper = (0, _wordpress_element.useRef)(void 0);
		const setOpen = (0, _wordpress_element.useCallback)((openState) => setIsWidgetAreaOpen(clientId, openState), [clientId]);
		const isDragging = useIsDragging(wrapper);
		const isDraggingWithin = useIsDraggingWithin(wrapper);
		const [openedWhileDragging, setOpenedWhileDragging] = (0, _wordpress_element.useState)(false);
		(0, _wordpress_element.useEffect)(() => {
			if (!isDragging) {
				setOpenedWhileDragging(false);
				return;
			}
			if (isDraggingWithin && !isOpen) {
				setOpen(true);
				setOpenedWhileDragging(true);
			} else if (!isDraggingWithin && isOpen && openedWhileDragging) setOpen(false);
		}, [
			isOpen,
			isDragging,
			isDraggingWithin,
			openedWhileDragging
		]);
		const blockProps = (0, _wordpress_block_editor.useBlockProps)();
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
			...blockProps,
			children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_components.Panel, {
				ref: wrapper,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_components.PanelBody, {
					title: name,
					opened: isOpen,
					onToggle: () => {
						setIsWidgetAreaOpen(clientId, !isOpen);
					},
					scrollAfterOpen: !isDragging,
					children: ({ opened }) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_components.__unstableDisclosureContent, {
						className: "wp-block-widget-area__panel-body-content",
						visible: opened,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_core_data.EntityProvider, {
							kind: "root",
							type: "postType",
							id: `widget-area-${id}`,
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(WidgetAreaInnerBlocks, { id })
						})
					})
				})
			})
		});
	}
	/**
	* A React hook to determine if dragging is active.
	*
	* @param elementRef The target elementRef object.
	*
	* @return Is dragging within the entire document.
	*/
	const useIsDragging = (elementRef) => {
		const [isDragging, setIsDragging] = (0, _wordpress_element.useState)(false);
		(0, _wordpress_element.useEffect)(() => {
			const { ownerDocument } = elementRef.current;
			function handleDragStart() {
				setIsDragging(true);
			}
			function handleDragEnd() {
				setIsDragging(false);
			}
			ownerDocument.addEventListener("dragstart", handleDragStart);
			ownerDocument.addEventListener("dragend", handleDragEnd);
			return () => {
				ownerDocument.removeEventListener("dragstart", handleDragStart);
				ownerDocument.removeEventListener("dragend", handleDragEnd);
			};
		}, []);
		return isDragging;
	};

// packages/edit-widgets/build-module/blocks/widget-area/index.mjs
	var widget_area_exports = /* @__PURE__ */ __exportAll({
		metadata: () => block_default,
		name: () => name,
		settings: () => settings
	}, 1);
	const { name } = block_default;
	const settings = {
		title: (0, _wordpress_i18n.__)("Widget Area"),
		description: (0, _wordpress_i18n.__)("A widget area container."),
		__experimentalLabel: ({ name: label }) => label,
		icon: layout_default,
		edit: WidgetAreaEdit
	};

// packages/edit-widgets/build-module/components/error-boundary/index.mjs
	function getErrorNotice() {
		return {
			title: (0, _wordpress_i18n.__)("The editor has crashed"),
			description: (0, _wordpress_i18n.__)("An unknown error occurred. Reload your browser to try again, or copy the error to report the problem or search.")
		};
	}
	function getErrorName(error) {
		return error instanceof Error && error.name || "Error";
	}
	function getErrorMessage(error) {
		if (typeof error === "string" && error) return error;
		if (typeof error?.message === "string" && error.message) return error.message;
		return "An unknown error occurred.";
	}
	function getErrorSections(error, componentStack) {
		const sections = [{
			label: getErrorName(error),
			content: getErrorMessage(error)
		}];
		if (error?.stack) sections.push({
			label: "Stack",
			content: error.stack.trim(),
			preformatted: true
		});
		if (componentStack) sections.push({
			label: "Component stack",
			content: componentStack.trim(),
			preformatted: true
		});
		sections.push({
			label: "Environment",
			content: `User agent: ${window.navigator.userAgent}`,
			preformatted: true
		});
		return sections;
	}
	function getErrorReport(error, componentStack) {
		return ["### Error report", ...getErrorSections(error, componentStack).map(({ label, content, preformatted }) => `**${label}**\n\n${preformatted ? `\`\`\`\n${content}\n\`\`\`` : content}`)].join("\n\n");
	}
	function CopyButton({ text, children, variant = "outline" }) {
		const ref = (0, _wordpress_compose.useCopyToClipboard)(text);
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ActionButton, {
			variant,
			ref,
			children
		});
	}
	function ErrorReport({ error, componentStack }) {
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Stack, {
			className: "edit-widgets-error-boundary__report",
			direction: "column",
			gap: "md",
			children: getErrorSections(error, componentStack).map(({ label, content }) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Stack, {
				direction: "column",
				gap: "xs",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Text, {
					variant: "heading-md",
					children: label
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("pre", {
					className: "edit-widgets-error-boundary__report-section",
					children: content
				})]
			}, label))
		});
	}
	function ErrorDetails({ error, componentStack }) {
		return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Root$1, {
			className: "edit-widgets-error-boundary__details",
			children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header$1, { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Title$1, { children: (0, _wordpress_i18n.__)("Error details") }) }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Content, { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ErrorReport, {
				error,
				componentStack
			}) })]
		});
	}
	var ErrorBoundary = class extends _wordpress_element.Component {
		constructor(...args) {
			super(...args);
			this.state = {
				error: null,
				componentStack: null
			};
		}
		componentDidCatch(error, errorInfo) {
			const { title, description } = getErrorNotice();
			(0, _wordpress_a11y.speak)(`${title}. ${description}`, "assertive");
			this.setState({ componentStack: errorInfo?.componentStack });
			(0, _wordpress_hooks.doAction)("editor.ErrorBoundary.errorLogged", error, errorInfo);
		}
		static getDerivedStateFromError(error) {
			return { error };
		}
		render() {
			const { error, componentStack } = this.state;
			if (!error) return this.props.children;
			const { title, description } = getErrorNotice();
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Stack, {
				className: "edit-widgets-error-boundary",
				direction: "column",
				gap: "lg",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Root, {
					intent: "error",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Title, { children: title }),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Description, { children: description }),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Actions, { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CopyButton, {
							variant: "solid",
							text: () => getErrorReport(error, componentStack),
							children: (0, _wordpress_i18n._x)("Copy error", "button label")
						}) })
					]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ErrorDetails, {
					error,
					componentStack
				})]
			});
		}
	};

// packages/edit-widgets/build-module/components/keyboard-shortcuts/index.mjs
	const { usesNativeUndo } = unlock(_wordpress_block_editor.privateApis);
	function KeyboardShortcuts() {
		const { redo, undo } = (0, _wordpress_data.useDispatch)(_wordpress_core_data.store);
		const { saveEditedWidgetAreas } = (0, _wordpress_data.useDispatch)(store);
		(0, _wordpress_keyboard_shortcuts.useShortcut)("core/edit-widgets/undo", (event) => {
			if (usesNativeUndo(event)) return;
			undo();
			event.preventDefault();
		});
		(0, _wordpress_keyboard_shortcuts.useShortcut)("core/edit-widgets/redo", (event) => {
			if (usesNativeUndo(event)) return;
			redo();
			event.preventDefault();
		});
		(0, _wordpress_keyboard_shortcuts.useShortcut)("core/edit-widgets/save", (event) => {
			event.preventDefault();
			saveEditedWidgetAreas();
		});
		return null;
	}
	function KeyboardShortcutsRegister() {
		const { registerShortcut } = (0, _wordpress_data.useDispatch)(_wordpress_keyboard_shortcuts.store);
		(0, _wordpress_element.useEffect)(() => {
			registerShortcut({
				name: "core/edit-widgets/undo",
				category: "global",
				description: (0, _wordpress_i18n.__)("Undo your last changes."),
				keyCombination: {
					modifier: "primary",
					character: "z"
				}
			});
			registerShortcut({
				name: "core/edit-widgets/redo",
				category: "global",
				description: (0, _wordpress_i18n.__)("Redo your last undo."),
				keyCombination: {
					modifier: "primaryShift",
					character: "z"
				},
				aliases: (0, _wordpress_keycodes.isAppleOS)() ? [] : [{
					modifier: "primary",
					character: "y"
				}]
			});
			registerShortcut({
				name: "core/edit-widgets/save",
				category: "global",
				description: (0, _wordpress_i18n.__)("Save your changes."),
				keyCombination: {
					modifier: "primary",
					character: "s"
				}
			});
			registerShortcut({
				name: "core/edit-widgets/keyboard-shortcuts",
				category: "main",
				description: (0, _wordpress_i18n.__)("Display these keyboard shortcuts."),
				keyCombination: {
					modifier: "access",
					character: "h"
				}
			});
			registerShortcut({
				name: "core/edit-widgets/next-region",
				category: "global",
				description: (0, _wordpress_i18n.__)("Navigate to the next part of the editor."),
				keyCombination: {
					modifier: "ctrl",
					character: "`"
				},
				aliases: [{
					modifier: "access",
					character: "n"
				}]
			});
			registerShortcut({
				name: "core/edit-widgets/previous-region",
				category: "global",
				description: (0, _wordpress_i18n.__)("Navigate to the previous part of the editor."),
				keyCombination: {
					modifier: "ctrlShift",
					character: "`"
				},
				aliases: [{
					modifier: "access",
					character: "p"
				}, {
					modifier: "ctrlShift",
					character: "~"
				}]
			});
		}, [registerShortcut]);
		return null;
	}
	KeyboardShortcuts.Register = KeyboardShortcutsRegister;

// packages/edit-widgets/build-module/hooks/use-last-selected-widget-area.mjs
/**
	* A react hook that returns the client id of the last widget area to have
	* been selected, or to have a selected block within it.
	*
	* @return clientId of the widget area last selected.
	*/
	const useLastSelectedWidgetArea = () => (0, _wordpress_data.useSelect)((select) => {
		const { getBlockSelectionEnd, getBlockName } = select(_wordpress_block_editor.store);
		const selectionEndClientId = getBlockSelectionEnd();
		if (getBlockName(selectionEndClientId) === "core/widget-area") return selectionEndClientId;
		const { getParentWidgetAreaBlock } = select(store);
		const widgetAreaBlockClientId = getParentWidgetAreaBlock(selectionEndClientId)?.clientId;
		if (widgetAreaBlockClientId) return widgetAreaBlockClientId;
		const { getEntityRecord } = select(_wordpress_core_data.store);
		return getEntityRecord(KIND, POST_TYPE, buildWidgetAreasPostId())?.blocks[0]?.clientId;
	}, []);

// packages/edit-widgets/build-module/components/widget-areas-block-editor-provider/index.mjs
	const { ExperimentalBlockEditorProvider } = unlock(_wordpress_block_editor.privateApis);
	const { PatternsMenuItems } = unlock(_wordpress_patterns.privateApis);
	const EMPTY_ARRAY = [];
	function WidgetAreasBlockEditorProvider({ blockEditorSettings, children, ...props }) {
		const isLargeViewport = (0, _wordpress_compose.useViewportMatch)("medium");
		const { hasUploadPermissions, reusableBlocks, isFixedToolbarActive, keepCaretInsideBlock, pageOnFront, pageForPosts } = (0, _wordpress_data.useSelect)((select) => {
			const { canUser, getEntityRecord, getEntityRecords } = select(_wordpress_core_data.store);
			const siteSettings = canUser("read", {
				kind: "root",
				name: "site"
			}) ? getEntityRecord("root", "site") : void 0;
			return {
				hasUploadPermissions: canUser("create", {
					kind: "postType",
					name: "attachment"
				}) ?? true,
				reusableBlocks: (false, EMPTY_ARRAY),
				isFixedToolbarActive: !!select(_wordpress_preferences.store).get("core/edit-widgets", "fixedToolbar"),
				keepCaretInsideBlock: !!select(_wordpress_preferences.store).get("core/edit-widgets", "keepCaretInsideBlock"),
				pageOnFront: siteSettings?.page_on_front,
				pageForPosts: siteSettings?.page_for_posts
			};
		}, []);
		const { setIsInserterOpened } = (0, _wordpress_data.useDispatch)(store);
		const settings = (0, _wordpress_element.useMemo)(() => {
			let mediaUploadBlockEditor;
			if (hasUploadPermissions) mediaUploadBlockEditor = ({ onError, ...argumentsObject }) => {
				(0, _wordpress_media_utils.uploadMedia)({
					wpAllowedMimeTypes: blockEditorSettings.allowedMimeTypes,
					onError: ({ message }) => onError(message),
					...argumentsObject
				});
			};
			return {
				...blockEditorSettings,
				__experimentalReusableBlocks: reusableBlocks,
				hasFixedToolbar: isFixedToolbarActive || !isLargeViewport,
				keepCaretInsideBlock,
				mediaUpload: mediaUploadBlockEditor,
				templateLock: "all",
				__experimentalSetIsInserterOpened: setIsInserterOpened,
				pageOnFront,
				pageForPosts
			};
		}, [
			hasUploadPermissions,
			blockEditorSettings,
			isFixedToolbarActive,
			isLargeViewport,
			keepCaretInsideBlock,
			reusableBlocks,
			setIsInserterOpened,
			pageOnFront,
			pageForPosts
		]);
		const widgetAreaId = useLastSelectedWidgetArea();
		const [blocks, onInput, onChange] = (0, _wordpress_core_data.useEntityBlockEditor)(KIND, POST_TYPE, { id: buildWidgetAreasPostId() });
		return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_wordpress_components.SlotFillProvider, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(KeyboardShortcuts.Register, {}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(ExperimentalBlockEditorProvider, {
			value: blocks,
			onInput,
			onChange,
			settings,
			useSubRegistry: false,
			...props,
			children: [children, /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PatternsMenuItems, { rootClientId: widgetAreaId })]
		})] });
	}

// packages/edit-widgets/build-module/components/sidebar/widget-areas.mjs
	function WidgetAreas({ selectedWidgetAreaId }) {
		const widgetAreas = (0, _wordpress_data.useSelect)((select) => select(store).getWidgetAreas(), []);
		const selectedWidgetArea = (0, _wordpress_element.useMemo)(() => selectedWidgetAreaId && widgetAreas?.find((widgetArea) => widgetArea.id === selectedWidgetAreaId), [selectedWidgetAreaId, widgetAreas]);
		let description;
		if (!selectedWidgetArea) description = (0, _wordpress_i18n.__)("Widget Areas are global parts in your site’s layout that can accept blocks. These vary by theme, but are typically parts like your Sidebar or Footer.");
		else if (selectedWidgetAreaId === "wp_inactive_widgets") description = (0, _wordpress_i18n.__)("Blocks in this Widget Area will not be displayed in your site.");
		else description = selectedWidgetArea.description;
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
			className: "edit-widgets-widget-areas",
			children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "edit-widgets-widget-areas__top-container",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_block_editor.BlockIcon, { icon: layout_default }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { dangerouslySetInnerHTML: { __html: (0, _wordpress_dom.safeHTML)(description) } }),
					widgetAreas?.length === 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: (0, _wordpress_i18n.__)("Your theme does not contain any Widget Areas.") }),
					!selectedWidgetArea && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_components.Button, {
						__next40pxDefaultSize: true,
						href: (0, _wordpress_url.addQueryArgs)("customize.php", {
							"autofocus[panel]": "widgets",
							return: window.location.pathname
						}),
						variant: "tertiary",
						children: (0, _wordpress_i18n.__)("Manage with live preview")
					})
				] })]
			})
		});
	}

// packages/edit-widgets/build-module/components/sidebar/index.mjs
	const SIDEBAR_ACTIVE_BY_DEFAULT = true;
	const BLOCK_INSPECTOR_IDENTIFIER = "edit-widgets/block-inspector";
	const WIDGET_AREAS_IDENTIFIER = "edit-widgets/block-areas";
	const { Tabs: WCTabs } = unlock(_wordpress_components.privateApis);
	function SidebarHeader({ selectedWidgetAreaBlock }) {
		return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(WCTabs.TabList, {
			className: "edit-widgets-sidebar__panel-tablist",
			children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(WCTabs.Tab, {
				tabId: WIDGET_AREAS_IDENTIFIER,
				children: selectedWidgetAreaBlock ? selectedWidgetAreaBlock.attributes.name : (0, _wordpress_i18n.__)("Widget Areas")
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(WCTabs.Tab, {
				tabId: BLOCK_INSPECTOR_IDENTIFIER,
				children: (0, _wordpress_i18n.__)("Block")
			})]
		});
	}
	function SidebarContent({ hasSelectedNonAreaBlock, currentArea, isGeneralSidebarOpen, selectedWidgetAreaBlock }) {
		const { enableComplementaryArea } = (0, _wordpress_data.useDispatch)(store$18);
		(0, _wordpress_element.useEffect)(() => {
			if (hasSelectedNonAreaBlock && currentArea === WIDGET_AREAS_IDENTIFIER && isGeneralSidebarOpen) enableComplementaryArea("core/edit-widgets", BLOCK_INSPECTOR_IDENTIFIER);
			if (!hasSelectedNonAreaBlock && currentArea === BLOCK_INSPECTOR_IDENTIFIER && isGeneralSidebarOpen) enableComplementaryArea("core/edit-widgets", WIDGET_AREAS_IDENTIFIER);
		}, [hasSelectedNonAreaBlock, enableComplementaryArea]);
		const tabsContextValue = (0, _wordpress_element.useContext)(WCTabs.Context);
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ComplementaryArea, {
			className: "edit-widgets-sidebar",
			header: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(WCTabs.Context.Provider, {
				value: tabsContextValue,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SidebarHeader, { selectedWidgetAreaBlock })
			}),
			headerClassName: "edit-widgets-sidebar__panel-tabs",
			title: (0, _wordpress_i18n.__)(
				/** translators: button label text should, if possible, be under 16 characters. */
				"Settings"
			),
			closeLabel: (0, _wordpress_i18n.__)("Close Settings"),
			scope: "core/edit-widgets",
			identifier: currentArea,
			icon: (0, _wordpress_i18n.isRTL)() ? drawer_left_default : drawer_right_default,
			isActiveByDefault: SIDEBAR_ACTIVE_BY_DEFAULT,
			children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(WCTabs.Context.Provider, {
				value: tabsContextValue,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(WCTabs.TabPanel, {
					tabId: WIDGET_AREAS_IDENTIFIER,
					focusable: false,
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(WidgetAreas, { selectedWidgetAreaId: selectedWidgetAreaBlock?.attributes.id })
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(WCTabs.TabPanel, {
					tabId: BLOCK_INSPECTOR_IDENTIFIER,
					focusable: false,
					children: hasSelectedNonAreaBlock ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_block_editor.BlockInspector, {}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "block-editor-block-inspector__no-blocks",
						children: (0, _wordpress_i18n.__)("No block selected.")
					})
				})]
			})
		});
	}
	function Sidebar() {
		const { currentArea, hasSelectedNonAreaBlock, isGeneralSidebarOpen, selectedWidgetAreaBlock } = (0, _wordpress_data.useSelect)((select) => {
			const { getSelectedBlock, getBlock, getBlockParentsByBlockName } = select(_wordpress_block_editor.store);
			const { getActiveComplementaryArea } = select(store$18);
			const selectedBlock = getSelectedBlock();
			const activeArea = getActiveComplementaryArea(store.name);
			let currentSelection = activeArea;
			if (!currentSelection) {
				if (selectedBlock) currentSelection = BLOCK_INSPECTOR_IDENTIFIER;
				else currentSelection = WIDGET_AREAS_IDENTIFIER;
			}
			let widgetAreaBlock;
			if (selectedBlock) {
				if (selectedBlock.name === "core/widget-area") widgetAreaBlock = selectedBlock;
				else widgetAreaBlock = getBlock(getBlockParentsByBlockName(selectedBlock.clientId, "core/widget-area")[0]);
			}
			return {
				currentArea: currentSelection,
				hasSelectedNonAreaBlock: !!(selectedBlock && selectedBlock.name !== "core/widget-area"),
				isGeneralSidebarOpen: !!activeArea,
				selectedWidgetAreaBlock: widgetAreaBlock
			};
		}, []);
		const { enableComplementaryArea } = (0, _wordpress_data.useDispatch)(store$18);
		const onTabSelect = (0, _wordpress_element.useCallback)((newSelectedTabId) => {
			if (!!newSelectedTabId) enableComplementaryArea(store.name, newSelectedTabId);
		}, [enableComplementaryArea]);
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(WCTabs, {
			selectedTabId: isGeneralSidebarOpen ? currentArea : null,
			onSelect: onTabSelect,
			selectOnMove: false,
			children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SidebarContent, {
				hasSelectedNonAreaBlock,
				currentArea,
				isGeneralSidebarOpen,
				selectedWidgetAreaBlock
			})
		});
	}

// packages/edit-widgets/build-module/components/header/undo-redo/undo.mjs
	function UndoButton(props, ref) {
		const hasUndo = (0, _wordpress_data.useSelect)((select) => select(_wordpress_core_data.store).hasUndo(), []);
		const { undo: undo$1 } = (0, _wordpress_data.useDispatch)(_wordpress_core_data.store);
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_components.Button, {
			...props,
			ref,
			icon: !(0, _wordpress_i18n.isRTL)() ? undo_default$1 : redo_default$1,
			label: (0, _wordpress_i18n.__)("Undo"),
			shortcut: _wordpress_keycodes.displayShortcut.primary("z"),
			"aria-disabled": !hasUndo,
			onClick: hasUndo ? undo$1 : void 0,
			size: "compact"
		});
	}
	var undo_default = (0, _wordpress_element.forwardRef)(UndoButton);

// packages/edit-widgets/build-module/components/header/undo-redo/redo.mjs
	function RedoButton(props, ref) {
		const shortcut = (0, _wordpress_keycodes.isAppleOS)() ? _wordpress_keycodes.displayShortcut.primaryShift("z") : _wordpress_keycodes.displayShortcut.primary("y");
		const hasRedo = (0, _wordpress_data.useSelect)((select) => select(_wordpress_core_data.store).hasRedo(), []);
		const { redo: redo$1 } = (0, _wordpress_data.useDispatch)(_wordpress_core_data.store);
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_components.Button, {
			...props,
			ref,
			icon: !(0, _wordpress_i18n.isRTL)() ? redo_default$1 : undo_default$1,
			label: (0, _wordpress_i18n.__)("Redo"),
			shortcut,
			"aria-disabled": !hasRedo,
			onClick: hasRedo ? redo$1 : void 0,
			size: "compact"
		});
	}
	var redo_default = (0, _wordpress_element.forwardRef)(RedoButton);

// packages/edit-widgets/build-module/components/header/document-tools/index.mjs
	function DocumentTools() {
		const isMediumViewport = (0, _wordpress_compose.useViewportMatch)("medium");
		const { isInserterOpen, isListViewOpen, inserterSidebarToggleRef, listViewToggleRef } = (0, _wordpress_data.useSelect)((select) => {
			const { isInserterOpened, getInserterSidebarToggleRef, isListViewOpened, getListViewToggleRef } = unlock(select(store));
			return {
				isInserterOpen: isInserterOpened(),
				isListViewOpen: isListViewOpened(),
				inserterSidebarToggleRef: getInserterSidebarToggleRef(),
				listViewToggleRef: getListViewToggleRef()
			};
		}, []);
		const { setIsInserterOpened, setIsListViewOpened } = (0, _wordpress_data.useDispatch)(store);
		const toggleListView = (0, _wordpress_element.useCallback)(() => setIsListViewOpened(!isListViewOpen), [setIsListViewOpened, isListViewOpen]);
		const toggleInserterSidebar = (0, _wordpress_element.useCallback)(() => setIsInserterOpened(!isInserterOpen), [setIsInserterOpened, isInserterOpen]);
		return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_wordpress_block_editor.NavigableToolbar, {
			className: "edit-widgets-header-toolbar",
			"aria-label": (0, _wordpress_i18n.__)("Document tools"),
			variant: "unstyled",
			children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_components.ToolbarItem, {
				ref: inserterSidebarToggleRef,
				as: _wordpress_components.Button,
				className: "edit-widgets-header-toolbar__inserter-toggle",
				variant: "primary",
				isPressed: isInserterOpen,
				onMouseDown: (event) => {
					event.preventDefault();
				},
				onClick: toggleInserterSidebar,
				icon: plus_default,
				label: (0, _wordpress_i18n._x)(
					/** translators: button label text should, if possible, be under 16
					characters. */
					"Block Inserter",
					"Generic label for block inserter button"
				),
				size: "compact"
			}), isMediumViewport && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_components.ToolbarItem, { as: undo_default }),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_components.ToolbarItem, { as: redo_default }),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_components.ToolbarItem, {
					as: _wordpress_components.Button,
					className: "edit-widgets-header-toolbar__list-view-toggle",
					icon: list_view_default,
					isPressed: isListViewOpen,
					label: (0, _wordpress_i18n.__)(
						/** translators: button label text should, if possible, be under 16 characters. */
						"List View"
					),
					onClick: toggleListView,
					ref: listViewToggleRef,
					size: "compact"
				})
			] })]
		});
	}

// packages/edit-widgets/build-module/components/save-button/index.mjs
	function SaveButton() {
		const { hasEditedWidgetAreaIds, isSaving, isWidgetSaveLocked } = (0, _wordpress_data.useSelect)((select) => {
			const { getEditedWidgetAreas, isSavingWidgetAreas, isWidgetSavingLocked } = select(store);
			return {
				hasEditedWidgetAreaIds: getEditedWidgetAreas()?.length > 0,
				isSaving: isSavingWidgetAreas(),
				isWidgetSaveLocked: isWidgetSavingLocked()
			};
		}, []);
		const { saveEditedWidgetAreas } = (0, _wordpress_data.useDispatch)(store);
		const isDisabled = isWidgetSaveLocked || isSaving || !hasEditedWidgetAreaIds;
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_components.Button, {
			variant: "primary",
			isBusy: isSaving,
			"aria-disabled": isDisabled,
			onClick: isDisabled ? void 0 : saveEditedWidgetAreas,
			size: "compact",
			children: isSaving ? (0, _wordpress_i18n.__)("Saving…") : (0, _wordpress_i18n.__)("Update")
		});
	}

// packages/edit-widgets/build-module/components/keyboard-shortcut-help-modal/config.mjs
	const textFormattingShortcuts = [
		{
			keyCombination: {
				modifier: "primary",
				character: "b"
			},
			description: (0, _wordpress_i18n.__)("Make the selected text bold.")
		},
		{
			keyCombination: {
				modifier: "primary",
				character: "i"
			},
			description: (0, _wordpress_i18n.__)("Make the selected text italic.")
		},
		{
			keyCombination: {
				modifier: "primary",
				character: "k"
			},
			description: (0, _wordpress_i18n.__)("Convert the selected text into a link.")
		},
		{
			keyCombination: {
				modifier: "primaryShift",
				character: "k"
			},
			description: (0, _wordpress_i18n.__)("Remove a link.")
		},
		{
			keyCombination: { character: "[[" },
			ariaLabel: (0, _wordpress_i18n.__)(
				/** translators: The keyboard sequence [[, pressing the left bracket key twice. */
				"Left bracket twice"
			),
			description: (0, _wordpress_i18n.__)("Insert a link to a post or page.")
		},
		{
			keyCombination: {
				modifier: "primary",
				character: "u"
			},
			description: (0, _wordpress_i18n.__)("Underline the selected text.")
		},
		{
			keyCombination: {
				modifier: "access",
				character: "d"
			},
			description: (0, _wordpress_i18n.__)("Strikethrough the selected text.")
		},
		{
			keyCombination: {
				modifier: "access",
				character: "x"
			},
			description: (0, _wordpress_i18n.__)("Make the selected text inline code.")
		},
		{
			keyCombination: {
				modifier: "access",
				character: "0"
			},
			aliases: [{
				modifier: "access",
				character: "7"
			}],
			description: (0, _wordpress_i18n.__)("Convert the current heading to a paragraph.")
		},
		{
			keyCombination: {
				modifier: "access",
				character: "1-6"
			},
			description: (0, _wordpress_i18n.__)("Convert the current paragraph or heading to a heading of level 1 to 6.")
		},
		{
			keyCombination: {
				modifier: "primaryShift",
				character: "SPACE"
			},
			description: (0, _wordpress_i18n.__)("Add non breaking space.")
		}
	];

// packages/edit-widgets/build-module/components/keyboard-shortcut-help-modal/shortcut.mjs
/**
	* @param props                Component props.
	* @param props.keyCombination Shortcut to display.
	* @param props.ariaLabel      Custom readable shortcut label.
	*/
	function KeyCombination({ keyCombination, ariaLabel }) {
		const { character, modifier } = keyCombination;
		const normalizedModifier = modifier ?? "undefined";
		const keys = _wordpress_keycodes.displayShortcutList[normalizedModifier](character);
		return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("kbd", {
			className: "edit-widgets-keyboard-shortcut-help-modal__shortcut-key-combination",
			dir: "ltr",
			children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(VisuallyHidden, {
				render: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {}),
				children: ariaLabel || _wordpress_keycodes.shortcutAriaLabel[normalizedModifier](character)
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				"aria-hidden": "true",
				children: keys.map((key, index) => key === "+" && index < keys.length - 1 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_element.Fragment, { children: key }, index) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("kbd", {
					className: "edit-widgets-keyboard-shortcut-help-modal__shortcut-key",
					children: key
				}, index))
			})]
		});
	}
	/**
	* @param props                Component props.
	* @param props.description    Description of the shortcut action.
	* @param props.keyCombination Primary shortcut.
	* @param props.aliases        Alternative shortcuts.
	* @param props.ariaLabel      Custom readable shortcut label.
	*/
	function Shortcut({ description, keyCombination, aliases = [], ariaLabel }) {
		return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
			className: "edit-widgets-keyboard-shortcut-help-modal__shortcut-description",
			children: description
		}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			className: "edit-widgets-keyboard-shortcut-help-modal__shortcut-term",
			children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(KeyCombination, {
				keyCombination,
				ariaLabel
			}), aliases.map((alias, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(KeyCombination, {
				keyCombination: alias,
				ariaLabel
			}, index))]
		})] });
	}

// packages/edit-widgets/build-module/components/keyboard-shortcut-help-modal/dynamic-shortcut.mjs
	function DynamicShortcut({ name }) {
		const { keyCombination, description, aliases } = (0, _wordpress_data.useSelect)((select) => {
			const { getShortcutKeyCombination, getShortcutDescription, getShortcutAliases } = select(_wordpress_keyboard_shortcuts.store);
			return {
				keyCombination: getShortcutKeyCombination(name),
				aliases: getShortcutAliases(name),
				description: getShortcutDescription(name)
			};
		}, [name]);
		if (!keyCombination) return null;
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Shortcut, {
			keyCombination,
			description,
			aliases
		});
	}

// packages/edit-widgets/build-module/components/keyboard-shortcut-help-modal/index.mjs
	const ShortcutList = ({ shortcuts }) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("ul", {
		className: "edit-widgets-keyboard-shortcut-help-modal__shortcut-list",
		role: "list",
		children: shortcuts.map((shortcut, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("li", {
			className: "edit-widgets-keyboard-shortcut-help-modal__shortcut",
			children: typeof shortcut === "string" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DynamicShortcut, { name: shortcut }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Shortcut, { ...shortcut })
		}, index))
	});
	const ShortcutSection = ({ title, shortcuts, className }) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
		className: clsx("edit-widgets-keyboard-shortcut-help-modal__section", className),
		children: [!!title && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", {
			className: "edit-widgets-keyboard-shortcut-help-modal__section-title",
			children: title
		}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ShortcutList, { shortcuts })]
	});
	const ShortcutCategorySection = ({ title, categoryName, additionalShortcuts = [] }) => {
		const categoryShortcuts = (0, _wordpress_data.useSelect)((select) => {
			return select(_wordpress_keyboard_shortcuts.store).getCategoryShortcuts(categoryName);
		}, [categoryName]);
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ShortcutSection, {
			title,
			shortcuts: categoryShortcuts.concat(additionalShortcuts)
		});
	};
	function KeyboardShortcutHelpModal({ isModalActive, toggleModal }) {
		(0, _wordpress_keyboard_shortcuts.useShortcut)("core/edit-widgets/keyboard-shortcuts", toggleModal);
		if (!isModalActive) return null;
		return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_wordpress_components.Modal, {
			className: "edit-widgets-keyboard-shortcut-help-modal",
			title: (0, _wordpress_i18n.__)("Keyboard shortcuts"),
			onRequestClose: toggleModal,
			children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ShortcutSection, {
					className: "edit-widgets-keyboard-shortcut-help-modal__main-shortcuts",
					shortcuts: ["core/edit-widgets/keyboard-shortcuts"]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ShortcutCategorySection, {
					title: (0, _wordpress_i18n.__)("Global shortcuts"),
					categoryName: "global"
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ShortcutCategorySection, {
					title: (0, _wordpress_i18n.__)("Selection shortcuts"),
					categoryName: "selection"
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ShortcutCategorySection, {
					title: (0, _wordpress_i18n.__)("Block shortcuts"),
					categoryName: "block",
					additionalShortcuts: [{
						keyCombination: { character: "/" },
						description: (0, _wordpress_i18n.__)("Change the block type after adding a new paragraph.")
					}]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ShortcutSection, {
					title: (0, _wordpress_i18n.__)("Text formatting"),
					shortcuts: textFormattingShortcuts
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ShortcutCategorySection, {
					title: (0, _wordpress_i18n.__)("List View shortcuts"),
					categoryName: "list-view"
				})
			]
		});
	}

// packages/edit-widgets/build-module/components/more-menu/more-menu-preference-item.mjs
	const SCOPE = "core/edit-widgets";
	const { usePreferenceToggle } = unlock(_wordpress_preferences.privateApis);
	/**
	* Renders a menu item toggling a preference between true and false.
	*
	* The preferences package cannot render this item itself: `@wordpress/ui` is
	* bundled into each package, so its parts only share their context within one
	* package. The state, toggling and announcement come from the preferences
	* package instead.
	*/
	function MoreMenuPreferenceItem({ name, label, info, messageActivated, messageDeactivated }) {
		const { isActive, toggle } = usePreferenceToggle({
			scope: SCOPE,
			name,
			label,
			messageActivated,
			messageDeactivated
		});
		return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(CheckboxItem, {
			checked: isActive,
			onCheckedChange: toggle,
			children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ItemLabel, { children: label }), info ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ItemDescription, { children: info }) : null]
		});
	}

// packages/edit-widgets/build-module/components/more-menu/index.mjs
	function MoreMenu() {
		const [isKeyboardShortcutsModalActive, setIsKeyboardShortcutsModalVisible] = (0, _wordpress_element.useState)(false);
		const toggleKeyboardShortcutsModal = () => setIsKeyboardShortcutsModalVisible(!isKeyboardShortcutsModalActive);
		(0, _wordpress_keyboard_shortcuts.useShortcut)("core/edit-widgets/keyboard-shortcuts", toggleKeyboardShortcutsModal);
		const isLargeViewport = (0, _wordpress_compose.useViewportMatch)("medium");
		const { toggle } = (0, _wordpress_data.useDispatch)(_wordpress_preferences.store);
		return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Root$4, {
			modal: false,
			children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Trigger$1, { render: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_components.Button, {
				size: "compact",
				icon: more_vertical_default,
				label: (0, _wordpress_i18n.__)("Options"),
				showTooltip: true,
				tooltipPosition: "bottom"
			}) }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Popup, {
				className: "edit-widgets-more-menu__popup",
				positioner: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Positioner, { align: "end" }),
				children: [
					isLargeViewport && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Group, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(GroupLabel, { children: (0, _wordpress_i18n._x)("View", "noun") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MoreMenuPreferenceItem, {
						name: "fixedToolbar",
						label: (0, _wordpress_i18n.__)("Top toolbar"),
						info: (0, _wordpress_i18n.__)("Access all block and document tools in a single place"),
						messageActivated: (0, _wordpress_i18n.__)("Top toolbar activated"),
						messageDeactivated: (0, _wordpress_i18n.__)("Top toolbar deactivated")
					})] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Separator, {})] }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Group, { children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(GroupLabel, { children: (0, _wordpress_i18n.__)("Tools") }),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Item, {
							onClick: () => setIsKeyboardShortcutsModalVisible(true),
							shortcut: _wordpress_keycodes.keyboardShortcut.access("h"),
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ItemLabel, { children: (0, _wordpress_i18n.__)("Keyboard shortcuts") })
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Item, {
							onClick: () => toggle("core/edit-widgets", "welcomeGuide"),
							"aria-haspopup": "dialog",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ItemLabel, { children: (0, _wordpress_i18n.__)("Welcome Guide") })
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(LinkItem, {
							href: (0, _wordpress_i18n.__)("https://wordpress.org/documentation/article/block-based-widgets-editor/"),
							openInNewTab: true,
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ItemLabel, { children: (0, _wordpress_i18n.__)("Help") })
						})
					] }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Separator, {}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Group, { children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(GroupLabel, { children: (0, _wordpress_i18n.__)("Preferences") }),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(MoreMenuPreferenceItem, {
							name: "keepCaretInsideBlock",
							label: (0, _wordpress_i18n.__)("Contain text cursor inside block"),
							info: (0, _wordpress_i18n.__)("Aids screen readers by stopping text caret from leaving blocks."),
							messageActivated: (0, _wordpress_i18n.__)("Contain text cursor inside block activated"),
							messageDeactivated: (0, _wordpress_i18n.__)("Contain text cursor inside block deactivated")
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(MoreMenuPreferenceItem, {
							name: "themeStyles",
							info: (0, _wordpress_i18n.__)("Make the editor look like your theme."),
							label: (0, _wordpress_i18n.__)("Use theme styles")
						}),
						isLargeViewport && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MoreMenuPreferenceItem, {
							name: "showBlockBreadcrumbs",
							label: (0, _wordpress_i18n.__)("Display block breadcrumbs"),
							info: (0, _wordpress_i18n.__)("Shows block breadcrumbs at the bottom of the editor."),
							messageActivated: (0, _wordpress_i18n.__)("Display block breadcrumbs activated"),
							messageDeactivated: (0, _wordpress_i18n.__)("Display block breadcrumbs deactivated")
						})
					] })
				]
			})]
		}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(KeyboardShortcutHelpModal, {
			isModalActive: isKeyboardShortcutsModalActive,
			toggleModal: toggleKeyboardShortcutsModal
		})] });
	}

// packages/edit-widgets/build-module/components/header/index.mjs
	function Header() {
		const isLargeViewport = (0, _wordpress_compose.useViewportMatch)("medium");
		const blockToolbarRef = (0, _wordpress_element.useRef)(void 0);
		const { hasFixedToolbar, showIconLabels } = (0, _wordpress_data.useSelect)((select) => ({
			hasFixedToolbar: !!select(_wordpress_preferences.store).get("core/edit-widgets", "fixedToolbar"),
			showIconLabels: select(_wordpress_preferences.store).get("core", "showIconLabels")
		}), []);
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(react_jsx_runtime.Fragment, { children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			className: clsx("edit-widgets-header", { "has-icon-labels": showIconLabels }),
			children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "edit-widgets-header__navigable-toolbar-wrapper",
				children: [
					isLargeViewport && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("h1", {
						className: "edit-widgets-header__title",
						children: (0, _wordpress_i18n.__)("Widgets")
					}),
					!isLargeViewport && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(VisuallyHidden, {
						className: "edit-widgets-header__title",
						render: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("h1", {}),
						children: (0, _wordpress_i18n.__)("Widgets")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(DocumentTools, {}),
					hasFixedToolbar && isLargeViewport && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "selected-block-tools-wrapper",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_block_editor.BlockToolbar, { hideDragHandle: true })
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_components.Popover.Slot, {
						ref: blockToolbarRef,
						name: "block-toolbar"
					})] })
				]
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "edit-widgets-header__actions",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(PinnedItems.Slot, { scope: "core/edit-widgets" }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SaveButton, {}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(MoreMenu, {})
				]
			})]
		}) });
	}

// packages/edit-widgets/build-module/components/notices/index.mjs
	function Notices() {
		return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_theme.ThemeProvider, {
			cornerRadius: "none",
			children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_notices.InlineNotices, {
				className: "edit-widgets-notices",
				pinnedNoticesClassName: "edit-widgets-notices__pinned",
				dismissibleNoticesClassName: "edit-widgets-notices__dismissible"
			})
		}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_notices.SnackbarNotices, { className: "edit-widgets-notices__snackbar" })] });
	}

// packages/edit-widgets/build-module/components/widget-areas-block-editor-content/index.mjs
	function WidgetAreasBlockEditorContent({ blockEditorSettings }) {
		const hasThemeStyles = (0, _wordpress_data.useSelect)((select) => !!select(_wordpress_preferences.store).get("core/edit-widgets", "themeStyles"), []);
		const isLargeViewport = (0, _wordpress_compose.useViewportMatch)("medium");
		const contentRef = (0, _wordpress_element.useRef)(void 0);
		const styles = (0, _wordpress_element.useMemo)(() => {
			return hasThemeStyles ? blockEditorSettings.styles : [];
		}, [blockEditorSettings, hasThemeStyles]);
		return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			className: "edit-widgets-block-editor",
			children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Notices, {}),
				!isLargeViewport && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_block_editor.BlockToolbar, { hideDragHandle: true }),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_wordpress_block_editor.BlockTools, {
					__unstableContentRef: contentRef,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(KeyboardShortcuts, {}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_block_editor.__unstableEditorStyles, {
							styles,
							scope: ":where(.editor-styles-wrapper)"
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_block_editor.BlockSelectionClearer, { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_block_editor.WritingFlow, {
							ref: contentRef,
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_block_editor.BlockList, { className: "edit-widgets-main-block-list" })
						}) })
					]
				})
			]
		});
	}

// packages/edit-widgets/build-module/hooks/use-widget-library-insertion-point.mjs
	const useWidgetLibraryInsertionPoint = () => {
		const firstRootId = (0, _wordpress_data.useSelect)((select) => {
			const { getEntityRecord } = select(_wordpress_core_data.store);
			return getEntityRecord(KIND, POST_TYPE, buildWidgetAreasPostId())?.blocks[0]?.clientId;
		}, []);
		return (0, _wordpress_data.useSelect)((select) => {
			const { getBlockRootClientId, getBlockSelectionEnd, getBlockOrder, getBlockIndex } = select(_wordpress_block_editor.store);
			const insertionPoint = select(store).__experimentalGetInsertionPoint();
			if (insertionPoint.rootClientId) return insertionPoint;
			const clientId = getBlockSelectionEnd() || firstRootId;
			const rootClientId = getBlockRootClientId(clientId);
			if (clientId && rootClientId === "") return {
				rootClientId: clientId,
				insertionIndex: getBlockOrder(clientId).length
			};
			return {
				rootClientId,
				insertionIndex: getBlockIndex(clientId) + 1
			};
		}, [firstRootId]);
	};

// packages/edit-widgets/build-module/components/secondary-sidebar/inserter-sidebar.mjs
	function InserterSidebar() {
		const isMobileViewport = (0, _wordpress_compose.useViewportMatch)("medium", "<");
		const { rootClientId, insertionIndex } = useWidgetLibraryInsertionPoint();
		const { setIsInserterOpened } = (0, _wordpress_data.useDispatch)(store);
		const closeInserter = (0, _wordpress_element.useCallback)(() => {
			return setIsInserterOpened(false);
		}, [setIsInserterOpened]);
		const libraryRef = (0, _wordpress_element.useRef)(void 0);
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
			className: "edit-widgets-layout__inserter-panel",
			children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: "edit-widgets-layout__inserter-panel-content",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_block_editor.__experimentalLibrary, {
					showInserterHelpPanel: true,
					shouldFocusBlock: isMobileViewport,
					rootClientId,
					__experimentalInsertionIndex: insertionIndex,
					ref: libraryRef,
					onClose: closeInserter
				})
			})
		});
	}

// packages/edit-widgets/build-module/components/secondary-sidebar/list-view-sidebar.mjs
	function ListViewSidebar() {
		const { setIsListViewOpened } = (0, _wordpress_data.useDispatch)(store);
		const { getListViewToggleRef } = unlock((0, _wordpress_data.useSelect)(store));
		const [dropZoneElement, setDropZoneElement] = (0, _wordpress_element.useState)(null);
		const closeListView = (0, _wordpress_element.useCallback)(() => {
			setIsListViewOpened(false);
			getListViewToggleRef().current?.focus();
		}, [getListViewToggleRef, setIsListViewOpened]);
		const closeOnEscape = (0, _wordpress_element.useCallback)((event) => {
			if (event.keyCode === _wordpress_keycodes.ESCAPE && !event.defaultPrevented) {
				event.preventDefault();
				closeListView();
			}
		}, [closeListView]);
		return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			className: "edit-widgets-editor__list-view-panel",
			onKeyDown: closeOnEscape,
			children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "edit-widgets-editor__list-view-panel-header",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: (0, _wordpress_i18n.__)("List View") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_components.Button, {
					icon: close_small_default,
					label: (0, _wordpress_i18n.__)("Close"),
					onClick: closeListView,
					size: "compact"
				})]
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: "edit-widgets-editor__list-view-panel-content",
				ref: setDropZoneElement,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_block_editor.__experimentalListView, {
					dropZoneElement,
					focusOnMount: true
				})
			})]
		});
	}

// packages/edit-widgets/build-module/components/secondary-sidebar/index.mjs
	function SecondarySidebar() {
		const { isInserterOpen, isListViewOpen } = (0, _wordpress_data.useSelect)((select) => {
			const { isInserterOpened, isListViewOpened } = select(store);
			return {
				isInserterOpen: isInserterOpened(),
				isListViewOpen: isListViewOpened()
			};
		}, []);
		if (isInserterOpen) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(InserterSidebar, {});
		if (isListViewOpen) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ListViewSidebar, {});
		return null;
	}

// packages/edit-widgets/build-module/components/layout/interface.mjs
	const interfaceLabels = {
		header: (0, _wordpress_i18n.__)(
			/** translators: accessibility text for the widgets screen top bar landmark region. */
			"Widgets top bar"
		),
		body: (0, _wordpress_i18n.__)(
			/** translators: accessibility text for the widgets screen content landmark region. */
			"Widgets and blocks"
		),
		sidebar: (0, _wordpress_i18n.__)(
			/** translators: accessibility text for the widgets screen settings landmark region. */
			"Widgets settings"
		),
		footer: (0, _wordpress_i18n.__)(
			/** translators: accessibility text for the widgets screen footer landmark region. */
			"Widgets footer"
		)
	};
	function Interface({ blockEditorSettings }) {
		const isMobileViewport = (0, _wordpress_compose.useViewportMatch)("medium", "<");
		const isHugeViewport = (0, _wordpress_compose.useViewportMatch)("huge", ">=");
		const { setIsInserterOpened, setIsListViewOpened, closeGeneralSidebar } = (0, _wordpress_data.useDispatch)(store);
		const { hasBlockBreadCrumbsEnabled, hasSidebarEnabled, isInserterOpened, isListViewOpened } = (0, _wordpress_data.useSelect)((select) => ({
			hasSidebarEnabled: !!select(store$18).getActiveComplementaryArea(store.name),
			isInserterOpened: !!select(store).isInserterOpened(),
			isListViewOpened: !!select(store).isListViewOpened(),
			hasBlockBreadCrumbsEnabled: !!select(_wordpress_preferences.store).get("core/edit-widgets", "showBlockBreadcrumbs")
		}), []);
		(0, _wordpress_element.useEffect)(() => {
			if (hasSidebarEnabled && !isHugeViewport) {
				setIsInserterOpened(false);
				setIsListViewOpened(false);
			}
		}, [hasSidebarEnabled, isHugeViewport]);
		(0, _wordpress_element.useEffect)(() => {
			if ((isInserterOpened || isListViewOpened) && !isHugeViewport) closeGeneralSidebar();
		}, [
			isInserterOpened,
			isListViewOpened,
			isHugeViewport
		]);
		const secondarySidebarLabel = isListViewOpened ? (0, _wordpress_i18n.__)("List View") : (0, _wordpress_i18n.__)("Block Library");
		const hasSecondarySidebar = isListViewOpened || isInserterOpened;
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(interface_skeleton_default, {
			labels: {
				...interfaceLabels,
				secondarySidebar: secondarySidebarLabel
			},
			header: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Header, {}),
			secondarySidebar: hasSecondarySidebar && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SecondarySidebar, {}),
			sidebar: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ComplementaryArea.Slot, { scope: "core/edit-widgets" }),
			content: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(react_jsx_runtime.Fragment, { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(WidgetAreasBlockEditorContent, { blockEditorSettings }) }),
			footer: hasBlockBreadCrumbsEnabled && !isMobileViewport && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: "edit-widgets-layout__footer",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_block_editor.BlockBreadcrumb, {
					className: "edit-widgets-layout__breadcrumbs",
					rootLabelText: (0, _wordpress_i18n.__)("Widgets")
				})
			})
		});
	}

// packages/edit-widgets/build-module/components/layout/unsaved-changes-warning.mjs
/**
	* Warns the user if there are unsaved changes before leaving the editor.
	*
	* This is a duplicate of the component implemented in the editor package.
	* Duplicated here as edit-widgets doesn't depend on editor.
	*
	* @return The component.
	*/
	function UnsavedChangesWarning() {
		const isDirty = (0, _wordpress_data.useSelect)((select) => {
			const { getEditedWidgetAreas } = select(store);
			return getEditedWidgetAreas()?.length > 0;
		}, []);
		(0, _wordpress_element.useEffect)(() => {
			/**
			* Warns the user if there are unsaved changes before leaving the editor.
			*
			* @param event `beforeunload` event.
			*/
			const warnIfUnsavedChanges = (event) => {
				if (isDirty) {
					event.preventDefault();
					event.returnValue = true;
				}
			};
			window.addEventListener("beforeunload", warnIfUnsavedChanges);
			return () => {
				window.removeEventListener("beforeunload", warnIfUnsavedChanges);
			};
		}, [isDirty]);
		return null;
	}

// packages/edit-widgets/build-module/components/welcome-guide/index.mjs
	function WelcomeGuide() {
		const isActive = (0, _wordpress_data.useSelect)((select) => !!select(_wordpress_preferences.store).get("core/edit-widgets", "welcomeGuide"), []);
		const { set: setPreference } = (0, _wordpress_data.useDispatch)(_wordpress_preferences.store);
		const widgetAreas = (0, _wordpress_data.useSelect)((select) => select(store).getWidgetAreas(), []);
		if (!isActive) return null;
		const isEntirelyBlockWidgets = widgetAreas?.every((widgetArea) => widgetArea.id === "wp_inactive_widgets" || widgetArea.widgets.every((widgetId) => widgetId.startsWith("block-")));
		const numWidgetAreas = widgetAreas?.filter((widgetArea) => widgetArea.id !== "wp_inactive_widgets").length ?? 0;
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_components.Guide, {
			className: "edit-widgets-welcome-guide",
			contentLabel: (0, _wordpress_i18n.__)("Welcome to block Widgets"),
			finishButtonText: (0, _wordpress_i18n.__)("Get started"),
			onFinish: () => setPreference("core/edit-widgets", "welcomeGuide", false),
			pages: [
				{
					image: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(WelcomeGuideImage, {
						nonAnimatedSrc: "https://s.w.org/images/block-editor/welcome-canvas.svg",
						animatedSrc: "https://s.w.org/images/block-editor/welcome-canvas.gif"
					}),
					content: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h1", {
						className: "edit-widgets-welcome-guide__heading",
						children: (0, _wordpress_i18n.__)("Welcome to block Widgets")
					}), isEntirelyBlockWidgets ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(react_jsx_runtime.Fragment, { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "edit-widgets-welcome-guide__text",
						children: (0, _wordpress_i18n.sprintf)(
							/** Translators: %s: Number of block areas in the current theme. */
							(0, _wordpress_i18n._n)("Your theme provides %s “block” area for you to add and edit content.\xA0Try adding a search bar, social icons, or other types of blocks here and see how they’ll look on your site.", "Your theme provides %s different “block” areas for you to add and edit content.\xA0Try adding a search bar, social icons, or other types of blocks here and see how they’ll look on your site.", numWidgetAreas),
							String(numWidgetAreas)
						)
					}) }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "edit-widgets-welcome-guide__text",
						children: (0, _wordpress_i18n.__)("You can now add any block to your site’s widget areas. Don’t worry, all of your favorite widgets still work flawlessly.")
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
						className: "edit-widgets-welcome-guide__text",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: (0, _wordpress_i18n.__)("Want to stick with the old widgets?") }),
							" ",
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_components.ExternalLink, {
								href: (0, _wordpress_i18n.__)("https://wordpress.org/plugins/classic-widgets/"),
								children: (0, _wordpress_i18n.__)("Get the Classic Widgets plugin.")
							})
						]
					})] })] })
				},
				{
					image: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(WelcomeGuideImage, {
						nonAnimatedSrc: "https://s.w.org/images/block-editor/welcome-editor.svg",
						animatedSrc: "https://s.w.org/images/block-editor/welcome-editor.gif"
					}),
					content: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h1", {
						className: "edit-widgets-welcome-guide__heading",
						children: (0, _wordpress_i18n.__)("Customize each block")
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "edit-widgets-welcome-guide__text",
						children: (0, _wordpress_i18n.__)("Each block comes with its own set of controls for changing things like color, width, and alignment. These will show and hide automatically when you have a block selected.")
					})] })
				},
				{
					image: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(WelcomeGuideImage, {
						nonAnimatedSrc: "https://s.w.org/images/block-editor/welcome-library.svg",
						animatedSrc: "https://s.w.org/images/block-editor/welcome-library.gif"
					}),
					content: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h1", {
						className: "edit-widgets-welcome-guide__heading",
						children: (0, _wordpress_i18n.__)("Explore all blocks")
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "edit-widgets-welcome-guide__text",
						children: (0, _wordpress_element.createInterpolateElement)((0, _wordpress_i18n.__)("All of the blocks available to you live in the block library. You’ll find it wherever you see the <InserterIconImage /> icon."), { InserterIconImage: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("img", {
							className: "edit-widgets-welcome-guide__inserter-icon",
							alt: (0, _wordpress_i18n.__)("inserter"),
							src: "data:image/svg+xml,%3Csvg width='18' height='18' viewBox='0 0 18 18' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='18' height='18' rx='2' fill='%231E1E1E'/%3E%3Cpath d='M9.22727 4V14M4 8.77273H14' stroke='white' stroke-width='1.5'/%3E%3C/svg%3E%0A"
						}) })
					})] })
				},
				{
					image: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(WelcomeGuideImage, {
						nonAnimatedSrc: "https://s.w.org/images/block-editor/welcome-documentation.svg",
						animatedSrc: "https://s.w.org/images/block-editor/welcome-documentation.gif"
					}),
					content: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h1", {
						className: "edit-widgets-welcome-guide__heading",
						children: (0, _wordpress_i18n.__)("Learn more")
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "edit-widgets-welcome-guide__text",
						children: (0, _wordpress_element.createInterpolateElement)((0, _wordpress_i18n.__)("New to the block editor? Want to learn more about using it? <a>Here's a detailed guide.</a>"), { a: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_components.ExternalLink, { href: (0, _wordpress_i18n.__)("https://wordpress.org/documentation/article/wordpress-block-editor/") }) })
					})] })
				}
			]
		});
	}
	function WelcomeGuideImage({ nonAnimatedSrc, animatedSrc }) {
		return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("picture", {
			className: "edit-widgets-welcome-guide__image",
			children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("source", {
				srcSet: nonAnimatedSrc,
				media: "(prefers-reduced-motion: reduce)"
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("img", {
				src: animatedSrc,
				width: "312",
				height: "240",
				alt: ""
			})]
		});
	}

// packages/edit-widgets/build-module/components/layout/index.mjs
	function Layout({ blockEditorSettings }) {
		const { createErrorNotice } = (0, _wordpress_data.useDispatch)(_wordpress_notices.store);
		function onPluginAreaError(name) {
			createErrorNotice((0, _wordpress_i18n.sprintf)(
				/** translators: %s: plugin name */
				(0, _wordpress_i18n.__)("The \"%s\" plugin has encountered an error and cannot be rendered."),
				name
			));
		}
		const navigateRegionsProps = (0, _wordpress_components.__unstableUseNavigateRegions)();
		const adminPrimary = (0, _wordpress_element.useMemo)(() => getAdminThemeColors().primary, []);
		return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_theme.ThemeProvider, {
			isRoot: true,
			color: { primary: adminPrimary },
			children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ErrorBoundary, { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				...navigateRegionsProps,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(WidgetAreasBlockEditorProvider, {
					blockEditorSettings,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Interface, { blockEditorSettings }),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Sidebar, {}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_plugins.PluginArea, { onError: onPluginAreaError }),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(UnsavedChangesWarning, {}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(WelcomeGuide, {})
					]
				})
			}) })
		});
	}

// packages/edit-widgets/build-module/index.mjs
	const disabledBlocks = [
		"core/more",
		"core/freeform",
		"core/template-part",
		...(false, ["core/block"])
	];
	/**
	* Initializes the block editor in the widgets screen.
	*
	* @param id       ID of the root element to render the screen in.
	* @param settings Block editor settings.
	*/
	function initializeEditor(id, settings) {
		const target = document.getElementById(id);
		const root = (0, _wordpress_element.createRoot)(target);
		const coreBlocks = (0, _wordpress_block_library.__experimentalGetCoreBlocks)().filter((block) => {
			return !(disabledBlocks.includes(block.name) || block.name.startsWith("core/post") || block.name.startsWith("core/query") || block.name.startsWith("core/site") || block.name.startsWith("core/navigation") || block.name.startsWith("core/term"));
		});
		(0, _wordpress_data.dispatch)(_wordpress_preferences.store).setDefaults("core/edit-widgets", {
			fixedToolbar: false,
			welcomeGuide: true,
			showBlockBreadcrumbs: true,
			themeStyles: true
		});
		(0, _wordpress_data.dispatch)(_wordpress_blocks.store).reapplyBlockTypeFilters();
		(0, _wordpress_block_library.registerCoreBlocks)(coreBlocks);
		(0, _wordpress_widgets.registerLegacyWidgetBlock)();
		(0, _wordpress_block_library.__experimentalRegisterExperimentalCoreBlocks)();
		(0, _wordpress_widgets.registerLegacyWidgetVariations)(settings);
		registerBlock(widget_area_exports);
		(0, _wordpress_widgets.registerWidgetGroupBlock)();
		settings.__experimentalFetchLinkSuggestions = (search, searchOptions) => (0, _wordpress_core_data.__experimentalFetchLinkSuggestions)(search, searchOptions, settings);
		(0, _wordpress_blocks.setFreeformContentHandlerName)("core/html");
		root.render(/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_wordpress_element.StrictMode, { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Layout, { blockEditorSettings: settings }) }));
		return root;
	}
	/**
	* Compatibility export under the old `initialize` name.
	*/
	const initialize = initializeEditor;
	function reinitializeEditor() {
		(0, _wordpress_deprecated.default)("wp.editWidgets.reinitializeEditor", {
			since: "6.2",
			version: "6.3"
		});
	}
	/**
	* Function to register an individual block.
	*
	* @param block The block to be registered.
	*/
	const registerBlock = (block) => {
		if (!block) return;
		const { metadata, settings, name } = block;
		if (metadata) (0, _wordpress_blocks.unstable__bootstrapServerSideBlockDefinitions)({ [name]: metadata });
		(0, _wordpress_blocks.registerBlockType)(name, settings);
	};

exports.initialize = initialize;
exports.initializeEditor = initializeEditor;
exports.reinitializeEditor = reinitializeEditor;
exports.store = store;
Object.defineProperty(exports, '__esModule', { value: true });
(window.wp ||= {}).editWidgets = exports;
return exports;
})({}, window.wp.blocks, window.wp.data, window.wp.deprecated, window.wp.element, window.wp.blockLibrary, window.wp.coreData, window.wp.widgets, window.wp.preferences, window.wp.apiFetch, window.wp.i18n, window.wp.notices, window.wp.blockEditor, window.wp.privateApis, window.wp.compose, window.wp.hooks, window.ReactJSXRuntime, window.wp.mediaUtils, window.wp.primitives, window.wp.components, window.wp.plugins, window.wp.theme, window.wp.a11y, window.React, window.wp.patterns, window.wp.keyboardShortcuts, window.wp.keycodes, window.wp.url, window.wp.dom, window.wp.viewport, window.ReactDOM);
//# sourceMappingURL=index.js.map