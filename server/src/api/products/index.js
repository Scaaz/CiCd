const { Router } = require('express');
const Product = require('./model');

const router = Router();

router.get('/', (req, res) => {
    Product.findAll()
        .then(products => {
            res.status(200).json(products);
        })
        .catch(() => {
            console.error('Product query failed');
            res.status(500).json({ error: 'Products unavailable' });
        });
});

module.exports = router;
