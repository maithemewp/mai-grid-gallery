/**
 * Jest config for `npm run test:unit`. @wordpress/scripts 37 runs Jest only
 * through `test-unit-jest` and no longer ships its default config, so this uses
 * the published WordPress preset (jsdom, CSS mocks, console assertions) with the
 * Babel transform scripts used to supply.
 */
module.exports = {
	preset: '@wordpress/jest-preset-default',
	transform: {
		'\\.[jt]sx?$': [
			'babel-jest',
			{ presets: [ '@wordpress/babel-preset-default' ] },
		],
	},
};
