const { test } = require('node:test');
const assert = require('node:assert/strict');
const app = require('../src/app');

test('API responses', async t => {
    const server = app.listen(0, '127.0.0.1');
    await require('node:events').once(server, 'listening');
    t.after(() => server.close());
    const url = 'http://127.0.0.1:' + server.address().port + '/api';
    const response = await fetch(url + '?page=1');
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { text: 'Hello world!', params: { page: '1' } });
    assert.equal(response.headers.get('x-powered-by'), null);
    assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
    assert.equal((await fetch(url + '/missing')).status, 404);
    const model = require('../src/api/products/model');
    const rows = [{ id: 1, productName: 'Book', price: 10 }];
    t.mock.method(model, 'findAll', async () => rows);
    assert.deepEqual(await (await fetch(url + '/products')).json(), rows);
    model.findAll.mock.mockImplementation(async () => { throw Error('internal detail'); });
    const error = await fetch(url + '/products');
    assert.equal(error.status, 500);
    assert.deepEqual(await error.json(), { error: 'Products unavailable' });
});
