# CRAMS

CRAMS (Classroom Room Availability and Management System) helps students find available classrooms and labs across campus.

## Run locally

### Prerequisites

- Node.js 20 or later and npm
- MongoDB running locally, or a MongoDB Atlas connection string

### Setup

1. Clone the repository and install dependencies:

   ```sh
   git clone https://github.com/pujithasree10-spec/crams-room-availability-monitoring-system.git
   cd crams-room-availability-monitoring-system
   npm install
   ```

2. Create a `.env` file in the project root and set your MongoDB connection string:

   ```env
   MONGODB_URI=mongodb://127.0.0.1:27017/crams
   ```

   If you use MongoDB Atlas, replace the local URI with your Atlas connection string. Keep `.env` private; do not commit credentials.

3. Populate the database with the included sample classrooms and timetable:

   ```sh
   npx tsx server/seedClassrooms.js
   npx tsx server/seedTimetable.js
   ```

4. Start the backend in one terminal:

   ```sh
   node server/server.js
   ```

5. In a second terminal, start the frontend:

   ```sh
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

The frontend uses the local backend at `http://localhost:5000`. Keep the backend running while using room availability search.

## Build

```sh
npm run build
```
