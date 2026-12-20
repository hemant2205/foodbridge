# FoodBridge – Surplus Food Donation Platform
## Live Demo

- **Live Application:** https://foodbridge-frontend-maav.onrender.com
- **Backend API:** https://foodbridge-664w.onrender.com

The frontend and backend are deployed on Render,
with MongoDB Atlas for database management.

Note: The backend may take 50 seconds or more
to respond after a period of inactivity.
## Overview

FoodBridge is a full-stack web application designed to reduce
food waste by connecting restaurants and food donors with
non-governmental organizations (NGOs).

The platform enables donors to list surplus food and allows
NGOs to request and collect available donations through a
structured donation management workflow.

## Problem Statement

Large quantities of surplus food are wasted every day while
many communities struggle with food insecurity. FoodBridge
provides a centralized platform to bridge the gap between
food donors and NGOs.

## Key Features

### Food Donor
- User registration and login
- Create food donations
- Specify food quantity, type, pickup address and expiry time
- View and manage donations
- Accept NGO requests
- Track donation status
- Dashboard with donation statistics

### NGO
- User registration and login
- Browse available food donations
- Search by food name or pickup location
- Request available food
- Track request status
- Confirm food collection

### Authentication and Security
- JWT-based authentication
- Role-based access control
- Protected frontend routes
- Protected backend API endpoints
- Error handling and request validation

## Technology Stack

| Technology | Purpose |
|------------|---------|
| React.js | Frontend development |
| Vite | Frontend build tool |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | Database modeling |
| JWT | Authentication |
| Axios | API communication |
| React Router | Client-side routing |
| Lucide React | User interface icons |
| CSS | Responsive styling |
| Postman | API testing |
| Git | Version control |

## System Architecture

React Frontend
       |
       | REST API / Axios
       |
Node.js + Express.js
       |
       | Mongoose
       |
    MongoDB

## Application Workflow

1. A food donor registers and logs into the platform.
2. The donor creates a surplus food donation.
3. An NGO views available food donations.
4. The NGO submits a food request.
5. The donor accepts the request.
6. The NGO collects the food and confirms collection.
7. The donation status is updated to Collected.

### Donation Lifecycle

Available → Requested → Accepted → Collected

## Project Structure

```text
FoodBridge/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   └── server.js
│   ├── tests/
│   └── package.json
├── docs/
├── postman/
├── .gitignore
└── README.md
```

## API Endpoints

| Method | Endpoint | Access |
|--------|----------|--------|
| POST | /api/auth/register | Public |
| POST | /api/auth/login | Public |
| POST | /api/donations | Donor |
| GET | /api/donations/my-donations | Donor |
| GET | /api/donations/available | NGO |
| GET | /api/donations/my-requests | NGO |
| PATCH | /api/donations/:id/request | NGO |
| PATCH | /api/donations/:id/accept | Donor |
| PATCH | /api/donations/:id/collect | NGO |

## Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB or MongoDB Atlas
- Git

### Backend Setup

Open a terminal in the project directory.

```bash
cd server
npm install
```

Create a `.env` file inside the server directory and
configure the required MongoDB connection string, JWT
secret and server settings.

Start the backend:

```bash
node src/server.js
```

Backend URL:

http://localhost:5000

### Frontend Setup

Open a separate terminal in the project directory.

```bash
cd client
npm install
npm run dev
```

Frontend URL:

http://localhost:5173

Keep both frontend and backend servers running.

## Testing

The application was manually tested using Postman and
the browser.

| Test Case | Result |
|-----------|--------|
| User registration | Passed |
| User login | Passed |
| Create food donation | Passed |
| View available donations | Passed |
| Request food donation | Passed |
| Accept donation request | Passed |
| Confirm food collection | Passed |
| Unauthorized access | Passed |
| Role-based access control | Passed |
| Invalid donation status transition | Passed |
| Complete donor-NGO workflow | Passed |
| Frontend ESLint check | Passed |
| Frontend production build | Passed |

### Frontend Quality Checks

```bash
npm run lint
npm run build
```

## Future Enhancements

- Location-based donation recommendations
- Email and SMS notifications
- Food expiry reminders
- Admin dashboard
- Food donation analytics
- NGO verification
- Real-time status updates

## Social Impact

FoodBridge aims to reduce food waste, improve food
redistribution and encourage collaboration between
food donors and social organizations.

## Developer

Hemant Saini

Computer Engineering

## Conclusion

FoodBridge demonstrates practical full-stack development
using the MERN stack, including REST API development,
database integration, authentication, role-based access
control and a functional user interface.
