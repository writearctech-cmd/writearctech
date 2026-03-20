import { Pool } from 'pg';

const pool = new Pool({
  user: 'user',
  host: 'localhost',
  database: 'booking_db',
  password: 'password',
  port: 5432,
});

export const db = {
  query: (text: string, params?: any[]) => pool.query(text, params),
};
