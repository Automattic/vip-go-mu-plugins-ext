// packages/a11y/build-module/shared/clear.mjs
/**
* Clears the a11y-speak-region elements and hides the explanatory text.
*/
function clear() {
	const regions = document.getElementsByClassName("a11y-speak-region");
	const introText = document.getElementById("a11y-speak-intro-text");
	for (let i = 0; i < regions.length; i++) regions[i].textContent = "";
	if (introText) introText.setAttribute("hidden", "hidden");
}

// packages/a11y/build-module/shared/filter-message.mjs
let previousMessage = "";
/**
* HTML elements that never have a closing tag, so an opening tag such as
* `<br>` is markup on its own.
*/
const VOID_ELEMENTS = /* @__PURE__ */ new Set([
	"area",
	"base",
	"br",
	"col",
	"embed",
	"hr",
	"img",
	"input",
	"link",
	"meta",
	"source",
	"track",
	"wbr"
]);
/**
* Captures the closing slash and the tag name. A tag name ends at whitespace
* or `/`. The rest of the tag must start with one of them, so the name and the
* rest never match the same characters.
*/
const TAG = /<(\/?)([a-z][^\s/<>]*)(?:[\s/][^<>]*)?>/gi;
/**
* Filter the message to be announced to the screenreader.
*
* @param message The message to be announced.
*
* @return The filtered message.
*/
function filterMessage(message) {
	message = message.replace(/<!--.*?-->/gs, " ");
	const opened = /* @__PURE__ */ new Set();
	const closed = /* @__PURE__ */ new Set();
	for (const [, slash, name] of message.matchAll(TAG)) (slash ? closed : opened).add(name.toLowerCase());
	message = message.replace(TAG, (match, slash, name) => {
		name = name.toLowerCase();
		const isPaired = opened.has(name) && closed.has(name);
		const standsAlone = !slash && (match.endsWith("/>") || VOID_ELEMENTS.has(name));
		return isPaired || standsAlone ? " " : match;
	});
	if (previousMessage === message) message += "\xA0";
	previousMessage = message;
	return message;
}

// packages/a11y/build-module/shared/index.mjs
/**
* Allows you to easily announce dynamic interface updates to screen readers using ARIA live regions.
* This module is inspired by the `speak` function in `wp-a11y.js`.
*
* The message is announced as text. `speak()` removes HTML comments and HTML tags from it. Text in angle brackets counts as a tag in three cases: the tag is self-closing (`<br/>`), the message has both the opening and the closing tag (`<strong>` and `</strong>`), or the name is a void element (`<br>`, `<img>`). Other text in angle brackets is announced as written, so `report <draft>.pdf` keeps `<draft>`.
*
* To name an HTML element in a message, write the name without angle brackets, as in "the search element". A name in angle brackets is removed when it is a void element or when the message also has its closing tag.
*
* @param message    The message to be announced by assistive technologies.
* @param [ariaLive] The politeness level for aria-live; default: 'polite'.
*
* @example
* ```js
* import { speak } from '@wordpress/a11y';
*
* // For polite messages that shouldn't interrupt what screen readers are currently announcing.
* speak( 'The message you want to send to the ARIA live region' );
*
* // For assertive messages that should interrupt what screen readers are currently announcing.
* speak( 'The message you want to send to the ARIA live region', 'assertive' );
* ```
*/
function speak(message, ariaLive) {
	clear();
	message = filterMessage(message);
	const introText = document.getElementById("a11y-speak-intro-text");
	const containerAssertive = document.getElementById("a11y-speak-assertive");
	const containerPolite = document.getElementById("a11y-speak-polite");
	if (containerAssertive && ariaLive === "assertive") containerAssertive.textContent = message;
	else if (containerPolite) containerPolite.textContent = message;
	if (introText) introText.removeAttribute("hidden");
}

// packages/a11y/build-module/module/index.mjs
/**
* This no-op function is exported to provide compatibility with the `wp-a11y` Script.
*
* Filters should inject the relevant HTML on page load instead of requiring setup.
*/
const setup = () => {};

export { setup, speak };
//# sourceMappingURL=index.js.map