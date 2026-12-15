# VeloDrive — Car Rental & Instant WhatsApp Booking Platform

A Full-stack car rental web application built with the MERN stack. Customers can filter available vehicles, calculate multi-day rental estimates, select pickup/drop-off hubs, and send pre-filled booking requests directly via WhatsApp or phone call—while the owner manages fleet availability, daily rates, and enquiries from a protected admin dashboard.

## Key Features

- **Instant WhatsApp & Call Conversion:** One-tap `tel:` and pre-filled `wa.me` booking links with a sticky mobile quick-contact bar.
- **Fleet Browsing & Smart Filtering:** Filter vehicles by category, transmission (Manual/Automatic), seating capacity, and real-time availability.
- **Automatic Rental Estimator:** Calculates total rental days, estimated base cost, and refundable deposit details from pickup and return dates.
- **No-Code Owner Admin Panel:** Protected by HTTP-only JWT cookie authentication to add/edit cars, toggle availability, update pickup hubs, and track enquiries in MongoDB.
- **Mobile-First & SEO-Ready:** Fast, responsive Tailwind CSS layout with semantic markup and clear local metadata.

## Tech Stack

- **Frontend:** React (Vite), Tailwind CSS, React Router
- **Backend:** Node.js, Express.js, Mongoose
- **Database:** MongoDB
- **Authentication:** JWT with HTTP-only cookies & bcryptjs
