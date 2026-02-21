// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require("eslint-config-expo/flat");
const ts = require('typescript');

module.exports = defineConfig([
  expoConfig,
 { files: ["**/*.ts"],
		plugins: ["@typescript-eslint"],
    rules: {
			"quotes": [2, "double", {avoidEscape: true}]
		}
    
  },
  {
    ignores: ["**/*.js"],
  }
]);
