const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");
const path = require("path");

const config = getDefaultConfig(__dirname);

// Simplified resolver config - Expo defaults already handle ts/tsx
config.resolver.sourceExts = [...config.resolver.sourceExts, "mjs"];

module.exports = withNativeWind(config, {
  input: "./src/core/theme/global.css",
});
