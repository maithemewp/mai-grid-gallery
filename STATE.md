# State
Updated: 2026-12-08 by Claude (Opus 5.5)

## Now

0.5.1 is released (PUC 6.0). `develop` carries the fleet "current and consistent" pass: `@wordpress/scripts` 37 and every `@wordpress/*` package on its latest major, `build/` rebuilt, the unused `@wordpress/compose` and `@wordpress/hooks` removed, PHPStan at level 5 with a day-one baseline (14 errors), `config.platform.php` pinned to `Requires PHP` 8.2, the fleet `.distignore` and `.gitattributes`, and `mai-sites.json` gitignored. Both blocks were checked on the local Mai demo site: they insert, save, reload without an invalid-content warning, and render on the front end.

## Next

- Patch release with the new build and exclusions, when Mike approves it.
- Decide whether to keep the Jest setup at all: the repo has no JS tests, so `npm run test:unit` exits 1 with "No tests found".

## Blocked / waiting on

- `webpack-remove-empty-scripts` 1.x is a major not approved for this plugin; it stays on 0.8.4 until Mike decides.

## Verify

- `zsh ~/Plugins/.agents/audit.sh mai-grid-gallery`: remaining lines are the held major, the wp-scripts and Jest dev advisories, and the Jest peers flagged as unreferenced.
- `npm ci && npm run build` leaves `build/` unchanged.
- `composer install && composer stan` reports no errors.
- `php <deployable-guard v1>/bin/deployable-guard check --root=.` prints OK.

## Gotchas

- Only `@wordpress/icons` is bundled into `build/`; the other `@wordpress/*` packages load from WordPress at runtime, so their versions here only matter for the build.
- `jest.config.js` supplies the WordPress preset that wp-scripts 37 stopped shipping. `@babel/core` and `jest-environment-jsdom` are peers of that setup even though no file names them.
- 27 dev-only npm advisories remain: 10 pinned inside wp-scripts 37.3.0 (markdownlint-cli, npm-packlist) and 17 in Jest 30.5's own glob/test-exclude chain. `npm audit fix` only offers downgrades. Production audit is clean.
- A dev `composer install` writes dev packages into `vendor/composer/installed.json`. Run `composer install --no-dev && composer dump-autoload --no-dev` before committing vendor.
