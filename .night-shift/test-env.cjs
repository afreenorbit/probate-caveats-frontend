// Loaded by mocha (--require) so the unit tests run with one plain command, with no variables to set in a shell.
// The same values as "test:unit" in package.json.
process.env.NODE_ENV = 'testing';
process.env.LOG_LEVEL = 'error';
process.env.NODE_PATH = process.cwd();
require('node:module').Module._initPaths();
