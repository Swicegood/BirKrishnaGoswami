const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const config = getDefaultConfig(__dirname);
// Linked local worktrees may share installed packages outside the project root.
const installedModules = path.dirname(path.dirname(require.resolve('react-native/package.json')));
if (installedModules !== path.join(__dirname, 'node_modules')) {
  config.watchFolders = [...(config.watchFolders || []), installedModules];
  config.resolver.nodeModulesPaths = [path.join(__dirname, 'node_modules'), installedModules];
}
module.exports = config;
