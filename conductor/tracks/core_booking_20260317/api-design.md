# API Design: Meeting Room Booking

This document outlines the design of the API endpoints for the meeting room booking application.

## Resources

- **Room**: Represents a meeting room available for booking.
- **Booking**: Represents a reservation of a room for a specific time slot.

## Endpoints

### Rooms

- **GET /api/rooms**
  - **Description**: Get a list of all meeting rooms.
  - **Response**:
    ```json
    [
      {
        "id": 1,
        "name": "Room 1",
        "capacity": 10
      },
      {
        "id": 2,
        "name": "Room 2",
        "capacity": 5
      }
    ]
    ```

- **GET /api/rooms/:id/bookings**
  - **Description**: Get the booking status of a room for a specific day.
  - **Query Parameters**:
    - `date`: The date to check for bookings (YYYY-MM-DD).
  - **Response**:
    ```json
    [
      {
        "id": 1,
        "startTime": "2026-03-17T09:00:00.000Z",
        "endTime": "2026-03-17T10:00:00.000Z",
        "userId": 123
      }
    ]
    ```

### Bookings

- **POST /api/bookings**
  - **Description**: Book a meeting room.
  - **Request Body**:
    ```json
    {
      "roomId": 1,
      "startTime": "2026-03-17T10:00:00.000Z",
      "endTime": "2026-03-17T11:00:00.000Z"
    }
    ```
  - **Response**:
    - `201 Created` on success.
    - `400 Bad Request` if the room is already booked for the requested time.
    - `404 Not Found` if the room does not exist.

- **GET /api/me/bookings**
  - **Description**: Get a list of the current user's bookings.
  - **Response**:
    ```json
    [
      {
        "id": 1,
        "roomId": 1,
        "startTime": "2026-03-17T10:00:00.000Z",
        "endTime": "2026-03-17T11:00:00.000Z"
      }
    ]
    ```
