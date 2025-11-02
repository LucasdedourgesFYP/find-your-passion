const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');

module.exports = (() => {
  const config = getDefaultConfig(__dirname);
  
  // Configuration pour NativeWind
  const withNativeWindConfig = withNativeWind(config, { input: './global.css' });
  
  // Configuration pour les assets SVG
  const { transformer, resolver } = withNativeWindConfig;
  
  config.transformer = {
    ...transformer,
    babelTransformerPath: require.resolve('react-native-svg-transformer'),
  };
  
  config.resolver = {
    ...resolver,
    assetExts: resolver.assetExts.filter((ext) => ext !== 'svg'),
    sourceExts: [...resolver.sourceExts, 'svg'],
  };
  
  return config;
})();
