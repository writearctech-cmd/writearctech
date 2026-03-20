import request from 'supertest';
import express from 'express';
import { Room } from '../src/models/room';
import { Booking } from '../src/models/booking';

const app = express();
app.use(express.json());

const rooms: Room[] = [
  { id: 1, name: 'Room 1', capacity: 10 },
  { id: 2, name: 'Room 2', capacity: 5 },
];

const bookings: Booking[] = [
    { id: 1, roomId: 1, userId: 1, startTime: new Date('2026-03-18T10:00:00'), endTime: new Date('2026-03-18T11:00:00') },
    { id: 2, roomId: 1, userId: 2, startTime: new Date('2026-03-18T14:00:00'), endTime: new Date('2026-03-18T15:00:00') },
    { id: 3, roomId: 2, userId: 1, startTime: new Date('2026-03-18T12:00:00'), endTime: new Date('2026-03-18T13:00:00') },
];

app.get('/rooms', (req, res) => {
  res.json(rooms);
});

app.get('/rooms/:id/bookings', (req, res) => {
    const roomId = parseInt(req.params.id, 10);
    const roomBookings = bookings.filter(b => b.roomId === roomId);
    res.json(roomBookings);
});

app.post('/bookings', (req, res) => {
    const newBooking: Booking = req.body;
    newBooking.id = bookings.length + 1;
    bookings.push(newBooking);
    res.status(201).json(newBooking);
});

app.get('/users/:id/bookings', (req, res) => {
    const userId = parseInt(req.params.id, 10);
    const userBookings = bookings.filter(b => b.userId === userId);
    res.json(userBookings);
});

describe('GET /rooms', () => {
  it('should return a list of rooms', async () => {
    const response = await request(app).get('/rooms');
    expect(response.status).toBe(200);
    expect(response.body).toEqual(rooms);
  });
});

describe('GET /rooms/:id/bookings', () => {
    it('should return a list of bookings for a specific room', async () => {
        const response = await request(app).get('/rooms/1/bookings');
        expect(response.status).toBe(200);
        const expectedBookings = bookings.filter(b => b.roomId === 1).map(b => ({
            ...b,
            startTime: b.startTime.toISOString(),
            endTime: b.endTime.toISOString(),
        }));
        expect(response.body).toEqual(expectedBookings);
    });
});

describe('POST /bookings', () => {
    it('should create a new booking', async () => {
        const newBooking = {
            roomId: 2,
            userId: 2,
            startTime: new Date('2026-03-18T16:00:00'),
            endTime: new Date('2026-03-18T17:00:00'),
        };
        const response = await request(app)
            .post('/bookings')
            .send(newBooking);
        expect(response.status).toBe(201);
        expect(response.body).toHaveProperty('id');
        expect(response.body.roomId).toBe(newBooking.roomId);
    });
});

describe('GET /users/:id/bookings', () => {
    it('should return a list of bookings for a specific user', async () => {
        const response = await request(app).get('/users/1/bookings');
        expect(response.status).toBe(200);
        const expectedBookings = bookings.filter(b => b.userId === 1).map(b => ({
            ...b,
            startTime: b.startTime.toISOString(),
            endTime: b.endTime.toISOString(),
        }));
        expect(response.body).toEqual(expectedBookings);
    });
});
