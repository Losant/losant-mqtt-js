import config from '@losant/eslint-config-losant/env/node.js';

export default [
  ...config,
  { ignores: ['examples/'] },
  {
    languageOptions: {
      globals: {
        expect: 'readonly',
        jest: 'readonly'
      }
    }
  }
];
