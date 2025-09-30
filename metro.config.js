const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');
const os = require('os');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

const asyncRequirePath = require.resolve(
    '@expo/metro-config/build/async-require.js'
);

config.resolver = {
    ...config.resolver,
    nodeModulesPaths: [path.resolve(__dirname, 'node_modules')],
    extraNodeModules: {
        '@expo/metro-config/build/async-require.js': asyncRequirePath,
    },
    resolveRequest: (context, moduleName, platform) => {
        if (
            moduleName === '@expo/metro-config/build/async-require.js' ||
            moduleName.endsWith('/@expo/metro-config/build/async-require.js') ||
            path.basename(moduleName) === 'async-require.js'
        ) {
            return {
                type: 'sourceFile',
                filePath: asyncRequirePath,
            };
        }
        const defaultResolve = context.resolveRequest
            ? context.resolveRequest
            : require('metro-resolver').resolve;
        return defaultResolve(context, moduleName, platform);
    },
};

config.projectRoot = __dirname;
config.watchFolders = [
    __dirname,
    path.resolve(os.homedir(), 'node_modules'),
    path.resolve(os.homedir(), 'MobileCryptoCardProd', 'node_modules'),
];

module.exports = config;
