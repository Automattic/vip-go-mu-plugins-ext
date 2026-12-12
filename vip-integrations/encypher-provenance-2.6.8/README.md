# Encypher Provenance for WordPress

**Version:** 2.6.8

Distribution-only follow-up to 2.6.7. Requires WordPress 6.0+ and PHP 8.2+. License: GPL-2.0-or-later.

Sign WordPress articles and supported media, inspect their recorded details, and check whether content matches a signed version.

## Repository, channels and release status

This private repository, [encypherai/encypher-wordpress-plugin](https://github.com/encypherai/encypher-wordpress-plugin), is the canonical plugin source. Its history starts at a fresh root commit with no imported monorepo ancestry, and every build and check below runs from a clean clone without backend or other Encypher repositories. One source tree builds three channels:

- **Managed** (WordPress VIP and other Git-managed hosts): external updater disabled, `ENCYPHER_PROVENANCE_MANAGED` set, credentials only from `VIP_ENCYPHER_PROVENANCE_CONFIG`.
- **Direct download**: native WordPress update discovery through `Update URI` and the normal connection workflow.
- **WordPress.org**: no Encypher updater and no `Update URI`; WordPress.org delivers updates.

Version 2.6.8 changes distribution only: the public releases-only repository publishes both a Standard WordPress ZIP and a WordPress VIP / managed deployments ZIP under permanent filenames. Runtime behavior, dependencies and the update feed are unchanged from 2.6.7, and no migration is required. The 2.6.7 VIP load-once guard (`VIP_ENCYPHER_PROVENANCE_LOADED` is defined before other plugin constants or class loading, and later copies return immediately), signing, reader verification, managed configuration and updater behavior all carry forward as released. Public media checks still require separate, off-by-default administrator consent, including on managed/VIP sites. The permitted transfers include the complete signed manifest store and the bounded published-file fallback described below.

Downloads, checksums and release notes are published in the public [releases-only repository](https://github.com/encypherai/encypher-wordpress-plugin-releases/releases/tag/v2.6.8). The development repository and private review records are not mirrored there. The private source tag identifies the exact release source; the public tag identifies a handoff record naming that source revision. Publication does not establish VIP acceptance, Integration Center listing or production deployment, and does not update VIP's pinned version automatically. The direct-download catalog and update feed, and WordPress.org delivery, remain separate gates from these public downloads. Technical review history is in the [VIP review notes](docs/vip-review-notes.md#268-public-two-channel-distribution) and the [2.6.7 notes](docs/vip-review-notes.md#267-managed-acceptance-build).

## Public downloads

Choose the ZIP by how the site receives plugin code:

| Channel | Use when | Stable file | Permanent latest URL |
| --- | --- | --- | --- |
| Standard WordPress | You install through WP Admin (Plugins > Add New > Upload Plugin). Existing updater behavior applies. | `encypher-provenance-wordpress.zip` | `https://github.com/encypherai/encypher-wordpress-plugin-releases/releases/latest/download/encypher-provenance-wordpress.zip` |
| WordPress VIP / managed deployments | WordPress VIP, your host or your Git workflow deploys and updates plugin code. | `encypher-provenance-managed.zip` | `https://github.com/encypherai/encypher-wordpress-plugin-releases/releases/latest/download/encypher-provenance-managed.zip` |

Ordinary managed web hosting is not a reason to choose the managed ZIP. Sites that install through WP Admin use the Standard WordPress ZIP. Each file has a `.sha256` sidecar at the same URL plus `.sha256`, for example `.../releases/latest/download/encypher-provenance-wordpress.zip.sha256`. In the download directory, run `sha256sum --check encypher-provenance-wordpress.zip.sha256` or `sha256sum --check encypher-provenance-managed.zip.sha256` for your chosen build. The immutable record for this version is [v2.6.8](https://github.com/encypherai/encypher-wordpress-plugin-releases/releases/tag/v2.6.8); `latest` follows the newest published release.

Release preparation: after the canonical three-channel build and parity checks pass, run `python3 scripts/prepare-public-release.py --artifacts DIR --output DIR`. It reads the verified artifacts and writes exactly the two stable-name ZIPs and their two `.sha256` sidecars, with ZIP bytes identical to the built Standard WordPress (default) and managed archives. Every release must upload both ZIPs and both sidecars so the `latest` URLs resolve for both channels. The WordPress.org package is built and delivered separately.

Development commands and `docs/` links refer to the repository checkout. Distribution ZIPs retain this README and the VIP manifest, but exclude development documentation and runners.

## Authoritative interface rules

The [plugin interface contract](docs/interface-contract.md) governs information hierarchy, terminology, data provenance, accessibility and localization. This README covers standalone development and release dependencies. The [packaged readme](readme.txt) covers installation, external services and release history.

## Install and connect

1. Upload the plugin ZIP through Plugins > Add New > Upload Plugin, then activate it.
2. Open Encypher > Status.
3. Connect an existing Encypher account, or create an account through the connection flow.
4. Confirm the connection and signing-path status. Review the signing and reader-display settings.

Direct-download installations also offer Advanced connection for existing credentials. A local setting or tier label grants no commercial capability; features depend on the server's current organization-bound authorization. Managed installations use the configuration constant below.

## VIP managed installation

Deploy the managed ZIP through your host's reviewed deployment workflow. It disables the external updater and sets `ENCYPHER_PROVENANCE_MANAGED` to true. Do not install the direct-download ZIP as a substitute. VIP defines `VIP_ENCYPHER_PROVENANCE_CONFIG` before the plugin loads; `EncypherProvenance\Config` is the authoritative reader. The API key and organization ID are required, nonempty strings. Only the API key is sensitive. The version 2 manifest exposes only these two settings. The API endpoint defaults to `https://api.encypher.com/api/v1`; an optional `api_base_url` in existing deployment configuration must still use the approved HTTPS host.

Valid configuration example (illustrative values, not live credentials):

```php
define('VIP_ENCYPHER_PROVENANCE_CONFIG', [
    'api_key' => 'example-not-a-live-key',
    'organization_id' => 'example-organization',
]);
```

Incomplete configuration example (missing required organization ID):

```php
define('VIP_ENCYPHER_PROVENANCE_CONFIG', [
    'api_key' => 'example-not-a-live-key',
]);
```

Missing, incomplete or invalid managed configuration produces an administrator notice and refuses signing. Saved WordPress connection options are not a credential fallback. Supply the organization's existing authorized key through VIP's secret configuration, never source control. When migrating from a direct installation, configure VIP before enabling signing; ordinary display preferences remain site settings. Direct and WordPress.org builds retain their connection workflow outside managed environments.

## Build and test the source checkout

The runtime ZIP excludes development dependencies, source tests, workflows and tooling. VIP reviewers need the complete standalone source checkout as well as the managed artifact. Requirements: a Git checkout, PHP 8.2+, Composer, Node.js 22.12+, Python 3, Docker with Compose, rsync, tar, zip, unzip, flock (util-linux) and gitleaks 8.30.1 (on `PATH` or through `GITLEAKS_BIN`).

From the repository root:

```sh
composer install --no-interaction
npm ci
npx playwright install --with-deps chromium
composer gate
```

The unattended gate runs the gitleaks history and working-tree scan, the format-registry validator, the pinned VIP SDK 0.3.0 and source PHPCS checks, translation checking, every root `tests/test-*.php` and `tests/test-*.js` suite (empty sets fail), nested portable consumer tests and Python/shell packaging regressions, PHPUnit, Playwright, real WordPress, three-site uninstall recovery and the reader accessibility audit. It also checks WordPress 6.0 core on PHP 8.2. It then builds all three channels twice, requires byte-identical ZIPs and runs the managed-artifact check. It needs no credentials and sends no real Encypher request. It does not run the destructive scale programs or live journeys described below. Reports are written locally under the ignored `build/` and `vip-report/` directories. `composer test` retains the PHPUnit/Playwright entrypoint; `composer lint` runs the VIP Go and VIP Minimum PHPCS passes.

Translation checking requires `npm ci`: one Node process parses all JavaScript with exact-pinned Acorn 8.15.0, including gettext calls inside template expressions. PHP extraction uses Python's standard library. A missing parser, unsupported syntax or dynamic gettext domain fails the gate; there is no lexical fallback that silently omits strings.

CI separates shared checks from PHP-version and WordPress-runtime coverage. It does not repeat `composer gate` in each runtime cell:

Hosted jobs pin Ubuntu 24.04, which the locked Playwright 1.56.1 supports. Do not replace this with `ubuntu-latest`: runner images can advance before the locked browser installer supports the new OS. Upgrade the runner and browser toolchain together through full CI qualification.

| Profile | Selected automatically for | Runtime coverage |
| --- | --- | --- |
| `fast` | Draft PRs that change runtime code, without changing CI or its toolchain | WordPress 7.0 / PHP 8.5 |
| `full` | Ready PRs, code pushes to `main`/`develop`, merge groups, default manual runs, and CI/toolchain changes even in drafts | WordPress 6.9 and 7.0, each on PHP 8.2, 8.3, 8.4 and 8.5 |
| `docs` | Changes confined to `README.md`, `CHANGELOG.md` and Markdown under `docs/` | Runtime, PHP-unit and accessibility jobs omitted; shared checks and artifact checks still required |

Every code profile runs PHP source/portable tests and PHPUnit once per supported PHP minor, the WordPress 6.0 core minimum on PHP 8.2, and the reader accessibility audit once. The minimum check is core coverage, not browser or multisite coverage of WordPress 6.0. Each selected runtime cell runs browser journeys, real-core checks and multisite uninstall recovery, with both web and CLI on its selected PHP minor and actual versions checked.

Shared work runs once: export-secret scanning, format registry, VIP SDK, source PHPCS and dependency audits, translations, JavaScript source tests and shared portable tests. Artifact work builds the three channels twice, verifies source binding and reproducibility, then scans the managed artifact once. Documentation changes still need artifact checks because README ships in the ZIP. `readme.txt` is not documentation-only scope.

Marking a draft ready for review triggers full qualification. Converting it back to a draft does not rerun an unchanged commit; the next code push uses iteration coverage. CI scripts/workflows, sandbox configuration and harnesses, dependency manifests/locks, test configuration and the CI policy regression test force full qualification. Missing or unreadable changed-file scope falls back to full. Manual runs default to full and may explicitly select fast for diagnostics; a manual run does not replace the eligible PR qualification run. Separate concurrency groups prevent manual diagnostics from cancelling push or PR qualification.

CI matrices cancel remaining cells after the first failed cell. Within a runtime cell, a failed browser, real-core or uninstall suite stops later suites after the owning harness finishes cleanup. Passing qualification still requires every prescribed cell and suite; cancellation never satisfies the required gate.

The same components are available locally:

```sh
bash scripts/ci-checks.sh shared
bash scripts/ci-checks.sh php
bash scripts/ci-checks.sh runtime
bash scripts/ci-checks.sh minimum
bash scripts/ci-checks.sh accessibility
bash scripts/ci-checks.sh artifacts
```

`composer gate` runs all six components in order for one local environment; it does not reproduce the hosted eight-cell matrix. `vip-report.sh --source-language all|php|js` selects source tests (`all` by default, only with `--source`); `test-portable.sh --scope all|php|shared` selects portable tests (`all` by default). Unknown selectors and empty expected suite sets fail.

Local runs can set `WP_TEST_PORT` for browser tests and `REAL_WP_PORT` for real-core checks. Ports must be free and in 8100-8199, except reserved 8150. Assign disjoint ports to parallel local matrix cells. No port lease service is installed.

Test sites publish at `${E2E_PUBLIC_SCHEME:-http}://${E2E_PUBLIC_HOST:-agentdesk.encypher.com}:<port>`. On a workstation or CI runner set `E2E_PUBLIC_HOST=127.0.0.1`, as CI does. On AgentDesk keep the default host and set `E2E_PUBLIC_SCHEME=https` where its proxy requires it. The labelled Docker adapter refuses unowned resources, unsupported bind mounts and ports outside the test range. Cleanup failures are failures, not successful test evidence.

The disposable test database does not flush each commit to disk and keeps no binary log (`innodb_flush_log_at_trx_commit=2`, `--skip-log-bin`). The real-core checks prove SQL atomicity, rollback, locking and the loss of a CLI process. They do not prove durability after a MySQL or host crash or a power loss, or binary-log recovery and replication. Do not copy these settings to a production database. They live only in the test Compose file, which the runtime ZIP excludes. Each CLI run is a named, labelled container. If a run fails or times out, the adapter removes that exact container after checking its owner label, role, name, image, network and mounts. Any other owned container left behind blocks later CLI runs and teardown, and the leftovers stay in place for inspection.

Large ephemeral scale sites may explicitly set `WP_TEST_DB_MEMORY=2g` on their owning adapter or site-factory commands. The only accepted values are `512m` (the default core/browser profile) and `2g` (the scale database profile); other values fail before Docker is called. Only MySQL changes: WordPress remains limited to 512 MiB, each CLI run to 384 MiB, and the CLI deadline to 420 seconds. Assign a fresh owned project and available test port before startup, keep the same profile for its lifecycle, and tear down through the guarded adapter. This is a test resource budget, not a production recommendation or permission to extend a failed acceptance deadline.

Use the owned `tests/scale/run.mjs` commands below rather than including a phase file directly. The launcher supplies `ENCYPHER_SCALE_ALLOW_RESET=1` only in its owned CLI process. Default scale counts remain 50,000 posts, 10,000 attachments and a million queued jobs/archive articles; coverage remains 10,000 eligible and 20,000 excluded posts. Coverage seeding batches prepared values in 20-post windows and caps ordinary INSERT statements at 8 MiB. The intentional 9 MiB source is inserted alone; MySQL's standard 64 MiB packet limit is unchanged. Results report actual maximum INSERT bytes and statement counts alongside the stored source-byte totals.

The resource profile follows an observed MySQL 8.0.46 baseline of 441,118,720 cgroup bytes, with a 536,870,912-byte peak before scale seeding, and scale-site OOM exits under the default 512 MiB cap. The measured baseline used a 128 MiB InnoDB buffer pool, 1 GiB `temptable_max_ram`, 1 GiB `temptable_max_mmap`, 151 maximum connections and enabled Performance Schema. Record fresh host/filesystem availability, actual database cgroup usage, SQL settings, versions and source hashes for each scale receipt. These measurements do not establish a universal throughput or latency guarantee.

Run each destructive scale program with one command from the checkout. `SCALE_OUT` must be an absolute directory outside the checkout; each output directory must not exist yet:

```sh
WP_TEST_PORT=8191 node tests/scale/run.mjs matrix "$SCALE_OUT/matrix"
WP_TEST_PORT=8191 node tests/scale/run.mjs archive "$SCALE_OUT/archive"
WP_TEST_PORT=8191 node tests/scale/run.mjs coverage "$SCALE_OUT/coverage"
```

All three programs are required for complete scale evidence. `matrix` covers 50,000 posts, 10,000 attachments, reader checks and million-job queue behavior. `archive` separately covers one million articles and 50,000 images; `coverage` covers the dense eligible/excluded metadata dataset. The matrix does not repeat the independent archive benchmark. Timings and baseline comparisons are reported measurements, not noisy relative-speed release assertions.

The launcher freezes runtime and fixtures, uses a unique labelled project and the explicit 2 GiB database profile, and supplies reset admission only inside its owned CLI process. It installs an invented managed `org_scale` connection and blocks unstubbed WordPress HTTP. Existing synthetic responses and errors remain preempted; no real Encypher request is sent. Receipts contain source hashes, versions, SQL settings, memory/filesystem measurements, phase output and verified owned leftovers. Output directories must not already exist. A phase timeout is reported as a failed run, not a passed query benchmark. Coverage's repeated assurance values are set once as connection-local SQL variables; seed admission checks their exact length/hash and the actual stored eligible/excluded source-byte totals before measurements.

Set `E2E_PUBLIC_HOST` and `E2E_PUBLIC_SCHEME` as for the browser tests. Coverage uses an initialization CLI, two contiguous 5,000-post eligible seed CLIs and twenty contiguous 1,000-post excluded seed CLIs. All 30,000 posts and their source values remain in the dataset. Only initialization resets tables. The phase observer records timestamps, insertion checkpoints and each range's stored-facts validation. A non-autoloaded test-only ledger binds the run ID, seed epoch, cursor, exact stored source length/hash/group counts, scope counts and byte totals. Missing, repeated, overlapping, failed or wrong-run ranges cannot reach measurement; the launcher never retries or silently resumes.

Measurement runs as separate, ordered CLIs, each with the same 420-second limit. An admission CLI completes fixture admission and the byte-fenced synthetic lease refresh. The controller then accepts each of 19 fixed stages exactly once, in order, plus at most 400 `repair-step` CLIs of at most 25 existing bounded ticks each (the original 10,000-tick total). The fixed stages are: `cold-render`, a full Status render followed by an isolated timing/warning replay and EXPLAIN of each captured coverage SELECT; `source-check`, the full 30,000-post authoritative-source identity recheck followed by one scoped post-repair aggregate; for `scoped` then `unscoped`, `<label>-warm-1` to `<label>-warm-3`, `<label>-plan` and `<label>-warnings`, one aggregate execution each, with the plan and warning replay reusing the SQL captured by `warm-1`; `heartbeat-1` to `heartbeat-3`, each one 50-lease heartbeat, flush and full Admin coverage summary; `native-signed`, `native-needs-attention` and `native-unknown`, each one found-rows state list over the scoped projection; and `native-ids`, the single-ID and 500-ID bounded lists with the final combined result. Apart from `cold-render` and `source-check`, every stage performs at most one expensive whole-projection read, so no aggregate, Admin summary or state list shares another's deadline. Each aggregate stage must continue its persisted bundle (`sql`, `warm`, `plan`, `warnings`) and records its phase and `as_of`. Repair continuation requires a changed run or advancing cursor, or completion. Per-tick timings, queries, peaks and progress are preserved cumulatively; summed tick time is distinguished from CLI wall time.

Admission refreshes only byte-fenced synthetic leases to a recorded measurement epoch/token; a key-scoped length/hash/count query verifies the UPDATE without rehashing untouched values. Every later phase rechecks that measurement identity and the small lease identity set. A CAS-fenced in-progress flag prevents concurrent or repeated phase admission, and a failed phase stays inadmissible; nothing resumes or retries it. After repair, the full source-byte/hash identity must still match before the measured heartbeat mutations begin. Each heartbeat round must follow its persisted predecessors and stores its measurements with phase, round, run, admission epoch, token, heartbeat epoch and before/after lease groups. After every round exactly two lease groups remain: untouched leases at the unchanged admission epoch and the 50 heartbeated leases at that round's epoch, merged into one group if the epochs are equal. The measured flag is set only when `native-ids` produces the combined result. This separates fixture preparation and bounded repair progress from query cost without dropping any measurements or reducing the fixture.

On SIGTERM or SIGINT the launcher forwards the first signal only to its current owned adapter child, waits for the adapter's guarded transient cleanup, stops further work and runs guarded teardown plus inventory. Exit 75 and uncertain cleanup remain failures. SIGKILL cannot guarantee cleanup and is not presented as a verified teardown.

Standalone component checks and live signing journeys are separate. `npm run test:live` requires `ENCYPHER_E2E_API_KEY`, `ENCYPHER_E2E_REPLACEMENT_API_KEY`, `ENCYPHER_E2E_ACCOUNT_EMAIL`, `ENCYPHER_E2E_ACCOUNT_PASSWORD`, `ENCYPHER_E2E_ENTERPRISE_API_KEY`, `ENCYPHER_E2E_WORDPRESS_AI_ZIP` and `ENCYPHER_E2E_PLUGIN_ZIP` with its sidecar. Supply only authorized real-service credentials outside source control. The live runner fails if a journey reports a skip. Portable fixtures prove consumer behavior, not real signatures, backend schema conformance, watermark validity or live VIP storage safety.

Build candidates into a fresh, owned output directory:

```sh
bash scripts/build-plugin-zip.sh --output build/candidate
bash scripts/build-plugin-zip.sh --managed --output build/candidate
bash scripts/build-plugin-zip.sh --wporg --output build/candidate
python3 scripts/check-plugin-artifact-parity.py --artifacts build/candidate
```

Only `build/` may contain output inside the checkout. The builder refuses artifact overwrite and checks the required hash-mode MIME registry before and after staging. Every archive has canonical root `encypher-provenance/`, independent of checkout name. Direct retains the updater; managed disables it and sets the managed marker; WordPress.org omits the updater and Update URI. Runtime packages retain README, manifest, license and languages but exclude development files, local reports, build output and `releases.json`.

`artifact-manifest.json` beside candidate ZIPs is the sole candidate binding: source revision, exact runtime-source inventory and digest, version and separate per-channel member inventories and SHA-256. Checksum sidecars remain archive-consumer inputs. Existing published 2.5.13/2.6.3 entries in `releases.json` are read-only historical catalog records; candidate builds never update them. Build twice into distinct directories and compare ZIP checksums for reproducibility.

Protect `main` with **VIP required gate**. This always-run aggregate requires the exact successful dependencies for the selected profile; failed, cancelled, missing or unexpectedly skipped jobs block it. The documentation profile permits only its declared PHP/runtime/minimum/accessibility skips. Fast coverage never satisfies this gate, even when every iteration check passes: the draft must be marked ready for full qualification. **CI profile checks** reports whether the selected diagnostic work passed, including fast runs. Every job checks out the event's exact commit; no label can turn reduced coverage into full qualification. Actions retain read-only repository permissions, pinned action revisions, cancellation of superseded runs and seven-day diagnostic retention.

The public VIP checks can be run directly:

```sh
bash scripts/vip-official-checks.sh sdk
bash scripts/vip-official-checks.sh php-static
VIP_PHP_VERSION=8.5 bash scripts/vip-official-checks.sh artifact /path/to/managed.zip
```

The SDK command is `vip-integration validate . --format json`, using locked `@automattic/vip-integration` 0.3.0. It validates the complete source checkout, including configuration rules. A ZIP omits development manifests, so the artifact job instead verifies the shipped VIP manifest matches the validated source and scans the shipped runtime. SDK rule 9 being not applicable means no VIP Tracks instrumentation; it says nothing about Encypher's separate scheduled reporting feature.

Source PHPCS runs WordPress-VIP-Go, WordPress.WP.I18n and an independent WordPressVIPMinimum pass. The managed artifact additionally uses an isolated, SHA-pinned manual toolchain matching the public VIP Code Analysis Bot: WordPress-VIP-Go plus PHPCompatibilityWP at severity 1, the declared PHP 8.2 floor and CI's PHP 8.5 ceiling, PHP syntax lint and SVG scanning. The older root Composer compatibility dependency is not a substitute for that PHP 8-capable Bot toolchain. Fetch or report failures block the gate; there is no fallback to an older standard. Suppressions need concrete reasons. `VIP_PHP_VERSION` must match the highest environment for a real VIP application; this repository's ceiling is not evidence of that private setting.

Automated and reproducible from this checkout: SDK validation, source PHPCS, the Bot-equivalent artifact scan, PHP lint, SVG scanning and locked Composer/npm advisory audits. Not reproducible here and never reported as passed: VIP's platform vulnerability/update scan (requires the VIP application integration and WPScan access), the SDK's human config-schema match and security review, VIP storage and platform configuration, live VIP File Service external-writer behavior, deployment approval and live Encypher service acceptance. See [VIP's PHPCS instructions](https://docs.wpvip.com/php_codesniffer/run-against-code/) and [Code Analysis Bot PHPCS settings](https://docs.wpvip.com/vip-code-analysis-bot/phpcs-analysis/).

### Media replaced outside WordPress

Reader info marks use recorded signing state; normal page views do not hash media files. When WordPress reports an attachment file or metadata change, the plugin marks its identity stale and withdraws its mark. A tool, plugin or operator that overwrites the stored bytes without a WordPress change event bypasses that invalidation. This can happen at any time after signing, not just during the signing request: the old info mark can remain while different bytes are served.

The plugin does not run an automatic background integrity scan. After an out-of-band replacement, treat the recorded identity as stale until the current bytes have been verified or signed again. An exact-byte check can detect a mismatch; it does not itself guarantee that every cached reader mark is withdrawn. Archive checks remain bounded to 20 selected images per pass and do not prevent later writes. A storage-level signing fence would not solve this later-replacement case.

## Publish and inspect

Write and publish through WordPress. The editor reports the actual publication and signing state: queued work is not a completed signature, and a signature is not a public delivery check. Follow the available next action when setup, signing, or delivery needs attention.

**Check signed content** and **Run public check again** fetch the published page through an editor-only route, requiring a REST nonce and permission to edit the article. The check uses the proof carried by that page and reports its check time. Public reader verification still requires the page's delivery proof. Earlier signed articles without a tracked publication return the result without creating a publication history.

The Encypher editor interface separates:

- Article-wide publication status from the selected article, block, or media scope.
- Current settings and inherited rights previews from the rights recorded at signing.
- Signing/publication actions from secondary verification evidence and Technical details.

The Classic editor preserves the same state meanings within its WordPress meta box. Automatic-signing opt-outs remain effective. Supported text and media scopes retain their own rights and metadata rules; unsupported blocks do not acquire invented overrides.

## Review before publishing

1. Read **When you publish** (or **When you update**) to see whether WordPress waits for signing. This is separate from the current article's signed status. Missing settings and failed status checks remain visible as unknown or needing attention.
2. Read **Needs your attention** or **Signing checks**. Signing problems and their recovery actions remain visible; loading media and harmless layout blocks do not become warnings.
3. Use **Credit and rights** for the current editing target. Preserved original-file rights are separate from the article license and from coverage by the latest signed article. A selected file has its own Media Library edit link; switching to whole-article settings is explicit. Copying original-file attribution into the article never changes the file.
4. Open **Details and history** when needed. **Rights across this article** selects actual blocks without changing declarations. **Changes since last signing** compares with a local copy saved for that signing, not the signed file itself. Exact reference and rights-version identifiers remain in Technical details. Older signatures without a comparison copy remain unavailable.

Original-file credit and source values retain their verification state. Explicit copy actions fill only empty article fields. Media Library lets you enter, correct, or clear attachment-local credit and source through the native save; source-copy assistance fills only empty declarations and never changes the original-file record. Changed-file evidence remains labeled as history. A failed status refresh means the check is unavailable, not that signing failed; use Refresh status to recover. Excerpt citations remain unverified publisher-supplied references. Classic Editor supports article status, identity and title/excerpt/body comparison; its credit/rights section explains the limitation and links to available editing surfaces rather than inventing block controls.

## Reader interfaces

About this article, About this image, About this audio, and About this video retain their names before and after a check. Section controls identify their section. Unopened controls are neutral, with no orange warning or verdict. Verification runs on click and reuses the target's in-page cached result.

Validated results show the signer and available signing time beneath the result, outside collapsed sections. Only an accepted signing credential gets **Signed by**; other signer names remain **Asserted signer**. Named actors keep their separate verified or claimed identity labels. A signer is not necessarily the creator, and signing time is not capture time.

Available Article details or Section details and Usage rights appear before Verification details, which opens by default. Technical details stays closed until requested. Media file format and recorded source type sit in Technical details, without a separate format-only accordion. A checked result also appears on its control, including with customer branding. Matches the signed version describes a content match; an unaccepted credential has a distinct caution headline. Credential acceptance and identity evidence remain separate. An unavailable check is neutral rather than a red verification failure.

The reader dialog uses one system sans-serif stack, with a 24px line height for identity, verification and technical facts. Expanded groups share a 16px content inset and 8px between consecutive disclosures. History uses sentence-case labels rather than tiny uppercase text; raw JSON alone uses a 13px monospace face. Disclosure and primary action targets remain at least 44px tall.

The public report identifies its scope and distinguishes current article context from recorded editorial facts. An unsuccessful check does not promote unchecked metadata into primary signed facts. Without JavaScript, an eligible current public article offers its exact human report with a stored-record qualification.

A Publication receipt is historical evidence for one signed version. Latest signed version means latest among recorded receipts. Use About this article to check the current page.

Reader-display controls change presentation, not privacy or access. Fields omitted from the summary can remain in the signed record and Technical details.

### Local reader display preview

On AgentDesk, start a disposable WordPress gallery from the source checkout, using a free port in 8100-8199 except 8150:

```sh
E2E_PUBLIC_SCHEME=https WP_TEST_PORT=8141 node scripts/preview-reader-display.mjs
```

The launcher prints its `https://agentdesk.encypher.com:<port>/?encypher_reader_demo=1` URL when ready. The default selected evidence is an image. B, Evidence first, appears first and uses the production reader default: Verification details open, Technical details closed. Compare A, Summary first, and C, Full details, using that same evidence. Four additional examples show a matching article, signed AI video, unaccepted credential and unavailable image without changing a dropdown. In-page navigation jumps to each display.

The advanced fixture selector applies a packaged scenario to A/B/C; desktop or phone width applies to every frame. Review canvases are sized for comparison, not a device's screen height. B has no preview opening override; A and C override the initial section states only in the offline comparison. There are no new saved themes or display preferences. Research notes link the supporting studies and distinguish human-readable provenance from raw JSON; the studies did not test this exact accordion layout.

These are explicitly simulated results rendered by the production UI, not live cryptographic checks. The gallery is public and read-only, blocks network verification, changes no saved preferences and grants no branding entitlement.

Source is copied at startup; restart to review later runtime changes. One launcher runs per host user. Stop with Ctrl+C or SIGTERM to destroy only its owned sandbox through the existing guarded lifecycle. Failures preserve an ownership receipt rather than stealing a stale lock. Do not install `scripts/reader-display-demo.php` on production sites.

## Media and usage rights

Current media rights are choices for signing, not retroactive changes to an existing signature. Original-file evidence, this site's signed record, and public delivery observations are separate.

Local hash signing is available for supported media on connected accounts. Sending private media for signing or new-upload scans needs the corresponding consent. Public media verification has its own **Allow public media checks** control under **Settings > Images and media**, off by default on existing, new and managed/VIP sites. Once an administrator enables it, an anonymous reader may initiate a check of media rendered by its publicly readable post even when both private-upload choices remain off. Text verification is unchanged.

For supported JPEG/PNG data-hash bindings, a check sends freshly computed hashes and the **complete signed C2PA manifest store**, base64-encoded, to `https://api.encypher.com/api/v1/public/verify/local` when that request is smaller than the file. The store may contain thumbnail or preview pixels and other signed assertions; compact does not mean pixel-free, and the plugin does not strip signed assertions. Unsupported or inconclusive evidence, unresolved recipe negotiation, HTTP 404/405/**413**, or a compact request no smaller than the file can send the same published file, up to 4 MiB, to `https://api.encypher.com/api/v1/public/verify/media`. Invalid/modified results stand. Network failures, HTTP 429/5xx and malformed verifier responses do not trigger a larger upload.

Turning the control off blocks cached answers, queue admission, queued work and later reader fetch/verification requests; a request already dispatched cannot be recalled. Hiding badges is a presentation choice, not consent. Deterministic failures such as a size limit or signed-byte mismatch are reused for one hour without an immediate Retry. Transient failures, including fetch timeouts, HTTP 429/5xx and malformed verifier replies, are cached for five minutes and remain eligible for Retry under the reader policy. Both retain their original cause and use the attachment, signed-file hash, API endpoint and URL identity; changing that identity permits a fresh check. Signing and upload scans retain their separate choices.

Verification never uses a saved hash as proof of current delivery. Responsive transformed renditions do not borrow an original file's signature. Serving signed images unresized, on by default, keeps every signed image on its original file: WordPress sizes, and the documented per-image bypasses of the Jetpack Image CDN (Site Accelerator), EWWW Easy IO and Optimole. It costs responsive delivery and origin bandwidth. A platform whose CDN re-signs the images it transforms turns the whole behaviour off with `add_filter('encypher_vip_original_only_enabled', '__return_false')`, which is read on every decision and overrides the Advanced screen setting.

## Operations and optional features

The four Encypher screens are Status (your plan, connection, coverage, recovery work, history, and support), Settings (everyday signing controls), Reader experience (reader-facing controls and the popup preview), and Advanced (connection, one-time choices, the public registry listing, and diagnostics). Check counts measure recorded checks.

**Process queue now** runs one bounded pass of the current signing worker and returns the remaining queue capacity. It respects signing pauses and an existing worker's ownership. A queued article's latest authorized saver, or the caller running its pending job, supplies the attachment-edit permissions; an actor change during work hands the attempt back before signing.

To pause all new signing without deactivating the plugin, clear **Enable signing** under **Encypher > Settings** and save. The control is available to administrators in both managed and direct installations and defaults to on. It stops new manual and automatic article/media signing, archive work and background signing. Existing signatures, reader verification, credentials and per-action choices remain unchanged. Signing already in progress may finish.

Queued work is retained without spending attempts while paused. Turning signing back on wakes eligible queued work; existing retry deadlines still apply, so previously attempted jobs can expire after a long pause. Content published without protected publishing while paused is not bulk-signed on resume. Protected articles stay held: pausing is not permission to publish them unsigned. Use the existing explicit release control if an unsigned release is intended.

**Publish without signing** remains available for an authorized user while a held version is preparing, paused or disconnected. Gutenberg and Classic require a reason and bind confirmation to the version reviewed. A newer save invalidates the old confirmation. A release while paused queues no signing, and resuming does not sign it automatically.

After an upgrade, a one-time worker pass identifies holds without complete saved publication rows. Retry authorizes and signs the current first-publication row under a new generation. If a public update lacks its saved candidate or prior row, retry and unsigned release are unavailable: cancel it and save the intended edit again.

Archive signing limits image-inclusive passes to 20 selected image inspections across whole articles; text-only passes retain their 100-article window. Original files are checked byte for byte, including already-signed images on a new scan. Image-heavy archives can therefore take more passes than the allowance-rate estimate alone suggests. A pass arms crash recovery before starting work. Resume can recover a running archive with no pending pass; scheduling failures are visible in archive status and `wp encypher backfill status`. See [archive bounds and recovery](docs/vip-review-notes.md#archive-pass-bounds-and-recovery) for the exact limits and remaining remote-read cost.

Advertising and seller enrollment are not included in the public plugin. Newsroom tools, identity choices, text block rights, and branding use their individual server-granted capabilities. An active white-label add-on can authorize logo and branding changes without enabling unrelated enterprise features. Individual media-asset rights remain separate from text block rights. WordPress/ai integration records supported experiment outputs separately from the article's publication state.

Use WordPress for this site's publishing work and recovery. Use the linked dashboard for organization rights terms/policy, account and add-on management, and deeper activity or analytics. Confirm the selected organization in the dashboard; a plugin link does not change it automatically. Local check counts report recorded check events.

## Data and support

Signing sends article content and applicable metadata to Encypher. Media processing follows the configured hash-signing and upload-consent rules. Recorded names, credits, rights, and identity assertions may contain personal information. Review the public-data choices before signing and consult the [privacy policy](https://encypher.com/privacy).

Install registration, hourly status reports and daily reader-check totals are on by default. Turn them off under **Encypher > Advanced** or through the `encypher_reporting_enabled` filter without disconnecting. Status reports include the install ID, site address/name, Encypher account and WordPress administrator emails when present, organization, Encypher admin-screen URL, environment type, WordPress/plugin versions, connection/setup milestones, the number of signed posts and a coarse funnel bucket. Reader totals contain counts per result for today and yesterday, with no post, URL or individual reader detail.

Opt-out stops those reports and the functions supplied only by status-sync responses: runtime configuration, plugin alerts, automatic credential-expiry adoption and domain-proof verification retries. Signing, connection and credential checks, credential renewal, account/capability refresh and pulling queued remote actions such as retractions continue. They do not replace the stopped sync functions. Reconnecting or rotating credentials preserves a saved opt-out. Missing settings preserve the enabled default; only true, 1 and "1" explicitly enable reporting, including filtered values. Support requests are sent only when a user submits one; diagnostic consent is separate and starts unchecked.

The plugin retains a private local authoring reference for the latest committed signed generation to support comparison. It contains the captured article inputs and media observations, is available through the authorized editor status route, and is not an additional signed assertion or publicly exposed REST meta.

For failures, use the displayed recovery action first. **Report this issue** selects a local error without sending it. Optional technical diagnostics start unchecked; opting in shows the exact snapshot that will accompany the request. The bounded payload contains versions, installation/connection identifiers, signing and deployment state, queue/scan counts, and selected or grouped error codes with optional correlation references and times. It excludes raw error messages, article titles/content and credentials. These installation-linked diagnostics are not anonymous. Do not paste credentials into support messages or public reports.

**Contact Encypher support** remains visible when disconnected, with dashboard support and **wp-support@encypher.com** as fallbacks. The tab restores a draft after reload for up to 48 hours; an unconfirmed send retains its own 48-hour retry reference and exact diagnostic snapshot. Acceptance clears the draft. **Discard draft** removes it locally. If browser storage is unavailable, recovery is limited to the current page.

A saved ticket and its email notification are separate outcomes. Keep the ticket reference even when email fails. The matching API retries eligible WordPress notifications, but SMTP acceptance does not prove inbox delivery. The detailed diagnostic download stays on your device unless you choose to share it; it is never attached automatically.

Developer API contracts and deterministic fixtures are local to this repository. See [verification instructions](#build-and-test-the-source-checkout), [fixture provenance](docs/fixture-provenance.md) and [release history](CHANGELOG.md).

Copyright (C) 2025-2026 Encypher Corporation. See [LICENSE](LICENSE) for GPL-2.0-or-later terms.
