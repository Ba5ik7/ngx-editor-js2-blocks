const path = require('node:path');
const { copyFileSync, existsSync, mkdirSync } = require('node:fs');
const {
  withModuleFederationPlugin,
  shareAll,
} = require('@angular-architects/module-federation/webpack');

const shared = shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' });
const core = 'tmdjr-ngx-editor-js2.mjs';
const sibling = path.resolve(__dirname, '../../../ngx-editorjs2/dist/ngx-editor-js2/fesm2022', core);
const useLocalEditor = existsSync(sibling);
if (useLocalEditor) delete shared['@tmdjr/ngx-editor-js2'];

const config = withModuleFederationPlugin({
  name: 'demo',
  exposes: { './Component': './projects/demo/src/app/app.component.ts' },
  shared,
});

if (useLocalEditor) {
  // Resolve Angular and CDK from this demo. Importing from the sibling
  // workspace directly would load a second Angular injector.
  const local = path.resolve(__dirname, '../../dist/workshop-core', core);
  mkdirSync(path.dirname(local), { recursive: true });
  copyFileSync(sibling, local);
  config.resolve = {
    ...config.resolve,
    alias: { ...config.resolve?.alias, '@tmdjr/ngx-editor-js2$': local },
  };
}
module.exports = config;
