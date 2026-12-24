const app = require('./app');
const { ip, port } = require('./config');

if (require.main === module) {
   app.listen(port, ip, () => console.log('API listening on port', port));
}

module.exports = app;
