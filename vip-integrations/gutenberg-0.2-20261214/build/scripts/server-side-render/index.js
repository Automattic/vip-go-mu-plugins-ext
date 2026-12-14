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

// \0wp-global:wp.element
	var require__wp_global_wp$7 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		module.exports = window.wp.element;
	}));

// \0wp-global:wp.i18n
	var require__wp_global_wp$6 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		module.exports = window.wp.i18n;
	}));

// \0wp-global:wp.components
	var require__wp_global_wp$5 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		module.exports = window.wp.components;
	}));

// \0wp-global:wp.data
	var require__wp_global_wp$4 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		module.exports = window.wp.data;
	}));

// \0wp-global:wp.compose
	var require__wp_global_wp$3 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		module.exports = window.wp.compose;
	}));

// \0wp-global:wp.apiFetch
	var require__wp_global_wp$2 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		module.exports = window.wp.apiFetch;
	}));

// \0wp-global:wp.url
	var require__wp_global_wp$1 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		module.exports = window.wp.url;
	}));

// \0wp-global:wp.blocks
	var require__wp_global_wp = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		module.exports = window.wp.blocks;
	}));

// packages/server-side-render/build-module/errors.mjs
	var import__wp_global_wp$4 = require__wp_global_wp$7();
	var import__wp_global_wp = require__wp_global_wp$6();
	var import__wp_global_wp$1 = require__wp_global_wp$5();
	var import__wp_global_wp$2 = require__wp_global_wp$4();
	var import__wp_global_wp$3 = require__wp_global_wp$3();
	var import__wp_global_wp$5 = /* @__PURE__ */ __toESM(require__wp_global_wp$2(), 1);
	var import__wp_global_wp$6 = require__wp_global_wp$1();
	var import__wp_global_wp$7 = require__wp_global_wp();
	function parseErrorMessage(error) {
		if (error?.code === "rest_invalid_param" && error.data?.params?.attributes && 1 === Object.values(error.data.params).length) return `Invalid attribute: ${error.data.params.attributes}`;
		if (error instanceof Error) return error.message;
		if (!error) return "";
		else if (typeof error.message === "string") return error.message;
		else if (typeof error === "string") return error;
		else if (Object.hasOwn(error, "toString") && typeof error.toString === "function") {
			const result = error.toString();
			if (typeof result === "string") return result;
		}
		return "";
	}

// packages/server-side-render/build-module/hook.mjs
	function rendererPath(block, attributes = null, urlQueryArgs = {}) {
		return (0, import__wp_global_wp$6.addQueryArgs)(`/wp/v2/block-renderer/${block}`, {
			context: "edit",
			...null !== attributes ? { attributes } : {},
			...urlQueryArgs
		});
	}
	function removeBlockSupportAttributes(attributes) {
		const { backgroundColor, borderColor, fontFamily, fontSize, gradient, textColor, className, ...restAttributes } = attributes;
		const { border, color, elements, shadow, spacing, typography, ...restStyles } = attributes?.style || {};
		return {
			...restAttributes,
			style: restStyles
		};
	}
	/**
	* A hook for server-side rendering a preview of dynamic blocks to display in the editor.
	*
	* Handles fetching server-rendered previews for blocks, managing loading states,
	* and automatically debouncing requests to prevent excessive API calls. It supports both
	* GET and POST requests, with POST requests used for larger attribute payloads.
	*
	* @example
	* Basic usage:
	*
	* ```jsx
	* import { RawHTML } from '@wordpress/element';
	* import { useServerSideRender } from '@wordpress/server-side-render';
	*
	* function MyServerSideRender( { attributes, block } ) {
	*   const { content, status, error } = useServerSideRender( {
	*     attributes,
	*     block,
	*   } );
	*
	*   if ( status === 'loading' ) {
	*     return <div>Loading...</div>;
	*   }
	*
	*   if ( status === 'error' ) {
	*     return <div>Error: { error }</div>;
	*   }
	*
	*   return <RawHTML>{ content }</RawHTML>;
	* }
	* ```
	*
	* @param args The hook configuration object.
	*
	* @return The server-side render response object.
	*/
	function useServerSideRender(args) {
		const [response, setResponse] = (0, import__wp_global_wp$4.useState)({ status: "idle" });
		const shouldDebounceRef = (0, import__wp_global_wp$4.useRef)(false);
		const { attributes, block, skipBlockSupportAttributes = false, httpMethod = "GET", urlQueryArgs } = args;
		let sanitizedAttributes = attributes && (0, import__wp_global_wp$7.sanitizeBlockAttributes)(block, attributes);
		if (skipBlockSupportAttributes && sanitizedAttributes) sanitizedAttributes = removeBlockSupportAttributes(sanitizedAttributes);
		const isPostRequest = "POST" === httpMethod;
		const path = rendererPath(block, isPostRequest ? null : sanitizedAttributes, urlQueryArgs);
		const body = isPostRequest ? JSON.stringify({ attributes: sanitizedAttributes ?? null }) : void 0;
		(0, import__wp_global_wp$4.useEffect)(() => {
			const controller = new AbortController();
			const debouncedFetch = (0, import__wp_global_wp$3.debounce)(function() {
				setResponse({ status: "loading" });
				(0, import__wp_global_wp$5.default)({
					path,
					method: isPostRequest ? "POST" : "GET",
					body,
					headers: isPostRequest ? { "Content-Type": "application/json" } : {},
					signal: controller.signal
				}).then((res) => {
					setResponse({
						status: "success",
						content: res ? res.rendered : ""
					});
				}).catch((error) => {
					if (error instanceof Error && error.name === "AbortError") return;
					console.warn(error);
					setResponse({
						status: "error",
						error: parseErrorMessage(error)
					});
				}).finally(() => {
					shouldDebounceRef.current = true;
				});
			}, shouldDebounceRef.current ? 500 : 0);
			debouncedFetch();
			return () => {
				controller.abort();
				debouncedFetch.cancel();
			};
		}, [
			path,
			isPostRequest,
			body
		]);
		return response;
	}

// \0wp-global:ReactJSXRuntime
	var require__wp_global_ReactJSXRuntime = /* @__PURE__ */ __commonJSMin(((exports, module) => {
		module.exports = window.ReactJSXRuntime;
	}));

// packages/server-side-render/build-module/server-side-render.mjs
	var import__wp_global_ReactJSXRuntime = require__wp_global_ReactJSXRuntime();
	const EMPTY_OBJECT = {};
	function DefaultEmptyResponsePlaceholder({ className }) {
		return /* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsx)(import__wp_global_wp$1.Placeholder, {
			className,
			children: (0, import__wp_global_wp.__)("Block rendered as empty.")
		});
	}
	function DefaultErrorResponsePlaceholder({ message, className }) {
		const errorMessage = (0, import__wp_global_wp.sprintf)(
			/** translators: %s: error message describing the problem */
			(0, import__wp_global_wp.__)("Error loading block: %s"),
			message || (0, import__wp_global_wp.__)("Unknown error")
		);
		return /* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsx)(import__wp_global_wp$1.Placeholder, {
			className,
			children: errorMessage
		});
	}
	function DefaultLoadingResponsePlaceholder({ children }) {
		const [showLoader, setShowLoader] = (0, import__wp_global_wp$4.useState)(false);
		(0, import__wp_global_wp$4.useEffect)(() => {
			const timeout = setTimeout(() => {
				setShowLoader(true);
			}, 1e3);
			return () => clearTimeout(timeout);
		}, []);
		return /* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsxs)("div", {
			style: { position: "relative" },
			children: [showLoader && /* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsx)("div", {
				style: {
					position: "absolute",
					top: "50%",
					left: "50%",
					marginTop: "-9px",
					marginLeft: "-9px"
				},
				children: /* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsx)(import__wp_global_wp$1.Spinner, {})
			}), /* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsx)("div", {
				style: { opacity: showLoader ? "0.3" : 1 },
				children
			})]
		});
	}
	function ServerSideRender(props) {
		const prevContentRef = (0, import__wp_global_wp$4.useRef)("");
		const { className, EmptyResponsePlaceholder = DefaultEmptyResponsePlaceholder, ErrorResponsePlaceholder = DefaultErrorResponsePlaceholder, LoadingResponsePlaceholder = DefaultLoadingResponsePlaceholder, ...restProps } = props;
		const { content, status, error } = useServerSideRender(restProps);
		(0, import__wp_global_wp$4.useEffect)(() => {
			if (content) prevContentRef.current = content;
		}, [content]);
		if (status === "loading") return /* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsx)(LoadingResponsePlaceholder, {
			...props,
			children: !!prevContentRef.current && /* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsx)(import__wp_global_wp$4.RawHTML, {
				className,
				children: prevContentRef.current
			})
		});
		if (status === "success" && !content) return /* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsx)(EmptyResponsePlaceholder, { ...props });
		if (status === "error") return /* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsx)(ErrorResponsePlaceholder, {
			message: error,
			...props
		});
		return /* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsx)(import__wp_global_wp$4.RawHTML, {
			className,
			children: content || ""
		});
	}
	/**
	* A component that renders server-side content for blocks.
	*
	* Note: URL query will include the current post ID when applicable.
	* This is useful for blocks that depend on the context of the current post for rendering.
	*
	* @example
	* ```jsx
	* import { ServerSideRender } from '@wordpress/server-side-render';
	* // Legacy import for WordPress 6.8 and earlier
	* // import { default as ServerSideRender } from '@wordpress/server-side-render';
	*
	* function Example() {
	*   return (
	*     <ServerSideRender
	*       block="core/archives"
	*       attributes={ { showPostCounts: true } }
	*       urlQueryArgs={ { customArg: 'value' } }
	*       className="custom-class"
	*     />
	*   );
	* }
	* ```
	*
	* @param props              Component props.
	* @param props.urlQueryArgs Additional query arguments to append to the request URL.
	* @return The rendered server-side content.
	*/
	function ServerSideRenderWithPostId({ urlQueryArgs = EMPTY_OBJECT, ...props }) {
		const currentPostId = (0, import__wp_global_wp$2.useSelect)((select) => {
			const postId = select("core/editor")?.getCurrentPostId?.();
			return postId && typeof postId === "number" ? postId : null;
		}, []);
		const newUrlQueryArgs = (0, import__wp_global_wp$4.useMemo)(() => {
			if (!currentPostId) return urlQueryArgs;
			return {
				post_id: currentPostId,
				...urlQueryArgs
			};
		}, [currentPostId, urlQueryArgs]);
		return /* @__PURE__ */ (0, import__wp_global_ReactJSXRuntime.jsx)(ServerSideRender, {
			urlQueryArgs: newUrlQueryArgs,
			...props
		});
	}

// packages/server-side-render/build-module/index.mjs
/**
	* A compatibility layer for the `ServerSideRender` component when used with `wp` global namespace.
	*
	* @deprecated Use `ServerSideRender` non-default export instead.
	*
	* @example
	* ```js
	* import ServerSideRender from '@wordpress/server-side-render';
	* ```
	*/
	const ServerSideRenderCompat = ServerSideRenderWithPostId;
	ServerSideRenderCompat.ServerSideRender = ServerSideRenderWithPostId;
	ServerSideRenderCompat.useServerSideRender = useServerSideRender;

exports.ServerSideRender = ServerSideRenderWithPostId;
exports.default = ServerSideRenderCompat;
exports.useServerSideRender = useServerSideRender;
(window.wp ||= {}).serverSideRender = exports.default;
return exports;
})({});
//# sourceMappingURL=index.js.map