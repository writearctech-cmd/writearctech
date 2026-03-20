"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const pg_1 = require("pg");
const pool = new pg_1.Pool({
    user: 'user',
    host: 'localhost',
    database: 'booking_db',
    password: 'password',
    port: 5432,
});
exports.default = pool;
