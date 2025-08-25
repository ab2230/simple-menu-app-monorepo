# Food Ordering API (Backend)

Node.js + Express backend for a food ordering app. Uses mock data for menu and in-memory storage for orders.

## Features

Menu

  GET /menu — View full menu

  GET /menu/:id — View a single menu item

  POST /menu — Add a menu item (optional)

  PUT /menu/:id — Update a menu item (optional)

Orders

  POST /order — Create an order

  GET /order/:id — View an order by ID

Handles errors and unknown routes

Uses mock data: data/menuData.js