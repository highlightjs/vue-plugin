const assert = require('assert');
const { createSSRApp } = require('vue');
const plugin = require('@highlightjs/vue-plugin');

const app = createSSRApp({});
app.use(plugin);
assert.strictEqual(typeof plugin.install, 'function');
assert.ok(plugin.component);
assert.strictEqual(app.component('highlightjs'), plugin.component);
