import express, { Express, Request, Response, Router } from 'express';
import pool from './db';
import { Room } from './models/room';
import { Booking } from './models/booking';
import path from 'path';

const app: Express = express();
app.use(express.json());
const port = process.env.PORT || 3000;

const apiRouter: Router = express.Router();

apiRouter.get('/rooms', async (req: Request, res: Response) => {
  try {
    const result = await pool.query('SELECT * FROM rooms');
    const rooms: Room[] = result.rows;
    res.json(rooms);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

apiRouter.get('/rooms/:id/bookings', async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { date } = req.query;
        const result = await pool.query('SELECT * FROM bookings WHERE room_id = $1 AND start_time::date = $2', [id, date]);
        const bookings: Booking[] = result.rows;
        res.json(bookings);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

apiRouter.post('/bookings', async (req: Request, res: Response) => {
    try {
        const { roomId, userId, startTime, endTime } = req.body;

        // Check for overlapping bookings
        const overlappingBookings = await pool.query(
            'SELECT * FROM bookings WHERE room_id = $1 AND (start_time, end_time) OVERLAPS ($2, $3)',
            [roomId, startTime, endTime]
        );

        if (overlappingBookings.rows.length > 0) {
            return res.status(409).send('The room is already booked for the selected time slot.');
        }

        const result = await pool.query(
            'INSERT INTO bookings (room_id, user_id, start_time, end_time) VALUES ($1, $2, $3, $4) RETURNING *',
            [roomId, userId, startTime, endTime]
        );
        const newBooking: Booking = result.rows[0];
        res.status(201).json(newBooking);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

apiRouter.get('/user/bookings', async (req: Request, res: Response) => {
    try {
        // In a real app, you would get the user ID from the session or token
        const userId = 1; // Hardcoded user ID
        const result = await pool.query('SELECT b.*, r.name as room_name FROM bookings b JOIN rooms r ON b.room_id = r.id WHERE b.user_id = $1', [userId]);
        const bookings = result.rows.map(booking => ({
            ...booking,
            startTime: booking.start_time.toISOString(),
            endTime: booking.end_time.toISOString()
        }));
        res.json(bookings);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});


// Serve frontend
app.use(express.static(path.join(process.cwd(), 'client/build')));

app.use('/api', apiRouter);

app.get(/^(?!\/api).*/, (req, res) => {
    res.sendFile(path.join(process.cwd(), 'client/build', 'index.html'));
});


app.listen(port, () => {
  console.log(`⚡️[server]: Server is running at http://localhost:${port}`);
});
