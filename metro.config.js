const {getDefaultConfig, mergeConfig} = require('@react-native/metro-config')

/**
 * Metro configuration
 * https://facebook.github.io/metro/docs/configuration
 *
 * @type {import('metro-config').MetroConfig}
 */
// const config = {};

const config = {
    resolver: {
        extraNodeModules: {
            'react-dom': require.resolve('react-native'), // Alias react-dom to react-native
            // Alternatively, you could alias it to an empty module if react-native itself causes issues,
            // but aliasing to react-native is often preferred as it provides basic ReactDOM methods if needed.
            // 'react-dom': path.resolve(__dirname, 'empty-module.js'), // requires creating empty-module.js
        },
    },
}

const mergedConfig = mergeConfig(getDefaultConfig(__dirname), config)

module.exports = mergedConfig

// module.exports = mergeConfig(getDefaultConfig(__dirname), config);
