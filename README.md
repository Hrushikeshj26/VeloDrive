# VeloDrive

A full-stack MERN car rental web application where customers can browse vehicles, check live pricing and availability, book a car with Razorpay payment, and track their bookings. Admins manage the fleet and review/approve booking enquiries from a dedicated console.

## Demo

![VeloDrive UI Demo](./client/src/assets/demo.png)

## Overview

VeloDrive separates the UI (`client/`) and API (`server/`):

- **Customers** register/login (JWT in an HTTP-only cookie), browse cars, view details, book with Razorpay, and see their bookings in **My Bookings**.
- **Admins** log in separately, view dashboard stats, add/edit/delete cars, toggle availability, and approve/reject/complete enquiries.
- **Payments** use Razorpay Checkout with **server-side order creation** and **HMAC signature verification** (never trust amounts sent from the browser).

## Tech Stack

- **Frontend:** React 19, Vite, Tailwind CSS v4, React Router DOM, Lucide icons, react-hot-toast.
- **Backend:** Node.js, Express 5, MongoDB, Mongoose, JWT auth, `bcryptjs`, `cookie-parser`, `cors`, `dotenv`, `razorpay`.
- **Payments:** Razorpay Checkout + signature verification on the server.

## Key Features

- Customer registration/login and persistent session via HTTP-only cookie
- Browse fleet with search + filters (category, transmission, fuel, price, availability)
- Car details page
- Booking drive option: **Self-drive** or **With driver** (chauffeur add-on: ₹500/day, added server-side to the fare)
- Customer KYC: Aadhaar number and driving licence saved in **Settings** and required (with server-side validation) when booking; visible to admins in Enquiries
- Razorpay-powered booking flow:
  1. Server calculates rental days, fare, driver fee (if any) and refundable deposit
  2. Razorpay order is created server-side
  3. Checkout opens in the browser
  4. Server verifies the payment signature and marks the booking paid
- My Bookings page with booking status, payment status and receipt details
- Downloadable PDF invoice after successful payment and from My Bookings
- Admin console:
  - Dashboard with live fleet/enquiry/payment stats
  - Add / edit / delete cars and toggle availability
  - Review enquiries and update status (`pending`, `approved`, `rejected`, `completed`)

## Project Structure

```text
client/                 React + Vite frontend
  src/
    pages/              Customer + admin pages
    components/         Shared UI (Navbar, CarCard, RequireUser, ...)
    context/            AuthContext (session state)
    services/api.js     All backend API calls
    utils/razorpay.js   Loads Razorpay Checkout script on demand
server/                 Express + MongoDB backend
  controllers/          auth, cars, enquiries, payments
  models/               User, Admin, Car, RentalEnquiry
  routes/               /api/auth, /api/cars, /api/enquiries, /api/payments
  middleware/           JWT auth guards (requireUser / requireAdmin)
```

## Getting Started

### Prerequisites

- Node.js (LTS) and npm
- MongoDB (local instance or Atlas connection string)
- Razorpay account (Test Mode is enough for development)

### 1) Backend setup

```bash
cd server
npm install
cp .env.example .env
```

Fill in `server/.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/veloDrive
JWT_SECRET=your_long_random_secret
CLIENT_URL=http://localhost:5173
NODE_ENV=development

# From Razorpay Dashboard -> Account & Settings -> API Keys
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxx
RAZORPAY_KEY_SECRET=xxxxxxxxxxxxxxxxxxxxxxxx
```

Create the first admin (default `admin` / `admin@1234`):

```bash
node seedAdmin.js
```

Start the API:

```bash
npm run dev
```

> **Demo payment mode:** if `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET` are left blank in a non-production environment (`NODE_ENV=development`), bookings automatically use a simulated payment flow so the full customer receipt, My Bookings and admin Enquiries flow can be tested. The booking is marked as **paid** without opening Razorpay Checkout. Add real test keys to switch back to live Razorpay Checkout automatically.

### 2) Frontend setup

```bash
cd client
npm install
cp .env.example .env   # optional, defaults to http://localhost:5000
npm run dev
```

Open the Vite URL (usually `http://localhost:5173`).

## Environment Variables

### `server/.env`

| Variable | Purpose |
| :--- | :--- |
| `PORT` | Backend port (default `5000`) |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign/verify JWT tokens |
| `CLIENT_URL` | Allowed CORS origin (frontend URL) |
| `NODE_ENV` | `development` or `production` |
| `RAZORPAY_KEY_ID` | Public Razorpay key id |
| `RAZORPAY_KEY_SECRET` | Secret Razorpay key (server only) |

### `client/.env`

| Variable | Purpose |
| :--- | :--- |
| `VITE_API_URL` | Backend base URL (default `http://localhost:5000`) |

## API Surface

- **Auth**
  - `POST /api/auth/register`
  - `POST /api/auth/login`
  - `POST /api/auth/admin/login`
  - `GET /api/auth/me`
  - `POST /api/auth/logout`
- **Cars**
  - `GET /api/cars` (public)
  - `GET /api/cars/:id` (public)
  - `POST /api/cars` (admin)
  - `PATCH /api/cars/:id` (admin)
  - `DELETE /api/cars/:id` (admin)
- **Enquiries**
  - `GET /api/enquiries/mine` (customer)
  - `GET /api/enquiries` (admin, optional `?status=pending`)
  - `PATCH /api/enquiries/:id/status` (admin)
- **Payments**
  - `POST /api/payments/create-order` (customer)
  - `POST /api/payments/verify` (customer)

## Database Collections

| Collection | Purpose |
| :--- | :--- |
| `users` | Customer profiles and hashed passwords |
| `admins` | Admin accounts |
| `cars` | Vehicle metadata, availability, images and rental rates |
| `rentalenquiries` | Booking requests, payment records, statuses and notes |

## Payment Flow Notes (for learning)

1. **`create-order`**: the client sends car + dates. The server validates dates, computes `estimatedFare`, `securityDeposit` and total, creates a Razorpay order, then saves a `RentalEnquiry` with `paymentStatus: "unpaid"`.
2. **Razorpay Checkout** opens on the client with the returned order id and public key.
3. **`verify`**: Razorpay returns `razorpay_order_id`, `razorpay_payment_id` and `razorpay_signature`. The server computes `HMAC_SHA256(order_id + "|" + payment_id, key_secret)` and compares it. Only if the signature matches does it mark the booking as `paymentStatus: "paid"`.

## Author

**Hrushikesh Jadhav**

- GitHub: [Hrushikeshj26](https://github.com/Hrushikeshj26)
