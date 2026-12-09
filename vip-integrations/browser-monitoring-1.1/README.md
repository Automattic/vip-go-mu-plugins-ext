# a8c-rum-plugin
A WordPress plugin for collecting RUM data with our in-house RUM infrastructure

## Usage

Add this plugin to any WordPress installation.

If the `A8C_RUM_PROVIDER` and `A8C_RUM_SERVICE` constants are defined, it will
load the data collection script and report data back, automatically.

On WordPress VIP, these default to `wpvip.com` and `vip`, so no constants are
needed. Define them to override the defaults. Each page view is also tagged
with the VIP site ID (`vip_site_id` custom property) and, on multisite, the
subsite's blog ID (`vip_blog_id`).

On VIP, the plugin ships as the Browser Monitoring integration
(`browser-monitoring`), described in `vip-manifest.yaml`. It has no settings.

## Development

Install the dependencies, then start WordPress with wp-env (needs Docker):

```bash
composer install
npm ci
npx playwright install chromium
npm run env:start
```

The tests site, at http://localhost:8889, runs like a production site on VIP.

Run all the tests with `composer test`:

- `composer test:unit` runs the PHPUnit tests. They need the WordPress test
  library and a database, which the wp-env tests site has:
  `npx wp-env run tests-wordpress --env-cwd=wp-content/plugins/a8c-rum-plugin composer test:unit`
- `composer test:e2e` runs the Playwright tests against the tests site. Set
  `E2E_URL` to test another site.

Check the integration with `npx @automattic/vip-integration validate`.
