=== Encypher Provenance ===
Contributors: encypherai
Tags: content authenticity, provenance, verification, digital signature, copyright
Requires at least: 6.0
Tested up to: 7.0
Requires PHP: 8.2
Stable tag: 2.6.8
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Prove your newsroom published it. Encypher signs each article and image as you publish, and readers can check it.

Version 2.6.8 is a distribution-only follow-up to 2.6.7. Standard WordPress (install through WP Admin) and WordPress VIP / managed deployments (host or Git deployment) each have a public ZIP and checksum at https://github.com/encypherai/encypher-wordpress-plugin-releases/releases/tag/v2.6.8 . Permanent latest-download names are encypher-provenance-wordpress.zip and encypher-provenance-managed.zip under https://github.com/encypherai/encypher-wordpress-plugin-releases/releases/latest/download/ . Publication does not establish WordPress VIP acceptance, Integration Center listing or production deployment.

== Description ==

When your reporting is scraped, rewritten by a model, or passed off as someone else's, you need evidence that it was yours and that it has not been altered. Encypher Provenance signs each article and supported media file at the moment you publish, and gives readers a way to check that what they are reading still matches what you signed.

Signing and reader checks are free. So is the Publisher Program, which unlocks the rest.

= What you get =

* **Attribution you can prove** - every article carries a cryptographic record of who published it and when
* **Tamper evidence** - readers see whether the text still matches the signed version
* **Rights on the record** - the licence you chose is signed with the article, so reuse terms travel with it
* **Identity kept honest** - a verified organization is shown as verified; a declared byline is shown as a declaration
* **Nothing waits on us** - publishing never blocks on Encypher unless you ask it to

= How it works =

* Sign on publish, and sign again when an article changes
* Choose which content types are covered
* Sign featured images and other supported media
* Readers open About this article to see the signed record and a current check
* Preview every reader popup before it goes live, on the Reader experience screen

Reader media marks use recorded signing state, not a file hash on each page view. WordPress attachment-change events withdraw stale marks. A file overwritten directly in storage, without such an event, can keep its old mark while serving different bytes. There is no automatic background integrity scan. After replacing a file outside WordPress, treat its recorded identity as stale until the current bytes have been verified or signed again; an explicit hash check alone does not guarantee withdrawal of every cached mark.

= The Encypher screens =

Four screens, in this order, under Encypher in the WordPress menu:

* **Status** - your plan first, then how this site is connected, what has been signed, and anything that needs attention
* **Settings** - what Encypher signs, and when
* **Reader experience** - everything a reader sees, previewed exactly as it appears
* **Advanced** - connection, one-time choices, the public registry listing, and diagnostics

A newsroom can hand these screens to a desk role rather than a full administrator. Each Encypher action is checked through its own capability (`encypher_manage_settings`, `encypher_manage_reader_experience`, `encypher_release_unsigned`), which defaults to the administrator rules used before 2.6 and can be remapped with the `encypher_provenance_capability_map` filter.

= The Publisher Program =

The Publisher Program is free to join. Members get, at no cost and up to the free usage limit in the Program schedule:

* Bulk signing and bulk retries in this plugin
* Usage rights on individual text blocks
* Advanced signing options
* Your organization's verified name on signatures (CAWG identity), once Encypher makes it available to members

Join from the Status screen inside the plugin. Every site signs through an Encypher account, so a site whose credential is not linked to one connects an account first. If a membership stops, the Status screen names the reason Encypher gave - expired, suspended, left, or a domain that is no longer verified - and the one step that fixes it. Reader branding is a paid add-on, not a Program benefit. Bring your own signing key and media watermarks are Enterprise features and are arranged with Encypher directly.

= C2PA signing and verification =

The plugin uses C2PA provenance structures and the Encypher signing and verification API:

* C2PA manifests, recorded actions, and ingredient references
* Encypher text embedding using invisible Unicode variation selectors; transformations can remove embedded data
* SHA-256 hard binding for tamper detection
* Provenance chain tracking for edit history

= One plugin, server-owned access =

Every site installs the same plugin. There is no local licence switch. Encypher resolves what your account includes from your plan, staff-managed overrides, active add-ons and Publisher Program membership, then sends that answer to the plugin. The plugin never guesses from a plan name, a product ID or a saved option, and a stored preference grants nothing. WordPress role permissions are still required on top.

If Encypher cannot be reached, the plugin says so rather than describing it as a purchase requirement.

= Rights & Licensing =

Choose article rights in the Encypher editor panel and individual media rights on the selected asset. Rights on a media asset are available to every connected account. The catalog includes built-in licenses and custom organization licenses. Usage rights on individual text blocks are a Publisher Program feature. The preview identifies the applicable block, container, attachment, article, or organization source. During a catalog outage, the saved choice remains selected, but its terms are unavailable.

The preview is not the applied record. Encypher resolves the latest terms at signing; the signed result identifies the exact applied evidence. Public rights URLs expose those terms to readers, crawlers, and AI platforms. Changing organization defaults does not rewrite an existing signed record.

== Plugin and Dashboard ==

Use WordPress for this site's article, block, and media choices, publishing status, and recovery. Use the dashboard links for organization rights terms and policy, account and add-on management, and deeper activity or analytics. Confirm the selected organization in the dashboard.

Check counts report recorded check events. Stored signatures and public-delivery checks are separate observations. Missing or unavailable information must not appear as a measured zero.

Advertising layouts and seller enrollment are not included in this public plugin.

== Installation ==

For WordPress VIP and other managed hosts, deploy the managed ZIP through the host's reviewed workflow. The host supplies VIP_ENCYPHER_PROVENANCE_CONFIG before the plugin loads, with the organization's authorized api_key and organization_id. The API endpoint defaults to https://api.encypher.com/api/v1. Do not store credentials in source control or use the interactive connection steps below on a managed installation. Managed builds disable the external update provider; publishing a release does not change the host's pinned version.

For direct-download installations:

1. Upload the `encypher-provenance` folder to `/wp-content/plugins/` (or install the ZIP via **Plugins > Add New > Upload Plugin**)
2. Activate the plugin through the 'Plugins' menu in WordPress
3. Go to **Encypher > Status**
4. Accept the terms and select **Connect Encypher**. Encypher opens in a new tab: sign in, or select **New to Encypher? Create a free account** if your newsroom has no account yet, then approve this site. Before you approve, the screen says what Encypher receives: this site's install identifier, site address and site name, the email address of the Encypher account you connect with, this site's WordPress administrator email address, and your organization. It links the site to your Encypher account. Come back to WordPress to publish; the Status screen updates itself once you approve.
5. Publish a post, then open the **Encypher** panel in the editor and wait until it says the article is signed. Open the published article and select **About this article** under the text: the check should say the article matches its signed record.

Already have an Encypher API key? Open **Encypher > Advanced** and paste it with its endpoint to attach this site to your existing workspace.

== Frequently Asked Questions ==

= Do I need an Encypher account? =

Yes. Every site signs through an account, and creating one is free. Accept the terms, select **Connect Encypher** and approve this site in the dashboard, or open **Encypher > Advanced** and paste an API key your account already owns. Sites that were started without an account in an earlier version keep verifying what they already signed; the Status screen shows one action, **Connect your Encypher account**, and holds queued signing until you do.

= My newsroom has no Encypher account. What do I do? =

On **Encypher > Status**, accept the terms and select **New to Encypher? Create a free account**. Encypher opens its sign-up page in a new tab with this site's connection code already attached. Create the account, approve this site, and come back to WordPress to publish. While the Status screen stays open, the connection code stays valid for up to an hour, which leaves time to verify your email address; once the screen is closed, it lapses after 15 minutes. If it runs out while you sign up, the Status screen offers **Start again with a new code**, which takes you back to the same place with a fresh code.

= How do I connect an existing Encypher account? =

For a direct-download installation, choose **Connect Encypher** on **Encypher > Status** (sign in and approve through the dashboard), or open **Encypher > Advanced** and paste an existing authorized API key. Both attach this site to your existing workspace. Managed hosts supply the API key and organization ID through deployment configuration instead.

= Are the embeddings visible? =

No. C2PA manifests are embedded using invisible Unicode variation selectors. They don't affect how your content looks but can be extracted for verification.

= Does this work with the Classic Editor? =

Yes, the plugin supports both Gutenberg (block editor) and Classic Editor.

= Can I pause signing without deactivating the plugin? =

Yes. Under **Encypher > Settings**, clear **Enable signing** and save. Administrators can use this control in both managed and direct installations. It defaults to on and pauses new manual and automatic signing of articles and media, including background and archive work. Existing signatures, reader verification, the connection and other signing settings stay in place. Signing already in progress may finish.

Queued work waits without spending attempts. Turn the control back on to resume eligible jobs; existing retry deadlines still apply. Articles published without protected publishing while paused are not signed in bulk on resume. Protected articles remain held until signing succeeds or you explicitly release them using the existing release control.

Use **Publish without signing** in the Encypher editor panel to release a current hold while signing is preparing, paused or disconnected. You need the site's release permission and permission to edit and publish that item. Enter a reason after reviewing the held version; a newer save invalidates the old confirmation. Releasing while paused queues no signing, and resuming does not sign that released version automatically.

= What happens if I edit a signed post? =

While signing and automatic signing on updates are enabled, the plugin re-signs the content with a `c2pa.edited` action and maintains a provenance chain linking to the previous version.

= Are imported or scripted posts signed? =

While signing and automatic signing are enabled, a published post in a configured post type is queued for signing whatever created it: the editor, an importer, a cron job, or WP-CLI. Nothing signs inline on the save; the background worker does the remote work afterwards, so an import never waits on Encypher.

If you run a bulk import and plan to backfill yourself, switch queueing off for those saves:

`add_filter( 'encypher_skip_auto_sign_on_import', '__return_true' );`

The filter is read only during `WP_IMPORTING`, WP-Cron, and WP-CLI, so it cannot silently disable signing for editors. Sign the imported articles afterwards with `wp encypher backfill`.

= My site uses an image CDN. Will readers still get the signed original? =

Yes, while **Serve signed images unresized** is on, which is the default. An image CDN resizes and re-encodes images at its edge, and the copy it makes carries no signature, so the plugin tells Jetpack Site Accelerator (the Jetpack Image CDN, i0.wp.com), EWWW Easy IO and Optimole to leave signed images on their original URL. Unsigned images are optimized exactly as before, and nothing changes when the setting is off.

If your platform or CDN re-signs the images it transforms, turn the whole original-only behaviour off in code:

`add_filter( 'encypher_vip_original_only_enabled', '__return_false' );`

The filter is read every time the question is asked, so it overrides the Advanced screen setting for WordPress sizes and for image CDNs alike. CDNs with no documented per-image exclusion, such as Smush CDN, are not covered: check that any other CDN in front of your site serves images unchanged.

= Can readers verify my content? =

Yes. Select **About this article**, or the About control on an image, audio, or video. Unopened controls are neutral and make no verification request. Clicking runs a check or reuses that item's cached result; the action name stays the same and the result becomes visible on the control. Validated signer and available signing-time facts appear beneath the result. **Article details** and **Usage rights** follow when available. **Verification details** opens by default with check results and recorded history; **Technical details** stays closed until requested and includes media format and underlying evidence. A content match and an accepted signing credential are separate results. Without JavaScript, a current public article links to its full article details.

= Is a publication receipt a fresh verification? =

No. A receipt records one signed publication version and any public check recorded for it. "Latest signed version" means the latest version recorded in receipts. Earlier versions and exact technical identifiers remain inspectable. Use **About this article** for a current check.

= Is my content sent to external servers? =

Yes, content is sent to Encypher's API for signing: the title, excerpt, body text, author name, URL and the declarations you include. Encypher keeps the signed text only so a repeated request returns the same result. It stops serving that text at most 24 hours after signing and deletes it within a further 24 hours, unless a legal hold applies, which pauses deletion but not the 24-hour cutoff on access. After that Encypher keeps the hashes, the signed record and the signing record, which includes the title and URL.

Media uses **Sign on your server** by default. The plugin computes each file's fingerprint locally, sends its structure, hashes and signing metadata, then writes the returned signature into the file on your server. Sending the complete media file for signing requires one of these choices under **Images and media** on the Settings screen:

* **Watermarking** sends each file of an included media type in full to Encypher to be watermarked and signed. The returned marked file replaces the file on this site. Turning this control on is consent to that upload; it does not permit uploads of other media types.
* **Allow complete media files to be sent to Encypher for signing** permits complete-file signing when the file cannot be signed locally.

Both choices are off by default. Earlier technology-specific watermark settings do not enable the new control; an administrator must turn it on.

**Allow public media checks** is a separate choice under **Settings > Images and media**, off by default on existing, new and managed/VIP sites. Turning it on lets any visitor, including an anonymous reader, initiate checks of media rendered by a publicly readable post. Supported JPEG/PNG checks send fresh hashes and the complete signed C2PA manifest store, base64-encoded, to https://api.encypher.com/api/v1/public/verify/local when smaller than the file. The store can include thumbnail or preview pixels and other signed assertions; the plugin does not strip them.

Unsupported or inconclusive evidence, unresolved recipe negotiation, HTTP 404/405/413, or a compact request no smaller than the file can upload the same published file, up to 4 MiB, to https://api.encypher.com/api/v1/public/verify/media. Invalid/modified results stand. Network failures, HTTP 429/5xx and malformed verifier responses do not cause a larger upload. Public-check consent is independent of the signing and upload-scan choices: they may remain off while public checks are on.

Turning public media checks off blocks cached answers, new and queued reader work and later reader fetch/verification requests, regardless of badge visibility. A request already sent cannot be recalled. Text verification and signing are unaffected. Deterministic failures such as a size limit or signed-byte mismatch are cached for one hour without Retry; transient failures such as timeouts, HTTP 429/5xx and malformed verifier replies use a five-minute cache and retain reader-policy retry eligibility. The original cause and the attachment, signed-file hash, endpoint and URL identity are preserved.

Each time a media file is signed, while **Sign each file's own caption, credit, copyright and keywords** is on (the default) and your Encypher account includes the CAWG metadata entitlement, the file's own metadata is signed with it. With **Sign on your server**, the plugin sends the caption, credit, copyright notice and keywords that WordPress read from the file when it was uploaded. When the complete file is sent, Encypher reads those fields from the file itself. A caption an editor changed in the Media Library is also sent, except for an image sent inside a whole article, where the file's own caption is signed. The WordPress title is not sent. See our [Privacy Policy](https://encypher.com/privacy) for details.

Install registration, hourly status reports and daily reader-check totals are on by default. Turn them off under **Encypher > Advanced** or through the `encypher_reporting_enabled` filter without disconnecting. Status reports include install ID, site address/name, Encypher account and WordPress administrator emails when present, organization, Encypher admin-screen URL, environment type, WordPress/plugin versions, connection/setup milestones, the number of signed posts and a coarse funnel bucket. Reader totals contain counts per result for today and yesterday, with no post, URL or individual reader detail. Opt-out also stops status-sync runtime configuration, plugin alerts, automatic credential-expiry adoption and domain-proof verification retries. Signing, connection and credential checks, credential renewal, account/capability refresh and pulling queued remote actions such as retractions continue. Reconnection and credential rotation preserve a saved opt-out. Support requests require user submission, with separate unchecked diagnostic consent.

= Are error logs automatically sent to Encypher? =

No. Error history stays local. **Report this issue** selects an error without sending it. **Include redacted technical diagnostics** starts unchecked; opting in shows the exact snapshot that will accompany your request. It includes versions, installation/connection identifiers, signing and deployment state, queue/scan counts, and bounded error codes, correlation references and times. It excludes raw error messages, article titles/content and credentials. These diagnostics are installation-linked, not anonymous. Install/status reporting and aggregate reader counts are separate controls under Advanced.

The support card remains visible when disconnected, with dashboard support and **wp-support@encypher.com** as fallbacks. The tab restores drafts after reload for up to 48 hours. An unconfirmed send keeps its reference and snapshot for retries; a saved ticket clears the draft. Browser storage restrictions can limit restoration to the current page. A saved ticket does not guarantee an email reached an inbox. Detailed diagnostic downloads stay on your device unless you share them.

= Are my signed articles listed publicly? =

By default, yes. When an article is signed, Encypher lists it in a public registry that readers, search engines and AI platforms can look up, which is how a claim about your article can be checked without visiting your site. The registry keeps a hash of the article, its address, its publication time, its AI or human declaration and a signed record, not the article text. Turn **List signed articles in the public Encypher registry** off on the Advanced screen to keep signing while leaving new articles out of that list, for example before you sign paywalled articles. Articles already listed stay listed. The Status screen states this choice, and how signed images are served, before you connect.

= Can I turn off update checks? =

Yes. Copies installed from encypher.com ask the Encypher release host about new versions. To stop that, add this line to `wp-config.php`:

`define( 'ENCYPHER_PROVENANCE_DISABLE_UPDATE_CHECKS', true );`

Code can do the same with `add_filter( 'encypher_provenance_update_checks', '__return_false' );`. An update WordPress already found may still show until WordPress refreshes its list. Builds for WordPress VIP and other managed hosts, and copies from WordPress.org, never use the Encypher update host.

= What are the Encypher messages at the top of the Encypher screens? =

Encypher can send short messages to the administrators of connected sites, for example about a service change or a plugin update that needs your attention. They arrive with the hourly status check, show on the Encypher screens to users who manage Encypher settings, and urgent ones also show on the WordPress Dashboard and Plugins screens. Most can be dismissed, per user, and an edited message shows again. Nothing about reading or dismissing them is sent back. These messages, and any sentence Encypher sets for a locked feature, arrive in English and are not translated.

== Screenshots ==

1. Status screen with your plan, connection and content coverage
2. Settings screen with what Encypher signs, and when
3. Reader experience screen previewing every reader popup
4. Gutenberg sidebar showing signing status
5. Reader dialog with the signed record and a current check

== Changelog ==

= 2.6.8 =

* Publish two public ZIPs with checksums: Standard WordPress for installation through WP Admin, and WordPress VIP / managed deployments for host or Git deployment. Stable filenames are encypher-provenance-wordpress.zip and encypher-provenance-managed.zip.
* No runtime, dependency, update-feed or configuration change from 2.6.7, and no migration. The 2.6.7 load-once guard, signing, verification and managed configuration behavior are unchanged.

= 2.6.7 =

* Define VIP_ENCYPHER_PROVENANCE_LOADED before other plugin constants or class loading, and return immediately when it is already defined. A site-installed copy and the VIP bundled copy can coexist without declaring the plugin classes twice.
* Keep the existing signing, verification and deployment configuration behavior. Publication does not establish VIP acceptance or production deployment.

= 2.6.6 =

* Upgrade the VIP handoff manifest to version 2. VIP derives VIP_ENCYPHER_PROVENANCE_CONFIG from the integration slug; its configuration form requires only the API key and organization ID. The production API endpoint remains the default.
* Keep browser activation redirects out of WP-CLI so plugin commands that load the admin context complete instead of exiting before doing their work.
* Remove the completed publication-outcome migration marker during uninstall.
* Preserve the existing public-media consent and reader verification behavior. This is a managed acceptance build, not evidence of VIP rollout approval.

= 2.6.5 =

* Restore editor public-page checks and manual queue recovery, with current-editor media authorization and unchanged public delivery-proof checks.
* Show paused or busy signing without claiming completion; refresh the RC queue script and admit durable legacy jobs without the retired index or overwriting concurrent claims. Cron hints alone cannot authorize signing.
* Recognize real C2PA UUID-carried video, audio and HEIF/AVIF manifests.
* Restrict administrative background writes and Abilities, remove unprivileged Terms refreshes, use the WordPress HTTP API for every prepared-signing request, and collect owned abandoned native assemblies.
* Refuse unsupported caller-supplied rights overrides while retaining the site's supported rights controls.
* Persist credential-free settings migrations after authentication is available; keep actor supersession from failing protected publication.
* Keep reconnects and renewed credentials working during concurrent admin requests, with atomic endpoint/security binding, stale-clear protection and retained Multisite operations credentials.
* Keep a live signing worker's claim during Retry or reconnect, including racing claims; recover unclaimed and expired work without admitting a duplicate worker.
* Require permission to edit the specific post before a save changes its queued signing actor. Keep authorized actor-version fencing without resetting job identity or scheduling.
* Queue media work outside synchronous signing, continue bounded attachment passes and back off repeated actor hand-backs. Long untracked editor checks resume in bounded page batches.
* Resolve prepared child generations into parent evidence references; retry child contention and source changes without false completion or abandoned protected holds.
* Isolate private media staging by effective uid, extract hints from the validated late BMFF carrier and commit real WordPress authorization, verification, Abilities and HTTP-policy regressions.
* Fix Posts-list search and bulk actions by replacing nested registry Retry forms with per-post nonce-protected links.
* Add an administrator-only **Allow public media checks** choice, off by default including on managed/VIP sites. It gates reader caches, queue admission, workers, asset fetches and verifier transfers independently of badge visibility and private-upload consent.
* Disclose complete signed manifest stores, including any embedded thumbnails/previews, at https://api.encypher.com/api/v1/public/verify/local, and the published-file fallback at https://api.encypher.com/api/v1/public/verify/media (maximum 4 MiB), including fallback after HTTP 413. Do not strip signed assertions or retry service failures with a larger upload.
* Cache deterministic media failures for one hour without Retry, but use five minutes and retain retry eligibility for transient delivery or verifier failures. Preserve reader privacy and consent-withdrawal regressions. This implementation does not establish managed-platform rollout approval.
* Adopt Evidence first for reader dialogs: show signer and signing time beneath the result, open Verification details by default and keep media format and raw evidence in closed Technical details.
* Use consistent reader typography, 16px disclosure insets, readable history labels and 44px control targets. An unavailable check uses a neutral mark rather than a red failure.

= 2.6.4 =

* Standalone source handoff with consolidated tooling, portable consumer fixtures and three channel artifacts bound to source inventories.
* Reporting disclosure includes signed-post counts and the status-sync functions stopped by opt-out. Support diagnostic consent remains separate.
* Reader previews use nonce-aware core inline scripts on WordPress 6.0 as well as current WordPress, without relaxing the offline Content Security Policy or changing another screen's resource queue.
* Attachment signing-state changes now retire cached reader eligibility as well as reader payloads, removing obsolete media marks immediately.
* Status coverage counts and the Posts list coverage filters come from one rebuildable record per post, repaired in small background steps. Counts that are incomplete or cannot be read are shown as unknown, never as zero.
* Archive signing with images inspects at most 20 images per pass across whole articles and still checks every original file byte for byte, so image-heavy archives can take more passes.
* Signing requests that include custom assertions are refused before anything is sent to Encypher.
* Brand SVGs retain their attribution and appearance with metadata accepted by VIP's SVG scanner.
* VIP review remediation covers publication/attachment ownership, bounded media parsing, archive recovery and editor state. Human VIP acceptance and live backend rollout remain separate gates.
* Nested saves by indexers no longer strand a scheduled or direct publication without a visible, recoverable signing hold.
* Shutdown coverage refreshes use a short request-time deadline and leave unfinished work to background repair.
* Documented the limit of recorded media marks when files are overwritten outside WordPress; no automatic background integrity scanner is added.

= 2.6.3 =

* Administrators can pause all new manual and automatic signing under Settings, without deactivating the plugin or disconnecting the site. Existing signatures and protected publication holds remain intact; eligible queued work resumes when signing is enabled again.
* Support reports can include a selected local issue and an explicitly consented diagnostic preview. Drafts survive reloads in the same tab; retries retain the original reference and snapshot. Disconnected sites retain dashboard and wp-support@encypher.com fallbacks. The matching API/dashboard release adds bounded notification recovery and operator ownership.
* Managed and VIP installations read connection credentials from VIP_ENCYPHER_PROVENANCE_CONFIG. Missing or invalid configuration disables signing and shows an administrator notice; stored credentials are not used as a fallback.
* Advanced settings can turn off install/status reports and aggregate reader totals without disconnecting the site.
* Media verification and upload inspection run in background jobs. Private staging, bounded cleanup, fresh source checks and stronger plugin leases protect media replacement.
* Fixed signing identity cleanup, featured-image reuse, rollback retention, schema repair, retracted coverage, publication outcome storage, REST bypass reasons and scheduled-publication behavior.
* Minimum PHP version is 8.2. The source handoff includes PHPUnit, Playwright, the VIP manifest and the WordPress/PHP compatibility matrix.
* Encypher can send short messages to the administrators of connected sites, targeted by account, site, plugin version, plan or environment.
* Encypher can adjust a few limits without a plugin update, inside fixed bounds: how long a reader's check result is reused, how many uncached reader checks run per minute, the per-visitor check limit, how often a public-page check is retried, and how often the site refreshes what your account includes.
* "Refresh status" in the Encypher dashboard now refreshes what your account includes on the site, and the site reports back in the same hour.
* If Encypher stops accepting this site's connection, the Status screen asks you to reconnect, signing waits instead of failing, and readers can still check articles.
* One watermarking control covers the media types included in the account. It is off by default. Turning it on consents to sending those complete files to Encypher for watermarking and signing; the returned files replace the local files. Earlier watermark settings require fresh consent.
* After that first consented encode, changing a marked image, audio file or video's declarations re-signs it without uploading it or adding another watermark. If Encypher no longer has matching continuity proof, the file is left unchanged.
* Rich articles now finish each media item as its own signed generation before the article refers to it. A media item is never silently omitted and is never uploaded as an automatic fallback.
* A reader check answer from a newer Encypher service that this version cannot fully read shows that the signature is valid, without claiming more.
* New: turn off Encypher update checks with `ENCYPHER_PROVENANCE_DISABLE_UPDATE_CHECKS` or the `encypher_provenance_update_checks` filter.

= 2.6.2 =

* A media file's own caption, credit, copyright notice and keywords can be signed with it, with a record of where each value came from. The setting is under **Images and media**, on by default, and needs the CAWG metadata entitlement. A caption an editor changed is signed as the publisher's own statement.
* When Encypher cannot answer the public-page check, for example while it is rate limited, the check is retried automatically and the article is never marked as failed. A later successful check clears an earlier public-page failure.
* The public-page check is also retried when the site's own page could not be fetched (a timeout, or a 429, 502, 503 or 504 answer). A missing page still fails it.
* Reader checks on a connected site carry the site's credential, so they count against your organization's own Encypher capacity rather than a limit shared by every site behind your host's outbound address. Reader checks are never billed.
* A reader's check result is reused for one hour for the same signed text or image file. An edit or re-sign is checked fresh, and a retraction you record still shows at once.
* Reader check totals per outcome, including answers from the cache, are sent to Encypher with the hourly sync.
* The diagnostic log writes only when `ENCYPHER_PROVENANCE_DEBUG` is defined as true, not whenever `WP_DEBUG` is on.
* A registry entry for a domain your Encypher account has not verified stops retrying and tells you to verify the domain.
* The answer to the deactivation survey now reaches Encypher.
* "Use organization default" applies the rights profile set in your Encypher dashboard to every article, block, image and file with no rights choice of its own. Rights terms an earlier version stored on the site itself are no longer used: set organization rights in the dashboard.

= 2.6.1 =

Changes from the WordPress VIP review of 2.6.0:
* Readers get your rendered page. Shortcodes, embeds, dynamic blocks, ads and paywall truncation are kept; the signature is placed on the words you signed, and nothing else is marked. A view that does not carry the whole signed article, such as a paywalled one, is served as rendered with no marks and no check control.
* Each page of an article split with a page break carries the marks for its own sentences, and its check answers for that passage: "This passage matches the signed article". A page break in the middle of a sentence, or an article signed with one whole-document record, leaves its pages unmarked.
* Signing covers the article as a reader sees it: blocks, wpautop, smart punctuation, captions, galleries and the shortcodes you list under "Shortcodes to sign". Embeds, dynamic blocks and other shortcodes stay on the page unsigned.
* Signing never writes to post_content. It no longer moves the modified date, creates revisions, or removes the invisible characters in your emoji.
* When a plugin changes what an article says, the article is marked as updated since signed and re-signed once a day at most. The Advanced screen turns this off.
* Checking for those changes runs in the background, never in a reader's page view: at most 240 articles an hour, from a queue of at most 100. Site Health says when the queue was full.
* Signing keeps every resized copy of an image.
* Image signing works on the WordPress VIP Files Service.
* The editor adds block identities only to the blocks Encypher signs, never inside synced patterns or previews, and its sidebar and block controls load only in the post editor for users who can edit that post. Saving in the site editor or a synced pattern keeps the block identities, rights and editorial details already stored.
* Signed articles are queued for the public registry again.
* A connected site renews its credential before the 90 days run out, the Status screen shows when the connection expires, and reconnecting at the same address works.
* First-run setup: the Status button reads **Connect Encypher**, and **New to Encypher? Create a free account** takes a newsroom with no account to sign-up with its connection code kept. While you approve, the screen keeps a link to the approval page, and an expired code is replaced with one click.
* Before you connect, Status says that signed images are served at original size and that signed articles are listed in the public registry, with a link to each setting.
* An Author or Contributor on a site that is not connected is told to ask an administrator, with no link to a screen they cannot open. The editor says once that the article will publish unsigned.
* Settings groups featured images and the two media consents under **Images and media**, and the role and desk limits under **Wait for signing before publishing**. For administrators the Terms-page notice is now a section of Advanced; Editors, who cannot open Advanced, keep a notice-only screen at the same address as before.

= 2.6.0 =

Join in one minute:
* The plan card says "Join the Publisher Program. Free for publishers." with one Join button. It shows "Accept the Program Terms" when the terms changed, and "Rejoin" for a membership that ended. The old application states and the "Renew your membership" link are gone.
* Your site proves it is yours automatically after you connect. The plugin serves the proof file Encypher asks for and retries the check on its own, so there is nothing to upload.
* Sites that use www can now connect.
* A new Terms-page notice screen (Encypher > Terms-page notice) adds the AI-use notice to your Terms page, or creates a Terms page for you. It replaces its own block when the notice changes, never duplicates it, and can add a footer menu link.
* The plugin sends your logo (or site icon) and Terms page address to Encypher so your join screen is filled in.

Publisher Program:
* Your plan card sits first on the Status screen. It shows your Program status (join, member, paused, or ended), who signs your content, the benefits you have unlocked, and one clear next step.
* Members get these at no cost: bulk archive signing and bulk retries, usage rights on individual text blocks, advanced signing options, and your organization's verified name on signatures (CAWG identity).
* When a membership stops, the card names the reason Encypher gave (expired, suspended, left, or a domain that is no longer verified) and the one step that fixes it.
* A site whose credential is not linked to an Encypher account connects one before it can join.
* Locked paid controls name the way to unlock them, using the route Encypher reports for each one: included with the free Publisher Program, available as a paid add-on with a Buy or Subscribe link depending on how Encypher sells it, or a conversation with Encypher. The plugin never guesses a price or a purchase address.
* Your own logo on reader popups is a paid add-on, not a Publisher Program benefit. The Reader experience screen says so.
* When your signatures carry your organization's verified name, the plugin no longer turns sentence-level fragment pointers on by default, because a signature cannot carry both.

Archive signing:
* A new Archive signing screen signs what you have already published. Choose everything, or a date range, pick the content types and categories, and say whether to include the images in those articles.
* Before you start, the screen counts the articles and images in your choice and says how long it should take at your current pace.
* Publisher Program members sign their archive at no extra cost, on an archive allowance kept separate from the monthly signing allowance used for new articles.
* The Accelerated Archive Pass is for publishers who want their archive done sooner. It is bought once, not subscribed to: the Standard pass covers up to 2,000,000 archive signatures and the Large pass up to 20,000,000, each with priority archive capacity for 90 days. The screen recommends the size your own selection needs, shows what is left on a pass you hold and the day it ends, and goes back to the standard pace when the pass is used up or over.
* One run per site, resumable. Start, pause, resume or cancel it; it works from the newest article backwards and picks up exactly where it stopped.
* Pause and Cancel take hold as soon as the batch already under way finishes, and the screen says so while it does. Whatever that batch had already sent for signing is counted, so nothing is signed twice and nothing goes unreported.
* Progress shows signed, waiting, remaining and failed counts with a finish estimate. Anything that did not sign is listed with a Retry button and a CSV download.
* If the archive allowance runs out, the screen says so and names the date it resets. Publishing is unaffected and the run carries on by itself.
* Past runs are listed with the scope they used, including runs started with WP-CLI.
* The one-time signed export moved to the Advanced screen, where you find an article by searching its headline.

Reader experience:
* A new Reader experience screen previews every reader popup, rendered by the same code readers see, at desktop and phone width: article verified, verified with an AI disclosure, usage rights, content changed since signing, an update you have not signed yet, an article you retracted, valid but untrusted credential, a check that could not run, not signed, section checks, and image, audio and video dialogs.
* Changing a reader setting, such as popup position, the AI label, or your branding, updates the preview at once.
* In the editor, "Preview what readers see" opens the reader popup for the current draft without saving or signing it.
* Articles you declare as AI generated or AI assisted can carry a visible AI disclosure label. The label comes from the declaration you published.
* Popup placement is a setting with four choices: below the article, above the article text, below the title, or floating at the foot of the article.
* Below the title puts the About this article control straight under the headline, above the byline and the main image. Above the article text puts it under the byline and the main image, right before the first paragraph, which is where a theme starts the article. Both work on block themes and classic themes, and they appear on the article page only, never in menus, widgets, feeds or the REST API.
* Every placement, including the floating one, now stays inside the article's own content column, so the control lines up with the article text instead of running to the edge of the window.
* The Reader experience screen opens as collapsible sections. Only the first is open, and a section's previews are built when you open it, so the screen loads quickly and no longer scrolls on its own. The sections you leave open are remembered in your browser.
* A password-protected article carries no reader control in any placement, before or after a reader enters the password, because the public check answers 404 for it either way.
* A preview that cannot be built says so on its card and offers Retry, instead of leaving an empty frame with no explanation.
* Every preview card has a Pop out control. It opens the same preview, full size and usable, in a large window, at desktop or phone width, and closes with the button, Escape or a click outside it.
* The previews lay the sample article out the way a theme does, with a headline, a byline and a main image, so each placement shows where the control really lands and every one of them sits inside the article column.
* Clicking About this article in a preview now shows the sample result. It used to say "Could not check right now" on the placement cards. No preview ever contacts Encypher or runs a check.
* The preview gallery shows one card per screen a reader can read. "Could not check right now", "Verification failed" and "No verification record" are one card each, with a Cause list: pick a cause, such as an outage, a rate limit, a file that is too large or an article this site never signed, and the card previews the sentence a reader gets for it and whether Try again appears. The list works in the pop-out too.
* Readers are told exactly one of eight things about an article: it matches the signed version; it matches but the signing credential was not accepted; the passage checked matches the signed article; it does not match the signed version; it was updated after it was signed; the publisher retracted it; the check could not run right now; or there is no verification record.
* An article you retract now reads "Retracted by the publisher". It used to read "verification failed" or "the signing credential has been revoked", which told readers something untrue about your credential and about the article.
* A revoked signing credential still reads as a revoked credential, and never marks an article retracted.
* An update you have published but not signed yet reads as publishing order, in a neutral tone, and is no longer grouped with check failures.
* A check that cannot run, because of an outage or a rate limit, reads "Could not check right now" and offers Retry. It never claims the article has no record.
* Your site learns about a retraction within the next successful hourly check, and records it only after checking the article with its own credential.
* The link to an article's public record works on a site that uses plain permalinks, which is the WordPress default. It used to open the blog home page instead of the record. Links already saved or published in the /c2pa-verify/ form keep working.
* Signed images are served from the original file by default. WordPress normally serves a resized copy, such as photo-1024x189.png, and a resized copy carries no signature, so a reader who downloaded the image from your page got "no provenance" for an image you had signed. The same setting now also keeps the Jetpack Image CDN (Site Accelerator), EWWW Easy IO and Optimole from serving a resized copy of a signed image. The cost is bandwidth: signed images are served at full size, with no smaller responsive sizes. Turn it off on the Advanced screen if your image pipeline signs resized copies, or if bandwidth matters more.
* The public record page can now show the full C2PA manifest. Open "Technical details", then "Full C2PA manifest", and the page fetches the decoded manifest and shows it as formatted JSON, with a link to download it as a file. Nothing is fetched until you open the section. A very long manifest is shown in part, with the whole of it in the download, and a manifest above 2 MB is not served to the page at all. If the fetch fails, the section says so in one line and offers Try again.

Status screen:
* Your account details and your outstanding work are now two separate blocks. Workspace, site, plan, account authorization, API connection and reader checks sit in a connection block that only turns red or amber when the connection or the account link is the thing to fix.
* When published articles need attention, the headline counts them ("4 published articles need attention") and the card lists up to five by name. Each one links to its editor and says in one sentence what went wrong. An article Encypher refused for a reason another attempt cannot change says what does fix it and offers no Retry; an article whose signature you withdrew says so and offers nothing; everything else has its own Retry signing button. When there are more than the card lists, a link per content type, such as "Posts (6)", opens the filtered list.
* The main button matches the headline: retry the articles the card lists, review background work when the signing queue has stopped, or open the recovery steps. When more than one thing is wrong they are ordered by what has to happen first. The button only ever claims what is on the screen: it counts the listed articles it can actually act on ("Retry these 4 articles"), it is not shown when none of them can be, and when the extra articles are spread across content types the per-type links come first instead.
* The number on the Status screen and the number of rows in the Posts list it links to are the same number: the screen runs the same filter, over published content, for "Needs attention", "Signing queued", "Edited since signing" and "Not yet signed". Those counts, the named articles and the links are stored in one local snapshot together with the rest of the coverage card, rebuilt whenever signing status changes and at most two minutes old; the card says how old it is. The Posts list is always live, so it can be up to that much ahead. The percentage counts each article once, which is why it can differ from adding the state counts up: an article can be in both "Signing queued" and "Needs attention", and both lists show it.
* A refusal no retry can change, such as an article longer than your plan's signing service accepts, says what does fix it and shows no Retry button anywhere: the Status card, the recovery list, the Posts row action and the editor box agree, and the signing request itself is refused rather than spending another signature, however it was started. Shorten or edit the article, or restore an earlier revision, and signing it is allowed again, because the refusal was about the version Encypher saw. A spent monthly allowance keeps its Retry, with the action that raises the allowance beside it. A failure your site stopped retrying on its own can still be retried by hand.
* Items published before you connected Encypher are no longer reported as "Signing in progress" with nothing in progress. They are counted and named as not signed yet, with the reason, and offered bulk signing or Archive signing.

Publishing reliability:
* Publishing no longer waits on Encypher. By default an article goes live first and is signed when signing is available.
* A site can still choose to hold an article until it is signed. While that hold is on, an administrator can use "Publish without signing" to release an urgent article, and the action is recorded.
* If Encypher is unreachable when you publish, the plugin signs the article automatically once the service returns.
* The credit, source, rights and AI declarations you set are signed with the article you saved, so a first publish carries the right declaration instead of waiting for a later edit.
* Connecting an existing account now completes on the same screen, with no reload.
* An article the plugin is already signing again no longer reads as failed. When Encypher is busy, or cannot check your credential for a moment, the queued article stays in the signing queue and is signed as soon as Encypher answers, and it now says it is signing instead of saying it needs your attention. Anything that really needs you still says so: an article that cannot be signed, one that waited out its whole retry window, and an article you signed by hand that did not go through, all tell you and offer Retry.
* A quotation from a long article can now be checked. Articles past the pointer limit are signed sentence by sentence instead of with one record at the end of the article, up to the length Encypher supports; above that, the whole-article record is used and the plugin records which one was applied.
* Encypher no longer signs an article again when nothing about it changed, so a repeat send costs nothing and is not metered. One exception applies once: an article signed before this release is signed and metered one more time on its next marked republish, and reuses its signature from then on.
* An image, gallery, cover, media and text, audio or video block that carries a style, such as a duotone filter, rounded corners or custom spacing, is signed with the article. These blocks were skipped, and the article still recorded its media coverage as complete, so a published post could claim full coverage while an unsigned image sat in it. Media inside group and columns layouts is found too, and a File block download stays listed as out of scope rather than disappearing from the record.
* What to expect on existing articles: an article you signed before this release that contains a styled image now shows incomplete media coverage, because that image was never signed. Saving the article signs the image and clears the warning.
* An image signed as part of an article is no longer reported as having failed. Saving a post could sign its image correctly and then record the article as "media signing failed" and mark the image as needing attention, which left a correctly signed image with no reader mark and no way to check it. If you have an image in that state, use Retry signing on it in the Media Library, then save the article again to clear its media warning.
* The space before and after a link, bold or italic word is kept. When an article was signed, the plugin wrote the signed text back into your HTML and deleted the space that sat next to an inline tag, so readers saw "inference inside the process" as "inferenceinside the process" and the article then failed its own check with "changed after signing". Every article with a link, bold or italic in the middle of a sentence was affected.
* What to expect on existing articles: the plugin keeps the signer's own text, so an article signed by an earlier release is repaired by itself the next time it is served or checked. Nothing to do, and no re-signing. An article whose text can no longer be matched to its signature is served without provenance markers rather than with altered text, and it reads as needing to be signed again.

Privacy and data:
* Sites upgrading from an earlier version re-confirm consent before complete media files can be sent to Encypher. Consent to send files during a media scan is now separate from consent to send files while signing.
* A personal data exporter and eraser cover the records held against an account. Erasure removes the account reference and free text but keeps the tamper-evident publication record as evidence.
* Uninstalling removes the plugin's options, credentials, scheduled work, and tables. The signed records on your posts are kept unless you opt in to remove them.
* Site credentials are stored outside the settings WordPress loads on every request.
* Install/status reporting includes the install identifier, site address and name, account and WordPress administrator email when present, and organization. The connect screen lists the disclosed connection fields before approval. Reporting is on by default and can now be disabled in Advanced settings without disconnecting; see the current Privacy Policy section for the full payload and opt-out consequences.
* The suggested privacy policy text now lists every outbound flow and everything kept on your site, ready to copy into your own policy.
* Your signed articles are listed in the public Encypher registry by default. Turn the listing off on the Advanced screen to keep signing while leaving new articles out of the list.

Performance at scale:
* Measured on a seeded 50,000-post, 10,000-attachment site: the admin content coverage view now loads in about 0.37 seconds instead of about 8.8 seconds, using 8 queries in place of more than 50,000.
* The signed-article count is a single aggregate query that does not grow with the size of the site.
* Warm reader checks and editor status polling make no outbound requests. On WordPress VIP, reader checks record their counts in the object cache, so reader traffic never becomes a database write storm.

Operations:
* Encypher actions are checked through their own capabilities (manage settings, manage the reader experience, release an unsigned article), so a newsroom can hand these screens to a desk role. The `encypher_provenance_capability_map` filter remaps them.
* New `wp encypher` commands cover status, archive backfill, retry, single-article verify, and multisite network status and attach.
* On WordPress VIP, media writes go through the VIP stream wrapper.

Removed:
* Advertising layouts and seller enrollment, with all their public wiring. Existing publisher content and stored data are not deleted.
* The all-format conformance forwarder route, the public extract route, and the unused outbound error webhook.
* The local most-checked and external-referrer counters.
* "Start without an account" and the unverified-email workspace claim. Every site now signs through a real Encypher account. A site still carrying an accountless credential keeps verifying what it already signed, shows one action, "Connect your Encypher account", and holds its queued signing until an account is connected; nothing is dropped.

= 2.5.13 =
* Changed: canonical public text and media verification. Site Health submits the exact signed article text, and verification keeps the full public provenance report.
* Security: production bearer requests use approved Encypher origins, endpoint changes clear the prior credential, cross-origin redirects lose authorization, and legacy copied multisite secrets fail closed. Network preparation no longer copies the primary organization bearer into delegated subsites.

= 2.5.12 =
* Added: site-bound device-code connection, durable media batches, signing watchdog retries, diagnostic bundles, and an organization-controlled audited unprotected-publish action.
* Changed: attachment status now comes from one projection across media, REST, delivery, coverage, and batch surfaces; trusted signer identity requires API and post-write verifier agreement.
* Fixed: WordPress VIP now purges both canonical and exact-original URLs, avoids frontend file hashing, preserves responsive output unless original-only mode is enabled, and covers classic, picture, lazy-loaded, audio, and video theme markup.
* Fixed: all account tiers and disconnected sites can inspect recent failures and retry eligible signing or public-delivery work.
* Fixed: signer identity consensus compares public IDs only for verified customer attribution, retains non-attributing platform signers when the trusted leaf matches, the watchdog uses a bounded durable index, device codes require site preview and explicit approval, media batches are owner-scoped and expire, and standalone media begins with the standards-valid c2pa.opened action.

= 2.5.11 =
* Fixed: plugin activation now loads the all-format forwarder before constructing it.
* Fixed: clean demo bootstraps install the checked-out plugin source before activation.

= 2.5.10 =
* Changed: protected publishing remains on after Encypher connects, while plugin activation alone no longer holds publication before a credential exists.
* Changed: local hash signing now defaults on for every account and remains enforced by the server-owned capability projection.
* Confirmed: clickable provenance info marks on media remain enabled by default.

= 2.5.9 =
* Changed: one plugin now reads a versioned, server-owned WordPress capability projection resolved from the Encypher plan, staff-managed organization overrides, and active add-ons.
* Security: local tier strings, feature flags, add-on IDs, and saved Enterprise settings cannot enable paid WordPress behavior. Invalid, stale, or organization-mismatched projections fail closed.
* Changed: local hash signing now defaults off and can be enabled only when Encypher grants the account capability.

= 2.5.8 =
* Added: fail-closed protected publishing is on by default. New content stays non-public until its exact signed generation commits, and updates keep the prior signed generation live until replacement signing succeeds.
* Added: publication receipts, registry delivery state, and signed-generation history in WordPress, including exact-generation retry and cancellation controls.
* Added: an Encypher pre-publish summary, persistent post-publish outcomes, public editorial metadata and source/AI declarations, and canonical status across the editor, lists, coverage, and recovery surfaces.
* Fixed: rich Gutenberg posts with images embed and verify completely; edited generations preserve their ancestry and cannot report success for stale or partially written artifacts.
* Fixed: reader verdicts, media trust labels, verification counters, queue recovery, and media-scan arithmetic now fail closed without contradictory success states.
* Changed: reader and attachment details show signer, trust reason, actions, ingredients, rights, and generation history in plain language, with technical JSON kept as an optional disclosure.

= 2.5.7 =
* Fixed: prepared local media signing now binds opened and edited actions to the source asset, matching multipart signing and producing valid C2PA action history.

= 2.5.5 =
* Changed: local media hashing, image signing, and reader media badges are enabled by default on new installs. Unsupported hash-mode media falls back to full-file signing only when Full media uploads remains enabled.
* Fixed: Setup and Health no longer reports background signing as disabled merely because DISABLE_WP_CRON is set; it reports an issue only when queued work is actually stalled.

= 2.5.4 =
* Rights inventory identity: every production WordPress sign carries a stable install/post logical asset, a persisted generation operation key, and canonical WordPress source metadata so retries remain idempotent and intentional re-signs become distinct inventory generations.
* WordPress remains a thin publisher client: rights policy, inventory browsing, deal acceptance, verification policy, and clearance receipt issuance stay in the Encypher dashboard and API.

= 2.5.3 =
* Hash-mode media signing: plan, prepare, and finalize media provenance through hash-mode capabilities without uploading originals (planner, writer, block extractor, media library UI).

= 2.5.1 =
* Added: direct installs now use WordPress core's Update URI API to discover Encypher releases. WordPress and the site administrator remain in control of manual and automatic installation.
* Added: a managed-host package excludes the Encypher update provider and disables Update URI for WordPress VIP and other Git-managed environments. The WordPress.org package also excludes the provider and leaves updates to WordPress.org.
* Fixed: the release manifest now keeps its package URL on the same apex trust origin pinned by v2.5.0, restoring fail-closed updates for existing direct installs.

= 2.5.0 =
* Added: a single Setup and Health cockpit replaces the multi-page control plane. Connect this site once, then publish normally.
* Added: secure accountless activation through ProvisionV2. "Start without an account" verifies control of this exact site over HTTPS and stores a sealed, site-scoped credential, so no Encypher account or admin email is required.
* Changed: settings are reduced to seven WordPress-local behaviors. Organization policy such as rights, tiers, and reporting is managed from the Encypher dashboard.
* Fixed: saving settings no longer drops a claimed workspace or install identity. The merge-based sanitizer preserves stored account, site, and claim state on every save (a 2.4.4 settings save could previously revert a claimed workspace).
* Removed: the email magic-link connect flow. Connect an existing account through dashboard OAuth, or paste an API key.
* Added: the Content coverage card reports local protected, needs attention, and not yet signed counts, plus a public verification count for the last 30 days.
* Added: contextual links to the Encypher dashboard for analytics, license templates, and organization management.
* Added: tier-neutral reader badges, Classic Editor parity, and a native post list provenance column, filter, and bulk sign action.
* Added: retroactive media library scan. Scan existing uploads for embedded C2PA provenance from Setup and Health; detection is local only, batched in the background, and free. Offloaded or missing files are skipped and counted.
* Added: a Media coverage line and a Media Library provenance filter (carries provenance, no provenance, not yet scanned) that share predicates so the count and the filter always agree.
* Added: richer attachment provenance details (signer, format, detected date, validity, and an Inspect in Encypher dashboard link), and a distinct "Signed by you" state for assets you sign versus "Carries provenance" for third-party C2PA.
* Added: standalone media signing. A "Sign with Encypher" row action and native bulk action on the Media Library sign the original file and record the result on the attachment.
* Added: a per-asset license selector on attachment details, drawn from your Encypher account catalog, with per-block, then per-asset, then document, then site rights precedence at signing time.
* Added: editor image blocks note when their media already carries third-party provenance or was signed with Encypher, and the composite sign panel lists blocks whose media carries third-party provenance.
* Added: a verification sparkline on the coverage card and a media pipeline Site Health report (scan status, sign errors, offloaded skips).
* Added: optional reader-facing teardrop markers on signed images (off by default). When enabled, a small teardrop appears on unmodified signed-original images and opens the same verification dialog; a resized or transformed rendition is never marked verified. It is a pure client-side overlay, so the signed page markup is never changed.
* Added: enterprise whitelabeling of the reader surfaces. Set a brand logo (PNG, JPG, or WebP) to replace the Encypher mark on the badge and verification dialog, and optionally hide the "Powered by Encypher" link. Available on Enterprise plans; the logo and link are enforced at save, at render, and are never writable by non-entitled tiers.
* Added: the Content coverage card highlights your most verified content and counts external referrers (referring domain only), so you can see which posts readers verify and where those verifications come from.
* Added: an AI crawler call to action on the coverage card that links to CDN analytics when external verification traffic looks like automated crawlers.
* Added: a background queue stall detector. When WP-Cron is not firing on a quiet site, the cockpit's overall status and the media pipeline Site Health report explain the cause and system-cron remedy, and a "Process queue now" button drains a bounded batch of signing and media scan work immediately.
* Added: activation funnel telemetry on the periodic status sync, recording connection, first signed content, and workspace claim milestones so onboarding health is visible in your workspace.
* Added: a deactivation exit survey on the plugins screen with four one-click reasons and an optional note. Answering is optional and deactivation always proceeds immediately whether you answer, skip, or dismiss.
* Added: a suggested privacy policy section (Tools, Privacy) that lists what leaves your site and what stays local.
* Changed: verification counters are updated atomically and stored per day, so concurrent verifications never lose a count.
* Changed: reader verification icons match each image to its attachment by the WordPress image id first, hardening overlay placement on themes that rewrite image markup.
* Changed: saving per asset rights now requires the edit_others_posts capability, so only editors and above can change licensing on content they do not own.
* Changed: loading and signing indicators now use the canonical Encypher brand loader and mark from the company icon library.
* Changed: Setup and Health leads with one protection state, local value signals, grouped recovery actions, and responsive disclosures instead of repeating status across dense cards.
* Changed: the reader verification dialog uses plain language, hides raw manifest data, distinguishes trusted publishers from unverified claims, and offers an in-dialog retry when verification is unavailable.
* Security: attachment provenance fields are read-only through the media REST API, featured-image signing enforces attachment edit rights, and anonymous verification rejects non-public posts.
* Security: every API redirect target must pass the public HTTPS guard, cross-origin redirects lose credentials, and integrity-valid untrusted claims are labeled as unverified rather than attributed to Encypher.

= 2.4.4 =
* Added: one-click "Activate free protection" creates a free, site-scoped workspace after verifying control of this exact site over HTTPS. No Encypher account or admin email is required to start signing.
* Security: the site credential is delivered encrypted (libsodium sealed box) to a one-time key generated on your server and is never exposed in transit or logs. The retired email/domain auto-provision path is fully removed.
* Changed: an already-registered site now routes to authenticated sign-in instead of issuing a new key, and existing connected sites keep working unchanged.

= 2.4.3 =
* Changed: full WordPress VIP coding-standards compliance (all output escaped, prepared SQL, gated debug logging) with the ruleset enforced in CI
* Changed: the plugin package now ships only runtime files; badge verification results are cached and retried once before reporting failure
* Changed: minimum PHP version is now 8.0

= 2.4.2 =
* Added: the Document License picker is now a searchable dropdown loaded from your Encypher account - the standard templates plus any custom licenses your organization defines, available on every connected site without a plugin update
* Changed: license terms are resolved on Encypher's servers at signing time; the plugin no longer bundles license definitions, and existing per-post selections keep working unchanged

= 2.4.1 =
* Fixed: per-post rights templates (e.g. "No AI Use") now reach the signed manifest - previously only a site-level syndication flag survived and the AI training/inference/data-mining prohibitions were silently dropped from the signing request
* Changed: rights chosen per post or per block now also appear in Encypher's public rights registry, ODRL projection, and verify-time clearance, so AI crawlers see the exact terms your editors set

= 2.4.0 =
* Fixed: composite (media + text) signing works again for posts with clean media - a detection bug flagged every uploaded image, audio, and video file as already carrying C2PA provenance, which made all composite signing requests fail; media in your posts is now C2PA-signed as created works
* Added: the plugin package now includes the GPLv2 LICENSE file matching the license declared here
* Developer: new ENCYPHER_ALLOW_INSECURE_API_BASE wp-config constant for local development against a self-hosted Encypher API; has no effect unless explicitly defined

= 2.3.1 =
* Added: "Content source type" setting - declare how your content is made using the official IPTC vocabulary (e.g. "Digital creation" for human-authored newsroom content). Declaring a source type gives your manifests the stronger c2pa.created claim; when left unspecified, Encypher never guesses and records the truthful c2pa.opened under C2PA 2.4. AI-assisted content detected by the WordPress AI integration is always labeled as created using generative AI
* Changed: edit chains now record the prior version as a parentOf ingredient per C2PA 2.4, so third-party validators walk your provenance history correctly

= 2.3.0 =
* Added: rich re-signs now preserve the full provenance chain - previous version reference, C2PA action, document type, and IPTC digital source type are carried through composite (media + text) signing, including background bulk runs
* Added: unknown account tiers now keep your last known tier and show a dismissible admin notice instead of silently downgrading features to free
* Added: the local edit log now mirrors to Encypher's tamper-evident transparency log (org-scoped, idempotent); a compromised site database can no longer rewrite provenance history silently
* Removed: in-plugin billing display (payment method badge and add-on checkout) - these calls never worked and all billing management lives in the Encypher dashboard, which the plugin links to
* Fixed: the organization name shown in settings was always empty because the plugin read a field the API does not send
* Fixed: editing a post now completes signing reliably on every hosting stack (Apache mod_php included) - signing is offloaded to WP-Cron instead of a PHP shutdown hook that some hosts killed mid-run
* Security: hardened media signing authorization, self-hosted update package verification (SHA-256, fail-closed), SSRF protection on every outbound API call, rate limiting on public verification endpoints, and crash-safe signing write ordering

= 2.2.0 =
* Added: the plugin now shares your site's admin email with Encypher (on connect and on status sync) so we can notify you about security fixes and plugin updates. This is account contact metadata only; it does not change your account or how signing works.

= 2.1.0 =
* Added: automatic update notifications - the plugin now checks encypher.com for new releases and surfaces them in Dashboard > Updates with a native one-click "Update now" and a "View details" changelog, so direct-download installs no longer miss updates

= 2.0.3 =
* Fixed: verifying unsigned content no longer claims "Manifest found" - the badge modal now reports "No C2PA provenance markers were found" with sign-first guidance, and unsigned posts are no longer stamped with a verification_failed status
* Added: server-side background bulk signing - a WP-Cron queue processes archive runs without an open browser tab (crash-safe, resumable, pause/cancel); the in-tab mode remains available via the new "Run in background" toggle
* Added: Site Health check "Encypher provenance integrity" - fetches your latest signed post and verifies the served page against the API, detecting themes/plugins/output buffers that alter signed text
* Changed: media file writes go through the WordPress Filesystem API with read-back verification (WordPress VIP and managed-host compatible); direct writes only as a guarded fallback on plain hosts
* Changed: signed-text injection and the verification badge now render in a single final-priority content filter, so no third-party content filter can alter signed bytes after injection
* Fixed: signing failure records from admin and bulk flows now use the same canonical error shape as the editor flow

= 2.0.2 =
* Fixed: live-page byte integrity - signed text is now injected after wptexturize/wpautop (priority 12) so the served bytes are exactly the signed bytes; previously texturize rewrote apostrophes/quotes after injection, making DOM-level verifiers (Chrome extension) report "Invalid Signature" on micro-embedded content
* Fixed: the public provenance report no longer shows a false "Not Verified" for freshly signed content - it now performs a live verification when the cache is empty, and signed-but-unverifiable content gets a neutral "Signature Present" verdict instead of a negative one
* Fixed: provenance report readability - removed the partial dark-mode theme that painted dark-mode text colors over light backgrounds (unreadable in dark-mode browsers); the report now always renders its light branded design with higher-contrast verdict text
* Fixed: WordPress 6.9 compatibility for the Abilities API - encypher/sign and encypher/verify now register with the core signature (args array with execute/permission callbacks, input/output schemas, and a registered "encypher" ability category) and only on the wp_abilities_api_init action, eliminating the "called incorrectly" notices that broke wp-admin headers under WP_DEBUG
* Fixed: editing or reordering blocks after signing no longer risks serving the pre-edit signed snapshot on the public page - render-time marker injection now checks the provenance status and falls back to the live clean content until the post is re-signed
* Fixed: compound posts with audio, video, or media-text blocks no longer fail text embedding - visible captions and body copy from those blocks are now included in the signed text, so all HTML fragments match during embedding (previously up to 3 fragments per post could mismatch and trip the fail-closed gate)
* Fixed: the public /c2pa-verify/ report page no longer shows "Not Found" for valid content - the URL-encoded instance id is now decoded before lookup
* Fixed: signed media-rich posts now pass reader-side C2PA verification - the rich signing request forwards the embedded-manifest options (embed_c2pa) so compound posts carry the same verifiable text artifact as text-only posts
* Changed: the signed marker-bearing HTML is stored alongside the clean editor content for rich posts, keeping the editor copy clean while the published page carries verifiable markers

= 2.0.1 =
* Changed: all provenance state icons (editor status hero, header chip, settings connection status, media library indicators, verification report verdicts, AI provenance badge) now use versions of the Encypher seal logo - checkmark for signed/verified, question glyph for pending/unknown, X glyph for tampered/failed - instead of generic dashicons, emoji, and text characters
* Changed: signing and verifying animations now use the branded Encypher seal loading spinner and stay visible for a short minimum time so the progress is perceivable even on fast operations
* Removed: "Encypher powers this provenance workflow" banner from the Encypher Provenance editor sidebar panel
* Fixed: posts are no longer reported as signed when the C2PA text embedding step fails - the post now shows a "Signing failed" state (new embedding_failed status) instead of a false "Signed" badge
* Fixed: a crashed or timed-out signing run no longer leaves the editor stuck on "Signing" forever - the in-progress flag is now timestamped and automatically expires after 5 minutes
* Fixed: signing failures (invalid key, quota, API down) now surface live in the editor sidebar with the failure reason instead of only appearing as an admin notice after reload
* Fixed: coalition auto-enrollment now calls the correct API endpoint (/coalition/opt-in) - previously every enrollment attempt returned 404
* Fixed: email connect polling now detects expired secure links and stops after 15 minutes with a "Send a new link" option instead of polling forever
* Fixed: bulk signing progress is saved locally and can be resumed after a browser crash or page reload; transient network errors retry with backoff (honoring Retry-After) instead of cancelling the whole run
* Added: monthly signing quota is checked before signing starts, so free-tier publishers over the cap get an immediate, clear error instead of a silent failure
* Changed: free tier signing is no longer capped at 1,000 documents/month - signing is now unlimited for normal publishing use (fair-use guardrails apply)

= 1.3.1 =
* Fixed: connection health check no longer fails when Cloudflare or CDN returns 403 on probe endpoints - now falls through to next probe instead of aborting
* Fixed: invalid API key error now shows actionable guidance ("starts with ency_") instead of cryptic "Tier lookup failed with status 403"
* Fixed: email connect error now includes HTTP status code and backend detail instead of generic "Unable to start WordPress connect flow"
* Added: client-side API key format validation catches non-Encypher keys (ED25519, random strings) before server round-trip

= 1.3.0 =
* Fixed: CDN signing endpoints no longer return 500 errors (broken import)
* Fixed: quick-connect no longer saves invalid API keys silently

= 1.2.0 =
* Added WordPress/ai integration: auto-signs AI-generated content from all five WordPress/ai experiments (Title Generation, Excerpt Generation, Summarization, Review Notes, Alt Text) before it is committed to the post
* Added WordPress Abilities API support: registers `encypher/sign` and `encypher/verify` as first-class abilities callable by any plugin via `wp_get_ability()->execute()`
* Added "AI Content Provenance" Gutenberg sidebar panel with shield badge (green/yellow/red/grey) showing per-post AI provenance status and signed experiment list
* Added `GET encypher-provenance/v1/wordpress-ai-status` REST endpoint powering the new sidebar panel
* Added Coalition auto-enrollment: enabling the toggle in settings automatically enrolls the site in the Encypher Coalition via `/coalition/opt-in`
* Added WordPress/ai Integration settings section with enable toggle and Coalition auto-enroll toggle
* AI-signed experiment records are stored in post meta (`_encypher_wpai_experiments`) for audit trail and REST lookups

= 1.1.0 =
* Added email-based secure connect flow with automatic API key provisioning
* Added WordPress approval page flow for emailed connect links
* Added session polling and automatic connection completion in plugin settings
* Updated dashboard and plugin documentation for guided WordPress onboarding

= 1.0.0-beta =
* Public beta release for Encypher Provenance
* Settings UI streamlined: hard binding is always on and no longer configurable
* Added dashboard support contact section with direct email CTA
* Unified branded full-wordmark headers across Dashboard, Content, Settings, Analytics, Account, Bulk Sign, and Coalition pages
* Improved analytics cards/status presentation and coalition early-rollout placeholder experience

== Upgrade Notice ==

= 2.6.8 =
Distribution-only update. Choose the Standard WordPress ZIP if you install through WP Admin, or the WordPress VIP / managed deployments ZIP if your host or Git workflow deploys plugin code. Plugin behavior and settings are unchanged from 2.6.7; no migration is needed. Publication alone does not deploy it to VIP.

= 2.6.7 =
The VIP load-once guard prevents duplicate plugin initialization when site-installed and VIP bundled copies coexist. Existing deployment credentials and settings are unchanged. VIP must select and activate the reviewed version through its own workflow; publication alone does not deploy it.

= 2.6.6 =
Managed acceptance update for VIP manifest version 2, WP-CLI command completion and uninstall cleanup. Keep the existing API key and organization ID in host configuration. VIP must select and activate the new version through its own workflow; publication alone does not deploy it.

= 2.6.3 =
Encypher can now preserve one watermark while declarations change, compose rich articles from standalone media evidence, send short messages to Encypher screens, and adjust a few limits without a plugin update. This release requires the matching Encypher API and native signer contracts.

= 2.6.2 =
Reader checks use your organization's own Encypher capacity instead of a limit shared by every site behind your host, and "Use organization default" applies your dashboard rights profile.

= 2.6.1 =
Readers now receive your rendered page with the signature placed on it, and signing no longer writes to post_content. Articles signed by earlier versions keep verifying; any whose rendered text has changed are re-signed automatically, once.

= 2.6.0 =
This plugin needs the matching Encypher API release: connect against a deployment that includes the 2.6.0 server contracts (paired site-operations credential, Publisher Program projection, and the declaration vocabulary), or connection and signing will fail. For existing sites, your current hold-until-signed choice is preserved as an explicit setting, and publishing now goes live first by default. Signed images now serve the original file by default, so a reader who downloads one gets the signed file; pages with large signed images will send more bytes, and the Advanced screen turns it off. A site that already saved that box unchecked keeps its choice. Consent to send complete media files must be re-confirmed after upgrade before any full file leaves your server. One more thing to expect: an article signed before this release that contains a styled image now reports incomplete media coverage, because that image was never signed; saving the article signs it and the warning clears.

= 2.3.0 =
Provenance chains now survive edits on media-rich posts, signing completes reliably on all hosting stacks, and a security review hardened update verification and media authorization. Recommended for all users.

= 1.2.0 =
Adds WordPress/ai integration, WordPress Abilities API support, and Coalition auto-enrollment. No breaking changes. If you use the WordPress/ai plugin, enable the new integration toggle in Encypher > Settings to auto-sign AI-generated content.

= 1.1.0 =
This release adds secure email-based connection and automatic API key provisioning for WordPress installs while preserving manual API key setup for existing workspaces.

= 1.0.0-beta =
Public beta with polished admin UX and production-ready signing/verification defaults. Hard binding is enforced by default.

== Privacy Policy ==

Encypher Provenance registers a suggested privacy policy section under Tools, Privacy. It lists every outbound flow in the order a site owner meets them, and everything the plugin keeps only on this site. Copy it into your published policy and edit to fit.

Install registration, hourly status reports and daily reader-check totals are optional and on by default. Disable them under Encypher > Advanced or through `encypher_reporting_enabled` without disconnecting. Missing settings preserve the enabled default; only true, 1 and "1" explicitly enable reporting, including filtered values. Status reports send the install ID, site address/name, Encypher account and WordPress administrator emails when present, organization, Encypher admin-screen URL, environment type, WordPress/plugin versions, connection/setup milestones, the raw number of signed posts and a coarse funnel bucket. Reader totals report counts per result for today and yesterday, with no post, URL or individual reader detail.

Opt-out stops these reports and status-sync runtime configuration, plugin alerts, automatic credential-expiry adoption and domain-proof verification retries. Signing, connection and credential checks, credential renewal, account/capability refresh and pulling queued remote actions such as retractions continue; they do not restore the stopped sync functions. Reconnecting and rotating credentials preserve a saved opt-out. Support requests are sent only when a user submits one; optional diagnostics have separate, unchecked consent. Contact wp-support@encypher.com.

Sent to the Encypher API: the article title, excerpt, body text, author display name, article URL, and the credit, source, rights and AI declarations you choose to include; for media signing, the file structure and a digest by default, with private files sent for signing only under the corresponding complete-file consent; for each media file signed while "Sign each file's own caption, credit, copyright and keywords" is on and the account includes the CAWG metadata entitlement, the caption, credit, copyright notice and keywords WordPress read from the file at upload, and any caption an editor changed (when the complete file is sent, Encypher reads these fields from the file instead of the plugin sending them); media-scan uploads under their own separate consent; pre-publish candidate checks made with this site's own credential; reader text checks, made with this site's own credential when it is connected, that carry no reader IP, account, or identifier; reader media checks only after an administrator enables the separate, off-by-default Allow public media checks choice, sending fresh hashes and the complete signed manifest store (which can include thumbnail/preview pixels) to https://api.encypher.com/api/v1/public/verify/local, or up to 4 MiB of the published file to https://api.encypher.com/api/v1/public/verify/media for unsupported/inconclusive evidence, unresolved recipes, HTTP 404/405/413 or compact evidence no smaller than the file, independently of private-upload consent; registry entries (signed article, canonical URL, and AI or human declaration) while public listing is on; while reporting is on, hourly reader-check totals per result for the current and previous day, and install and status reports (install identifier, site URL, site name, the email of the Encypher account the site is connected to, this site's WordPress administrator email, the organization, admin screen URL, environment type, WordPress and plugin versions, connection/setup milestones, the number of signed posts and a coarse funnel bucket); deactivation feedback only if you submit it; support requests, with diagnostics only when you opt in and with credentials, emails, URLs, titles, content and raw errors excluded; and update checks, only from copies installed directly from Encypher.

Kept only on this site: reader-check running totals and older daily counts, coverage data, media-scan results, the tamper-evident publication evidence ledger (retained even when the post is deleted), the first-result receipt, and up to ten off-site domains where content carrying this site's signing identity was observed.

A personal data export includes the edit-log and publication records held against an account, its terms acceptance, media upload consent, and support requests. An erasure removes the account reference and free text from the records that can be rewritten; the publication evidence ledger is kept and the account is shown as erased wherever that history appears. See [encypher.com/privacy](https://encypher.com/privacy) for the service's privacy and retention policy.
