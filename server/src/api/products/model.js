const mysql = require('mysql2/promise');
const { db } = require('../../config');

let pool;

exports.findAll = async () => {
    if (!db.host || !db.name || !db.user || !db.pswd) {
        throw new Error('Missing database configuration');
    }
    pool ??= mysql.createPool({
        host: db.host,
        port: Number(db.port || 3306),
        user: db.user,
        password: db.pswd,
        database: db.name,
        connectionLimit: 5,
        queueLimit: 20
    });
    const [rows] = await pool.query(
        'SELECT product_id AS id, product_name AS productName, price FROM product'
    );
    return rows;
};
