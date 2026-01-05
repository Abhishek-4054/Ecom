# E-Commerce Application

A full-stack e-commerce application built with React, Node.js, Express, and PostgreSQL.

## Features

- Product Catalog
- Shopping Cart
- Checkout Flow
- Admin capabilities (Backend ready)

## Prerequisites

- Node.js (v20 or newer)
- PostgreSQL

## Setup for Local Development

1.  **Clone the repository** (or download the files).

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Database Setup**:
    - Make sure you have a PostgreSQL database running.
    - Create a `.env` file in the root directory (copy `.env.example`).
    - Add your database connection string to `.env`:
        ```
        DATABASE_URL=postgresql://username:password@localhost:5432/ecommerce_db
        ```

4.  **Push Database Schema**:
    ```bash
    npm run db:push
    ```

5.  **Run the application**:
    ```bash
    npm run dev
    ```
    The server will start on port 5000. Open `http://localhost:5000` in your browser.

## Scripts

- `npm run dev`: Starts the backend server and frontend builder in development mode.
- `npm run build`: Builds the frontend for production.
- `npm start`: Starts the production server.
- `npm run db:push`: Pushes the Drizzle schema to the database.
