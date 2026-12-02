module.exports = {
  extends: ['next/core-web-vitals', 'prettier'],
  rules: {
    '@typescript-eslint/no-unused-vars': ['warn'],
    'no-console': ['warn', { allow: ['error', 'info', 'warn'] }],
  },
};
