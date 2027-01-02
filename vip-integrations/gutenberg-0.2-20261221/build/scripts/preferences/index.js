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
	var require__wp_global_wp$8 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		module.exports = window.wp.data;
	}));

// packages/preferences/build-module/store/reducer.mjs
	var import__wp_global_wp$8 = require__wp_global_wp$8();
	/**
	* Reducer returning the defaults for user preferences.
	*
	* This is kept intentionally separate from the preferences
	* themselves so that defaults are not persisted.
	*
	* @param state  Current state.
	* @param action Dispatched action.
	*
	* @return Updated state.
	*/
	function defaults(state = {}, action) {
		if (action.type === "SET_PREFERENCE_DEFAULTS") {
			const { scope, defaults: values } = action;
			return {
				...state,
				[scope]: {
					...state[scope],
					...values
				}
			};
		}
		return state;
	}
	/**
	* Higher order reducer that does the following:
	* - Merges any data from the persistence layer into the state when the
	*   `SET_PERSISTENCE_LAYER` action is received.
	* - Passes any preferences changes to the persistence layer.
	*
	* @param reducer The preferences reducer.
	*
	* @return The enhanced reducer.
	*/
	function withPersistenceLayer(reducer) {
		let persistenceLayer;
		return (state, action) => {
			if (action.type === "SET_PERSISTENCE_LAYER") {
				const { persistenceLayer: persistence, persistedData } = action;
				persistenceLayer = persistence;
				return persistedData;
			}
			const nextState = reducer(state, action);
			if (action.type === "SET_PREFERENCE_VALUE") persistenceLayer?.set(nextState);
			return nextState;
		};
	}
	/**
	* Reducer returning the user preferences.
	*
	* @param {Object} state  Current state.
	* @param {Object} action Dispatched action.
	*
	* @return {Object} Updated state.
	*/
	const preferences = withPersistenceLayer((state = {}, action) => {
		if (action.type === "SET_PREFERENCE_VALUE") {
			const { scope, name, value } = action;
			return {
				...state,
				[scope]: {
					...state[scope],
					[name]: value
				}
			};
		}
		return state;
	});
	var reducer_default = (0, import__wp_global_wp$8.combineReducers)({
		defaults,
		preferences
	});

// packages/preferences/build-module/store/actions.mjs
	var actions_exports = /* @__PURE__ */ __exportAll({
		set: () => set,
		setDefaults: () => setDefaults,
		setPersistenceLayer: () => setPersistenceLayer,
		toggle: () => toggle
	}, 1);
	/**
	* Returns an action object used in signalling that a preference should be
	* toggled.
	*
	* @param {string} scope The preference scope (e.g. core/edit-post).
	* @param {string} name  The preference name.
	*/
	function toggle(scope, name) {
		return function({ select, dispatch }) {
			const currentValue = select.get(scope, name);
			dispatch.set(scope, name, !currentValue);
		};
	}
	/**
	* Returns an action object used in signalling that a preference should be set
	* to a value
	*
	* @param {string} scope The preference scope (e.g. core/edit-post).
	* @param {string} name  The preference name.
	* @param {*}      value The value to set.
	*
	* @return {SetAction} Action object.
	*/
	function set(scope, name, value) {
		return {
			type: "SET_PREFERENCE_VALUE",
			scope,
			name,
			value
		};
	}
	/**
	* Returns an action object used in signalling that preference defaults should
	* be set.
	*
	* @param scope    The preference scope (e.g. core/edit-post).
	* @param defaults A key/value map of preference names to values.
	*
	* @return Action object.
	*/
	function setDefaults(scope, defaults) {
		return {
			type: "SET_PREFERENCE_DEFAULTS",
			scope,
			defaults
		};
	}
	/**
	* Sets the persistence layer.
	*
	* When a persistence layer is set, the preferences store will:
	* - call `get` immediately and update the store state to the value returned.
	* - call `set` with all preferences whenever a preference changes value.
	*
	* `setPersistenceLayer` should ideally be dispatched at the start of an
	* application's lifecycle, before any other actions have been dispatched to
	* the preferences store.
	*
	* @param persistenceLayer The persistence layer.
	*
	* @return Action object.
	*/
	async function setPersistenceLayer(persistenceLayer) {
		return {
			type: "SET_PERSISTENCE_LAYER",
			persistenceLayer,
			persistedData: await persistenceLayer.get()
		};
	}

// \0wp-global:wp.deprecated
	var require__wp_global_wp$7 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		module.exports = window.wp.deprecated;
	}));

// packages/preferences/build-module/store/selectors.mjs
	var selectors_exports = /* @__PURE__ */ __exportAll({ get: () => get }, 1);
	var import__wp_global_wp$7 = /* @__PURE__ */ __toESM(require__wp_global_wp$7(), 1);
	const withDeprecatedKeys = (originalGet) => (state, scope, name) => {
		if ([
			"allowRightClickOverrides",
			"distractionFree",
			"editorMode",
			"fixedToolbar",
			"focusMode",
			"hiddenBlockTypes",
			"inactivePanels",
			"keepCaretInsideBlock",
			"mostUsedBlocks",
			"openPanels",
			"showBlockBreadcrumbs",
			"showIconLabels",
			"showListViewByDefault",
			"isPublishSidebarEnabled",
			"isComplementaryAreaVisible",
			"pinnedItems"
		].includes(name) && ["core/edit-post", "core/edit-site"].includes(scope)) {
			(0, import__wp_global_wp$7.default)(`wp.data.select( 'core/preferences' ).get( '${scope}', '${name}' )`, {
				since: "6.5",
				alternative: `wp.data.select( 'core/preferences' ).get( 'core', '${name}' )`
			});
			return originalGet(state, "core", name);
		}
		return originalGet(state, scope, name);
	};
	/**
	* Returns a boolean indicating whether a preference is active for a particular
	* scope.
	*
	* @param {StoreState} state The store state.
	* @param {string}     scope The scope of the feature (e.g. core/edit-post).
	* @param {string}     name  The name of the feature.
	*
	* @return {*} Is the feature enabled?
	*/
	const get = withDeprecatedKeys((state, scope, name) => {
		const value = state.preferences[scope]?.[name];
		return value !== void 0 ? value : state.defaults[scope]?.[name];
	});

// packages/preferences/build-module/store/constants.mjs
/**
	* The identifier for the data store.
	*/
	const STORE_NAME = "core/preferences";

// packages/preferences/build-module/store/index.mjs
/**
	* Store definition for the preferences namespace.
	*
	* @see https://github.com/WordPress/gutenberg/blob/HEAD/packages/data/README.md#createReduxStore
	*/
	const store = (0, import__wp_global_wp$8.createReduxStore)(STORE_NAME, {
		reducer: reducer_default,
		actions: actions_exports,
		selectors: selectors_exports
	});
	(0, import__wp_global_wp$8.register)(store);

// \0wp-global:wp.components
	var require__wp_global_wp$6 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		module.exports = window.wp.components;
	}));

// \0wp-global:wp.element
	var require__wp_global_wp$5 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		module.exports = window.wp.element;
	}));

// packages/icons/build-module/icon/index.mjs
	var import__wp_global_wp$6 = require__wp_global_wp$5();
	/**
	* Return an SVG icon.
	*
	* @param props The component props.
	*
	* @return Icon component
	*/
	var icon_default = (0, import__wp_global_wp$6.forwardRef)(({ icon, size = 24, style, ...props }, ref) => {
		const intrinsicStyle = icon.props.style;
		const mergedStyle = intrinsicStyle || style ? {
			...intrinsicStyle,
			...style
		} : void 0;
		return (0, import__wp_global_wp$6.cloneElement)(icon, {
			width: size,
			height: size,
			...props,
			...mergedStyle ? { style: mergedStyle } : {},
			ref
		});
	});

// \0wp-global:wp.primitives
	var require__wp_global_wp$4 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		module.exports = window.wp.primitives;
	}));

// \0wp-global:ReactJSXRuntime
	var require__wp_global_ReactJSXRuntime = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		module.exports = window.ReactJSXRuntime;
	}));

// packages/icons/build-module/library/check.mjs
	var import__wp_global_wp$5 = require__wp_global_wp$4();
	var import__wp_global_ReactJSXRuntime = require__wp_global_ReactJSXRuntime();
	var check_default = /* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsx)(import__wp_global_wp$5.SVG, {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 24 24",
		style: { fill: "none" },
		stroke: "currentColor",
		strokeWidth: "1.5",
		children: /* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsx)(import__wp_global_wp$5.Path, { d: "M7 12L10 15L17 8" })
	});

// packages/icons/build-module/library/chevron-left.mjs
	var chevron_left_default = /* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsx)(import__wp_global_wp$5.SVG, {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 24 24",
		style: { fill: "none" },
		stroke: "currentColor",
		strokeWidth: "1.5",
		children: /* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsx)(import__wp_global_wp$5.Path, { d: "M14 6.5L9 12L14 17.5" })
	});

// packages/icons/build-module/library/chevron-right.mjs
	var chevron_right_default = /* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsx)(import__wp_global_wp$5.SVG, {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 24 24",
		style: { fill: "none" },
		stroke: "currentColor",
		strokeWidth: "1.5",
		children: /* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsx)(import__wp_global_wp$5.Path, { d: "M10 6.5L15 12L10 17.5" })
	});

// \0wp-global:wp.a11y
	var require__wp_global_wp$3 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		module.exports = window.wp.a11y;
	}));

// \0wp-global:wp.i18n
	var require__wp_global_wp$2 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		module.exports = window.wp.i18n;
	}));

// packages/preferences/build-module/hooks/use-preference-toggle.mjs
	var import__wp_global_wp$2 = require__wp_global_wp$6();
	var import__wp_global_wp$3 = require__wp_global_wp$3();
	var import__wp_global_wp$4 = require__wp_global_wp$2();
	/**
	* Reads a boolean preference and returns a callback that toggles it and
	* announces the change to screen readers. Shared by the menu items that toggle
	* a preference, which render their own menu parts.
	*
	* @param options                    Options of the preference.
	* @param options.scope              Scope of the preference.
	* @param options.name               Name of the preference.
	* @param options.label              Label of the preference.
	* @param options.messageActivated   Message announced on activation.
	* @param options.messageDeactivated Message announced on deactivation.
	* @param options.toggle             Toggles the preference, instead of the store.
	* @return Whether the preference is active, and the callback toggling it.
	*/
	function usePreferenceToggle({ scope, name, label, messageActivated, messageDeactivated, toggle: toggleProp }) {
		const isActive = (0, import__wp_global_wp$8.useSelect)((select) => !!select(store).get(scope, name), [scope, name]);
		const { toggle: togglePreference } = (0, import__wp_global_wp$8.useDispatch)(store);
		function toggle() {
			if (toggleProp) toggleProp();
			else togglePreference(scope, name);
			if (isActive) (0, import__wp_global_wp$3.speak)(messageDeactivated || (0, import__wp_global_wp$4.sprintf)(
				/** translators: %s: preference name, e.g. 'Fullscreen mode' */
				(0, import__wp_global_wp$4.__)("Preference deactivated - %s"),
				label
			));
			else (0, import__wp_global_wp$3.speak)(messageActivated || (0, import__wp_global_wp$4.sprintf)(
				/** translators: %s: preference name, e.g. 'Fullscreen mode' */
				(0, import__wp_global_wp$4.__)("Preference activated - %s"),
				label
			));
		}
		return {
			isActive,
			toggle
		};
	}

// packages/preferences/build-module/components/preference-toggle-menu-item/index.mjs
	function PreferenceToggleMenuItem({ scope, name, label, info, messageActivated, messageDeactivated, shortcut, handleToggling = true, onToggle, disabled = false }) {
		const { isActive, toggle } = usePreferenceToggle({
			scope,
			name,
			label,
			messageActivated,
			messageDeactivated,
			toggle: handleToggling ? void 0 : () => {}
		});
		return /* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsx)(import__wp_global_wp$2.MenuItem, {
			icon: isActive ? check_default : null,
			isSelected: isActive,
			onClick: () => {
				onToggle?.();
				toggle();
			},
			role: "menuitemcheckbox",
			info,
			shortcut,
			disabled,
			children: label
		});
	}

// packages/preferences/build-module/components/preference-base-option/index.mjs
	function BaseOption({ help, label, isChecked, onChange, children }) {
		return /* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsxs)("div", {
			className: "preference-base-option",
			children: [/* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsx)(import__wp_global_wp$2.ToggleControl, {
				help,
				label,
				checked: isChecked,
				onChange
			}), children]
		});
	}

// packages/preferences/build-module/components/preference-toggle-control/index.mjs
	function PreferenceToggleControl(props) {
		const { scope, featureName, onToggle = () => {}, ...remainingProps } = props;
		const isChecked = (0, import__wp_global_wp$8.useSelect)((select) => !!select(store).get(scope, featureName), [scope, featureName]);
		const { toggle } = (0, import__wp_global_wp$8.useDispatch)(store);
		const onChange = () => {
			onToggle();
			toggle(scope, featureName);
		};
		return /* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsx)(BaseOption, {
			...remainingProps,
			onChange,
			isChecked
		});
	}

// packages/preferences/build-module/components/preferences-modal/index.mjs
	function PreferencesModal({ closeModal, children }) {
		return /* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsx)(import__wp_global_wp$2.Modal, {
			className: "preferences-modal",
			title: (0, import__wp_global_wp$4.__)("Preferences"),
			onRequestClose: closeModal,
			children
		});
	}

// packages/preferences/build-module/components/preferences-modal-section/index.mjs
	const Section = ({ description, title, children }) => /* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsxs)("fieldset", {
		className: "preferences-modal__section",
		children: [/* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsxs)("legend", {
			className: "preferences-modal__section-legend",
			children: [/* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsx)("h2", {
				className: "preferences-modal__section-title",
				children: title
			}), description && /* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsx)("p", {
				className: "preferences-modal__section-description",
				children: description
			})]
		}), /* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsx)("div", {
			className: "preferences-modal__section-content",
			children
		})]
	});

// \0wp-global:wp.compose
	var require__wp_global_wp$1 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		module.exports = window.wp.compose;
	}));

// \0wp-global:wp.privateApis
	var require__wp_global_wp = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		module.exports = window.wp.privateApis;
	}));

// packages/preferences/build-module/lock-unlock.mjs
	var import__wp_global_wp = require__wp_global_wp$1();
	var import__wp_global_wp$1 = require__wp_global_wp();
	const { lock, unlock } = (0, import__wp_global_wp$1.__dangerousOptInToUnstableAPIsOnlyForCoreModules)("I acknowledge private features are not for use in themes or plugins and doing so will break in the next version of WordPress.", "@wordpress/preferences");

// packages/preferences/build-module/components/preferences-modal-tabs/index.mjs
	const { Tabs: WCTabs } = unlock(import__wp_global_wp$2.privateApis);
	const PREFERENCES_MENU = "preferences-menu";
	function PreferencesModalTabs({ sections }) {
		const isLargeViewport = (0, import__wp_global_wp.useViewportMatch)("medium");
		const [activeMenu, setActiveMenu] = (0, import__wp_global_wp$6.useState)(PREFERENCES_MENU);
		/**
		* Create helper objects from `sections` for easier data handling.
		* `tabs` is used for creating the `Tabs` and `sectionsContentMap`
		* is used for easier access to active tab's content.
		*/
		const { tabs, sectionsContentMap } = (0, import__wp_global_wp$6.useMemo)(() => {
			let mappedTabs = {
				tabs: [],
				sectionsContentMap: {}
			};
			if (sections.length) mappedTabs = sections.reduce((accumulator, { name, tabLabel: title, content }) => {
				accumulator.tabs.push({
					name,
					title
				});
				accumulator.sectionsContentMap[name] = content;
				return accumulator;
			}, {
				tabs: [],
				sectionsContentMap: {}
			});
			return mappedTabs;
		}, [sections]);
		let modalContent;
		if (isLargeViewport) modalContent = /* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsx)("div", {
			className: "preferences__tabs",
			children: /* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsxs)(WCTabs, {
				defaultTabId: activeMenu !== PREFERENCES_MENU ? activeMenu : void 0,
				onSelect: setActiveMenu,
				orientation: "vertical",
				children: [/* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsx)(WCTabs.TabList, {
					className: "preferences__tabs-tablist",
					children: tabs.map((tab) => /* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsx)(WCTabs.Tab, {
						tabId: tab.name,
						className: "preferences__tabs-tab",
						children: tab.title
					}, tab.name))
				}), tabs.map((tab) => /* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsx)(WCTabs.TabPanel, {
					tabId: tab.name,
					className: "preferences__tabs-tabpanel",
					focusable: false,
					children: sectionsContentMap[tab.name] || null
				}, tab.name))]
			})
		});
		else modalContent = /* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsxs)(import__wp_global_wp$2.Navigator, {
			initialPath: "/",
			className: "preferences__provider",
			children: [/* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsx)(import__wp_global_wp$2.Navigator.Screen, {
				path: "/",
				children: /* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsx)(import__wp_global_wp$2.Card, {
					isBorderless: true,
					size: "small",
					children: /* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsx)(import__wp_global_wp$2.CardBody, { children: /* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsx)(import__wp_global_wp$2.__experimentalItemGroup, { children: tabs.map((tab) => {
						return /* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsx)(import__wp_global_wp$2.Navigator.Button, {
							path: `/${tab.name}`,
							as: import__wp_global_wp$2.__experimentalItem,
							children: /* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsxs)(import__wp_global_wp$2.__experimentalHStack, {
								justify: "space-between",
								children: [/* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsx)(import__wp_global_wp$2.FlexItem, { children: /* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsx)(import__wp_global_wp$2.__experimentalTruncate, { children: tab.title }) }), /* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsx)(import__wp_global_wp$2.FlexItem, { children: /* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsx)(icon_default, { icon: (0, import__wp_global_wp$4.isRTL)() ? chevron_left_default : chevron_right_default }) })]
							})
						}, tab.name);
					}) }) })
				})
			}), sections.length && sections.map((section) => {
				return /* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsx)(import__wp_global_wp$2.Navigator.Screen, {
					path: `/${section.name}`,
					children: /* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsxs)(import__wp_global_wp$2.Card, {
						isBorderless: true,
						size: "large",
						children: [/* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsxs)(import__wp_global_wp$2.CardHeader, {
							isBorderless: false,
							justify: "left",
							size: "small",
							gap: "6",
							as: "div",
							children: [/* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsx)(import__wp_global_wp$2.Navigator.BackButton, {
								icon: (0, import__wp_global_wp$4.isRTL)() ? chevron_right_default : chevron_left_default,
								label: (0, import__wp_global_wp$4.__)("Back")
							}), /* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsx)(import__wp_global_wp$2.__experimentalText, {
								size: "16",
								children: section.tabLabel
							})]
						}), /* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsx)(import__wp_global_wp$2.CardBody, { children: section.content })]
					})
				}, `${section.name}-menu`);
			})]
		});
		return modalContent;
	}

// packages/preferences/build-module/private-apis.mjs
	const privateApis = {};
	lock(privateApis, {
		PreferenceBaseOption: BaseOption,
		PreferenceToggleControl,
		PreferencesModal,
		PreferencesModalSection: Section,
		PreferencesModalTabs,
		usePreferenceToggle
	});

exports.PreferenceToggleMenuItem = PreferenceToggleMenuItem;
exports.privateApis = privateApis;
exports.store = store;
Object.defineProperty(exports, '__esModule', { value: true });
(window.wp ||= {}).preferences = exports;
return exports;
})({});
//# sourceMappingURL=index.js.map