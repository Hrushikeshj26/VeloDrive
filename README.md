# VeloDrive

A full-stack MERN car rental web application where customers can browse vehicles, inspect pricing and details, and submit rental booking enquiries, while administrators can manage cars and review incoming booking requests.

## Demo

![VeloDrive UI Demo](./client/src/assets/demo.png)

## Overview

VeloDrive separates the client and API layers into `frontend/` and `backend/`, using JWT-based authentication for protected workflows and Mongoose schemas to model users, admins, vehicles, and rental enquiries.

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS v4, React Router DOM, Lucide icons.
- **Backend:** Node.js, Express.js, MongoDB, Mongoose.
- **Auth & Security:** JSON Web Tokens (JWT), password hashing (e.g., `bcrypt`), environment-based CORS/config

## Key Features

- **Customer Flow**
  - Account registration and login
  - Browse and explore available rental cars
  - View vehicle specifications, details, and pricing
  - Submit rental booking enquiries
  - Planned user dashboard with active and past booking history and booking status tracking
  - Planned multi-facet search and filtering (transmission, fuel type, price range, availability)
- **Admin Flow**
  - Admin authentication and protected management access
  - Add, update, and remove vehicles
  - Review and manage rental enquiries
  - Planned dedicated admin analytics and fleet status dashboard
- **Payments & Lifecycle**
  - Planned Razorpay payment integration and booking confirmation receipts
  - Planned booking status lifecycle (`pending`, `approved`, `rejected`, `completed`)

## Database Collections

| Collection      | Purpose                                                  |
| :-------------- | :------------------------------------------------------- |
| `users`         | Registered customer profiles and authentication data     |
| `admin`         | Administrator accounts and access credentials            |
| `cars`          | Vehicle metadata, availability, images, and rental rates |
| `rentalenquiry` | Submitted booking enquiries, dates, and status tracking  |

## Getting Started

### Prerequisites

- **Node.js** (LTS recommended) and **npm**
- **MongoDB** (Atlas cluster or local MongoDB instance)
- **Git**

### 1. Clone the Repository

```bash
git clone <YOUR_REPOSITORY_URL>
cd VeloDrive
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create `backend/.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_strong_random_secret
```

Start the backend server:

```bash
npm run dev
```

### 3. Frontend Setup

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local Vite URL printed in the terminal (typically `http://localhost:5173`) and verify it communicates with `http://localhost:5000`.

## API Surface (High-Level)

Exact paths depend on your route mounts in `backend/server.js`:

- **Auth:** Register, login, and token validation for users/admins
- **Cars:** List vehicles, fetch single car details, and (admin) create/update/delete listings
- **Enquiries:** Submit rental enquiries (user) and list/update enquiry statuses (admin)

## Author

**Hrushikesh Jadhav**

- GitHub: [Hrushikeshj26](https://github.com/Hrushikeshj26)
