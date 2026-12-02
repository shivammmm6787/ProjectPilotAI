const { createApiApp } = require('./_apiApp.cjs');

const app = createApiApp();

module.exports = function handler(req, res) {
  return app(req, res);
};
