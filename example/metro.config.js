// Loads the library from the parent folder (file:..) while making sure
// react / react-native resolve from this app, not the library's own
// node_modules. Two copies of React would break hooks at runtime.
const path = require("path");
const { getDefaultConfig } = require("expo/metro-config");

const projectRoot = __dirname;
const packageRoot = path.resolve(projectRoot, "..");
const appNodeModules = path.resolve(projectRoot, "node_modules");

const singletons = ["react", "react-native", "react-native-view-shot"];
const escapedRoot = packageRoot.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const config = getDefaultConfig(projectRoot);
config.watchFolders = [packageRoot];
config.resolver.blockList = singletons.map(
  (name) => new RegExp(`${escapedRoot}/node_modules/${name}(/.*)?$`)
);
config.resolver.extraNodeModules = {
  "react-native-android-widgets": packageRoot,
  ...Object.fromEntries(
    singletons.map((name) => [name, path.resolve(appNodeModules, name)])
  ),
};
config.resolver.nodeModulesPaths = [appNodeModules];

module.exports = config;
