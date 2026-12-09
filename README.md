<p align="center">
  <a href="http://algoan.com/" target="blank">
    <img src="./assets/logo.svg" height="60" alt="Algoan Logo" />
  </a>
</p>

# Algoan oxlint config

Shared [oxlint](https://oxc.rs/docs/guide/usage/linter) configuration for Algoan's Node.js projects written in [TypeScript](https://www.typescriptlang.org/). It is meant to replace [`@algoan/eslint-config`](https://github.com/algoan/eslint-config), for faster linting and fewer dependencies with known CVEs (for example `minimatch`).

> Work in progress.

## Migration notes

These come from running `@oxlint/migrate` on `@algoan/eslint-config`:

- 84 of the 98 rules are native in oxlint, including the type-aware ones (run through `oxlint-tsgolint`).
- `@stylistic/*`, `no-null`, `prefer-arrow`, the jsdoc rules and `import/no-extraneous-dependencies` need `jsPlugins` (alpha), or have to be dropped.
- Not available: `@typescript-eslint/naming-convention` (and so `camelcase`), `import/order`, `no-invalid-this` (`noImplicitThis` covers it), and `no-undef-init` (`unicorn/no-useless-undefined` replaces it).
- Consumers extend the config from an `oxlint.config.ts` and must install `oxlint-tsgolint` themselves.
- Type-aware linting uses TypeScript 7, so each project's `tsconfig.json` must be valid for TS 7.
