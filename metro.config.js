const path = require('path');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// Добавляем резолверы для Node.js модулей
config.resolver = {
  ...config.resolver,
  // Кастомный resolve request для jose - форсируем использование browser версии
  resolveRequest: (context, moduleName, platform) => {
    // Если это jose, используем browser версию напрямую
    if (moduleName === 'jose') {
      const browserPath = path.resolve(__dirname, 'node_modules', 'jose', 'dist', 'browser', 'index.js');
      return {
        filePath: browserPath,
        type: 'sourceFile',
      };
    }
    // Fallback на стандартный резолвер
    return context.resolveRequest(context, moduleName, platform);
  },
  extraNodeModules: {
    util: require.resolve('util'),
    stream: require.resolve('readable-stream'),
    crypto: require.resolve('crypto-browserify'),
    buffer: require.resolve('buffer'),
    process: require.resolve('process/browser'),
    zlib: require.resolve('browserify-zlib'),
    path: require.resolve('path-browserify'),
    http: require.resolve('empty-module'),
    https: require.resolve('empty-module'),
    events: require.resolve('events'),
  },
};

module.exports = config;
