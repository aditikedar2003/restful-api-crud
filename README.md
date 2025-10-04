# RESTful API CRUD

This is a simple **RESTful API** built with **Node.js, Express, and MongoDB**.

## Features
- Create, Read, Update, Delete items
- MongoDB Atlas for database
- CORS enabled for frontend or API testing

## API Endpoints

| Method | Endpoint           | Description             |
|--------|------------------|-------------------------|
| GET    | /api/items        | Get all items           |
| POST   | /api/items        | Create a new item       |
| PUT    | /api/items/:id    | Update an item by ID    |
| DELETE | /api/items/:id    | Delete an item by ID    |

## Run Locally
```bash
npm install
node server.js
