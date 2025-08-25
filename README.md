Monorepo: Expo (React Native) Frontend & Node.js Backend
Overview

This project consists of:

Frontend (Expo React Native): A simple 4–screen app with Menu, Menu Detail, Cart, and Order features. Each feature manages its own state using Redux. Navigation is implemented with a bottom tab navigator, and UI is built with basic components.

Backend (Node.js/Express): Provides APIs for menu and order. It supports GET, POST, PUT, and DELETE operations. Currently, it serves dummy data instead of connecting to MongoDB, as the backend is intended to be easily deployed to Render without additional setup.

The integration between frontend and backend is minimal:

Menu data is fetched from the backend API.

Orders are handled locally in the frontend.

Running the Project
1. Backend

Navigate to the backend folder.

Install dependencies:

npm install


Start the backend server:

npm run dev


The API will be available at http://localhost:<PORT>.

2. Frontend

Navigate to the frontend (Expo) folder.

Install dependencies:

npm install


Configure the API base URL:

Option A: Create a .env file and set the backend API endpoint (e.g. EXPO_PUBLIC_API_BASE_URL=http://localhost:<PORT>).

Option B: Use the deployed Render backend URL.

Start the Expo app:

npm start


Run on your device/emulator:

iOS:

npm run ios


Android:

npm run android

Notes

Backend is designed for simplicity and not connected to a database.

Intended use case is demo/testing of menu and order flow.