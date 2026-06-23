module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ['babel-preset-expo', { jsxRuntime: 'automatic' }],
      ['@babel/preset-typescript', { allowNamespaces: true }],
    ],
    plugins: [
      [
        'module-resolver',
        {
          alias: {
            '@': './src',
            '@types': './src/types',
            '@components': './src/components',
            '@registry': './src/registry',
            '@engine': './src/engine',
            '@state': './src/state',
            '@utils': './src/utils',
            '@hooks': './src/hooks',
            '@payloads': './src/payloads',
            '@src': './src',
          },
        },
      ],
    ],
  };
};
