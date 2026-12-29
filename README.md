# VeloDrive

A full-stack MERN car rental app where customers browse cars, book with or without a driver, complete KYC, pay online, download PDF invoices, and track bookings. Admins manage the fleet and booking requests from a dedicated console.

## Screenshots

<table>
  <tr>
    <td><img src="./client/src/assets/demo.png" alt="Home page" width="100%" /></td>
    <td><img src="./client/src/assets/demo2.png" alt="Fleet page" width="100%" /></td>
  </tr>
  <tr>
    <td><img src="./client/src/assets/demo3.png" alt="Booking page" width="100%" /></td>
    <td><img src="./client/src/assets/demo4.png" alt="My bookings" width="100%" /></td>
  </tr>
  <tr>
    <td><img src="./client/src/assets/demo5.png" alt="Admin dashboard" width="100%" /></td>
    <td><img src="./client/src/assets/demo6.png" alt="Admin enquiries" width="100%" /></td>
  </tr>
</table>

## Features

- **Customers:** browse and filter cars, choose self-drive or with-driver, save KYC, book and pay, view bookings, download PDF invoices.
- **Payments:** Razorpay checkout with server-side order creation and signature verification. Development falls back to demo payments when Razorpay keys are blank.
- **Admin:** dashboard stats, add/edit/delete cars, toggle availability, manage booking enquiries.
- **Auth:** separate customer and admin login, JWT stored in HTTP-only cookies.
- **Design:** responsive, modern blueprint-style UI with local car images.

## Tech Stack

**Frontend:** React 19, Vite, Tailwind CSS v4, React Router, Lucide, jsPDF  
**Backend:** Node.js, Express 5, MongoDB, Mongoose, JWT, Razorpay

## Quick Start

**Prerequisites:** Node.js and MongoDB running locally.

### 1. Backend

```bash
cd server
npm install
cp .env.example .env
node seedAdmin.js
node seedCars.js
npm run dev
```

### 2. Frontend

```bash
cd client
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:5173`.

## Demo Login

- **Admin:** `admin` / `admin@1234`
- **Customer:** register a new account from the sign-up page

## Environment Variables

| File | Variables |
| --- | --- |
| `server/.env` | `PORT`, `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`, `NODE_ENV`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` |
| `client/.env` | `VITE_API_URL` |

> Leave Razorpay keys blank in development to use demo payment mode. Add real test/live keys to enable Razorpay Checkout automatically.

## Author

**Hrushikesh Jadhav** · [GitHub](https://github.com/Hrushikeshj26)
