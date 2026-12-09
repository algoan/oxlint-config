'use strict';

/**
 * Algoan shared oxlint configuration.
 *
 * Extend it from an `oxlint.config.ts` file:
 *
 *   import { defineConfig } from 'oxlint';
 *   import algoan from '@algoan/oxlint-config';
 *
 *   export default defineConfig({
 *     extends: [algoan],
 *     options: { typeAware: true },
 *   });
 *
 * Rules are ported from `@algoan/eslint-config` with `@oxlint/migrate`. Only
 * native oxlint rules are used, so this package has no dependencies. See the
 * README for the ESLint rules that have no oxlint equivalent.
 *
 * @type {import('oxlint').OxlintConfig}
 */
module.exports = {
  plugins: ['eslint', 'typescript', 'unicorn', 'import'],
  // Same as the ESLint config: only the rules listed below are enabled.
  categories: {
    correctness: 'off',
  },
  rules: {
    // Core rules
    'arrow-body-style': 'error',
    'class-methods-use-this': ['error', { enforceForClassFields: false }],
    complexity: 'error',
    'constructor-super': 'error',
    curly: 'error',
    'default-case': 'error',
    eqeqeq: ['error', 'always'],
    'guard-for-in': 'error',
    'id-denylist': [
      'error',
      'any',
      'Number',
      'number',
      'String',
      'string',
      'Boolean',
      'boolean',
      'Undefined',
      'undefined',
    ],
    'id-match': 'error',
    'max-classes-per-file': ['error', 1],
    'max-lines': ['error', 500],
    'no-bitwise': 'error',
    'no-caller': 'error',
    'no-cond-assign': 'error',
    'no-console': 'error',
    'no-debugger': 'error',
    'no-duplicate-case': 'error',
    'no-duplicate-imports': 'error',
    'no-empty': 'error',
    'no-empty-function': 'error',
    'no-eval': 'error',
    'no-fallthrough': 'error',
    'no-irregular-whitespace': 'off',
    'no-magic-numbers': ['error', { ignoreArrayIndexes: false, ignore: [0, 1] }],
    'no-new-wrappers': 'error',
    'no-param-reassign': 'error',
    'no-redeclare': 'error',
    'no-restricted-imports': 'off',
    'no-sequences': 'error',
    'no-shadow': 'error',
    'no-sparse-arrays': 'error',
    'no-template-curly-in-string': 'error',
    'no-throw-literal': 'error',
    'no-underscore-dangle': 'error',
    'no-unsafe-finally': 'error',
    'no-unused-expressions': 'error',
    'no-unused-labels': 'error',
    'no-unused-vars': 'off',
    'no-use-before-define': 'off',
    'no-var': 'error',
    'no-void': ['error', { allowAsStatement: true }],
    'object-shorthand': 'error',
    'one-var': ['error', 'never'],
    'prefer-const': 'error',
    'prefer-object-spread': 'error',
    'prefer-template': 'error',
    radix: 'error',
    'use-isnan': 'error',
    'valid-typeof': 'off',
    yoda: 'error',

    // Replaces no-undef-init, which oxlint does not implement.
    'unicorn/no-useless-undefined': 'error',

    'import/no-default-export': 'off',

    // TypeScript rules (the type-aware ones need `options.typeAware: true`)
    'typescript/adjacent-overload-signatures': 'error',
    'typescript/array-type': ['error', { default: 'array' }],
    'typescript/await-thenable': 'error',
    'typescript/consistent-type-assertions': 'error',
    'typescript/consistent-type-definitions': 'error',
    'typescript/dot-notation': 'error',
    'typescript/explicit-member-accessibility': [
      'error',
      {
        accessibility: 'explicit',
        overrides: {
          constructors: 'off',
          parameterProperties: 'no-public',
        },
      },
    ],
    'typescript/method-signature-style': ['error', 'method'],
    'typescript/no-dynamic-delete': 'error',
    'typescript/no-empty-object-type': ['error', { allowObjectTypes: 'always' }],
    'typescript/no-explicit-any': 'error',
    'typescript/no-extraneous-class': 'error',
    'typescript/no-floating-promises': 'error',
    'typescript/no-for-in-array': 'error',
    'typescript/no-inferrable-types': 'off',
    'typescript/no-misused-new': 'error',
    'typescript/no-namespace': 'off',
    'typescript/no-non-null-assertion': 'error',
    'typescript/no-require-imports': 'error',
    'typescript/no-restricted-types': [
      'error',
      {
        types: {
          Object: { message: 'Use object instead.' },
          Boolean: { message: 'Use boolean instead.' },
          Number: { message: 'Use number instead.' },
          Symbol: { message: 'Use symbol instead.' },
          Function: { message: 'Use an explicit function type instead, like `() => void`.' },
        },
      },
    ],
    'typescript/no-this-alias': 'error',
    'typescript/no-unnecessary-boolean-literal-compare': 'error',
    'typescript/no-unnecessary-qualifier': 'error',
    'typescript/no-unnecessary-type-arguments': 'error',
    'typescript/no-unsafe-argument': 'error',
    'typescript/no-unsafe-assignment': 'error',
    'typescript/no-unsafe-call': 'error',
    'typescript/no-unsafe-member-access': 'error',
    'typescript/no-unsafe-return': 'error',
    'typescript/prefer-for-of': 'error',
    'typescript/prefer-function-type': 'error',
    'typescript/prefer-namespace-keyword': 'error',
    'typescript/prefer-readonly': 'error',
    'typescript/promise-function-async': 'error',
    'typescript/restrict-plus-operands': 'error',
    'typescript/return-await': ['error', 'never'],
    'typescript/strict-boolean-expressions': 'error',
    'typescript/triple-slash-reference': [
      'error',
      { path: 'always', types: 'prefer-import', lib: 'always' },
    ],
    'typescript/unbound-method': 'error',
    'typescript/unified-signatures': 'error',
  },
};
