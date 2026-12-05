# CRAMS

CRAMS (Classroom Room Availability and Management System) helps students find available classrooms and labs across campus.

## Run locally

### Prerequisites

- Node.js 20 or later and npm
- MongoDB running locally, or a MongoDB Atlas connection string

On Windows PowerShell, if `npm` or `npx` is blocked by the script execution policy, use `npm.cmd` or `npx.cmd` instead (for example, `npm.cmd install` and `npx.cmd tsx server/seedClassrooms.js`).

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

## Troubleshooting

- If PowerShell blocks `npm` or `npx`, use the `.cmd` variants as described above; there is no need to change the execution policy.
- If the backend reports `querySrv ENOTFOUND`, the MongoDB Atlas hostname in `MONGODB_URI` cannot be resolved. Confirm the cluster still exists and copy its current connection string from Atlas. For local MongoDB, start the MongoDB service and use the local URI shown above.

## Build

```sh
npm run build
```
