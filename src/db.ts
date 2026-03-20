
import { Pool } from 'pg';

const pool = new Pool({
  user: 'user',
  host: 'localhost',
  database: 'booking_db',
  password: 'password',
  port: 5432,
});

export default pool;
