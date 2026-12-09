<p align="center">
  <a href="http://algoan.com/" target="blank">
    <img src="./assets/logo.svg" height="60" alt="Algoan Logo" />
  </a>
</p>

# Algoan oxlint config

Algoan [oxlint](https://oxc.rs/docs/guide/usage/linter) configuration shared for Node.js projects written in [TypeScript](https://www.typescriptlang.org/).

It ports the rules of [`@algoan/eslint-config`](https://github.com/algoan/eslint-config) to oxlint. It only uses native oxlint rules, so it has no dependencies: no ESLint, no ESLint plugins.

## Requirements

- oxlint `>= 1.97.0`
- [`oxlint-tsgolint`](https://oxc.rs/docs/guide/usage/linter/type-aware) `>= 7.0.2008`, for type-aware rules
- Node.js `^20.19.0 || >= 22.12.0` (`>= 22.18.0` to write the config file in TypeScript)

## Installation

Install oxlint, the type-aware linter and this module:

```bash
npm install --save-dev oxlint oxlint-tsgolint @algoan/oxlint-config
```

Then create an `oxlint.config.ts` file at the root of your project:

```ts
import { defineConfig } from 'oxlint';
import algoan from '@algoan/oxlint-config';

export default defineConfig({
  extends: [algoan],
  options: { typeAware: true },
});
```

`options.typeAware` is not inherited through `extends`, so each project has to set it. Without it, type-aware rules such as `typescript/no-floating-promises` or `typescript/strict-boolean-expressions` don't run.

The config can only be extended from `oxlint.config.ts`. An `.oxlintrc.json` file can't extend an npm package.

### Type-aware linting

Type-aware rules run with [`tsgolint`](https://github.com/oxc-project/tsgolint), which is built on TypeScript 7 (Go), not on your project's `typescript` version. Your `tsconfig.json` must be valid for TypeScript 7: remove options that TypeScript 7 dropped (like `baseUrl`) and options deprecated since TypeScript 6.

## Usage

In your `package.json` file, add a script:

```json
{
  "lint": "oxlint src"
}
```

### Overriding rules

Rules use oxlint names: `typescript/...` instead of `@typescript-eslint/...`. Override them in your own config:

```ts
import { defineConfig } from 'oxlint';
import algoan from '@algoan/oxlint-config';

export default defineConfig({
  extends: [algoan],
  options: { typeAware: true },
  rules: {
    'no-magic-numbers': 'off',
  },
  overrides: [
    {
      files: ['**/*.spec.ts', '**/*.test.ts'],
      rules: {
        'typescript/no-explicit-any': 'off',
      },
    },
  ],
});
```

Existing `// eslint-disable` comments keep working. New ones can use `// oxlint-disable`.

## Migrating from `@algoan/eslint-config`

1. Uninstall `eslint`, `@algoan/eslint-config` and the ESLint plugins, then install this module as shown above.
2. Replace `eslint.config.js` with `oxlint.config.ts`, and `eslint` with `oxlint` in your scripts.
3. Make your `tsconfig.json` valid for TypeScript 7 (see [Type-aware linting](#type-aware-linting)).
4. Rename overridden rules: `@typescript-eslint/<rule>` becomes `typescript/<rule>`.

You can also run [`npx @oxlint/migrate --type-aware --details`](https://github.com/oxc-project/oxlint-migrate) on your current ESLint config to convert your own overrides.

84 of the 98 rules of `@algoan/eslint-config` are ported as they are. The others are not part of this config:

| ESLint rule | Status |
| --- | --- |
| `no-undef-init` | Replaced by `unicorn/no-useless-undefined`, which also reports other useless `undefined`. |
| `no-invalid-this` | Not needed: TypeScript's [`noImplicitThis`](https://www.typescriptlang.org/tsconfig/#noImplicitThis) (part of `strict`) covers it. |
| `import/order` | Not available. oxlint leaves import sorting to formatters, like [oxfmt](https://oxc.rs/docs/guide/usage/formatter/sorting.html) or a Prettier plugin. |
| `@typescript-eslint/naming-convention` | Not available in oxlint. |
| `camelcase` | Not available: oxlint relies on `naming-convention` for it. |
| `jsdoc/require-jsdoc`, `jsdoc/check-alignment`, `jsdoc/check-indentation`, `jsdoc/no-types` | Not available in oxlint's native `jsdoc` plugin. |
| `import/no-extraneous-dependencies` | Not available. A dependency checker like [knip](https://knip.dev) covers it. |
| `@stylistic/padding-line-between-statements`, `@stylistic/spaced-comment` | Not available natively. Formatting is left to your formatter. |
| `no-null/no-null`, `prefer-arrow/prefer-arrow-functions` | Not available natively. |

The rules marked "not available" could be loaded from their ESLint plugins through oxlint's [JS plugins](https://oxc.rs/docs/guide/usage/linter/js-plugins.html). This config doesn't do it: JS plugins are still alpha, they bring back ESLint plugin dependencies, and `naming-convention` doesn't work through them because it needs type information from typescript-eslint.

## License

[MIT](./LICENSE)
