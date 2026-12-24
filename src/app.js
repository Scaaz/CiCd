const { apiRoot } = require('./config');
const express = require('./services/express');
const api = require('./api');

const app = express(api, apiRoot);

module.exports = app;
