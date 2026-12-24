const express = require('express');

const expressConfig = (api, apiRoot) => {
   const app = express();
   app.disable('x-powered-by');
   app.set('query parser', 'simple');
   app.set('json escape', true);
   app.use((req, res, next) => {
      res.set('X-Content-Type-Options', 'nosniff');
      next();
   });
   app.use(apiRoot, api);
   return app;
};

module.exports = expressConfig;
