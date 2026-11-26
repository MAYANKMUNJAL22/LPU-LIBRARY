# LPU Library Seat Booking — Frontend Prototype

## Run the website
1. Extract the ZIP file.
2. Open the `lpu_library_seat_booking` folder.
3. Double-click `index.html`, or open the folder in VS Code and use Live Server.

## Included
- Responsive landing page
- Library, date and time-slot selection
- Interactive 30-seat demo layout
- Available / selected / booked seat states
- Demo reservation code
- My Reservation section and cancellation
- `localStorage` persistence in the current browser

## Important limitation
This is a frontend demonstration only. It is **not connected to LPU's real library, student login, or live seat inventory**. Bookings are saved in the browser on the device where the site is opened. Multiple students using different devices will not see each other's bookings.

## To make it a real LPU system
You would need approval and coordination with the university/library, verified student authentication, an API/backend (for example Node.js or Python Flask), and a shared database (for example MySQL or PostgreSQL). The backend must check seat availability and create bookings atomically to prevent double-booking.
