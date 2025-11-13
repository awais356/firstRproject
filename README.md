# Care Connections - Shelter Management System

A comprehensive shelter management system for managing client data, volunteers, staff, referrals, and more.

## Features

- **Client Management**: Complete client data tracking with case notes, medical information, and document management
- **Volunteer Management**: Track volunteers, their availability, skills, hours worked, and training
- **Staff Management**: Staff accounts with role-based permissions
- **Referral System**: Manage referrals to external organizations with tracking and follow-ups
- **Excel Import**: Import client and volunteer data from Excel files
- **Dashboard**: Overview statistics and recent activity

## Tech Stack

- **Backend**: Node.js, Express, Mongoose (MongoDB)
- **Frontend**: React (to be implemented)
- **File Processing**: XLSX for Excel import

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)

### Installation

1. Install dependencies:
```bash
npm run install-all
```

2. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

3. Update `.env` with your MongoDB connection string:
```
MONGODB_URI=mongodb://localhost:27017/careconnections
```

4. Start the development server:
```bash
npm run dev
```

The API server will run on `http://localhost:5000`

## API Endpoints

### Clients
- `GET /api/clients` - Get all clients (supports pagination, search, status filter)
- `GET /api/clients/:id` - Get single client
- `POST /api/clients` - Create new client
- `PUT /api/clients/:id` - Update client
- `DELETE /api/clients/:id` - Delete client
- `POST /api/clients/:id/notes` - Add case note

### Volunteers
- `GET /api/volunteers` - Get all volunteers
- `GET /api/volunteers/:id` - Get single volunteer
- `POST /api/volunteers` - Create new volunteer
- `PUT /api/volunteers/:id` - Update volunteer
- `DELETE /api/volunteers/:id` - Delete volunteer
- `PATCH /api/volunteers/:id/hours` - Update hours worked

### Staff
- `GET /api/staff` - Get all staff
- `GET /api/staff/:id` - Get single staff member
- `POST /api/staff` - Create new staff member
- `PUT /api/staff/:id` - Update staff member
- `DELETE /api/staff/:id` - Delete staff member

### Referrals
- `GET /api/referrals` - Get all referrals
- `GET /api/referrals/:id` - Get single referral
- `POST /api/referrals` - Create new referral
- `PUT /api/referrals/:id` - Update referral
- `DELETE /api/referrals/:id` - Delete referral

### Import
- `POST /api/import/clients` - Import clients from Excel file
- `POST /api/import/volunteers` - Import volunteers from Excel file

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics

## Excel Import Format

### Clients Import
Expected columns (case-insensitive):
- First Name / FirstName / first_name
- Last Name / LastName / last_name
- Email
- Phone
- Date of Birth / DOB / date_of_birth
- Gender
- Address / Street
- City
- State
- Zip / Zip Code
- Status
- Intake Date / IntakeDate

### Volunteers Import
Expected columns (case-insensitive):
- First Name / FirstName / first_name
- Last Name / LastName / last_name
- Email (required)
- Phone
- Date of Birth / DOB
- Address / Street
- City
- State
- Zip / Zip Code
- Skills (comma-separated)
- Status
- Start Date

## Project Structure

```
├── server/
│   ├── index.js          # Express server setup
│   ├── models/           # Mongoose models
│   │   ├── Client.js
│   │   ├── Volunteer.js
│   │   ├── Staff.js
│   │   └── Referral.js
│   └── routes/           # API routes
│       ├── clients.js
│       ├── volunteers.js
│       ├── staff.js
│       ├── referrals.js
│       ├── import.js
│       └── dashboard.js
├── client/               # React frontend (to be implemented)
├── package.json
└── README.md
```

## Development

- `npm run dev` - Run both server and client in development mode
- `npm run server` - Run only the server
- `npm run client` - Run only the client (when implemented)

## License

ISC

