# Dharshini Full Stack Portfolio

A stylish editorial portfolio built around your actual project images.

## Included visual assets

1. `me.png` — profile image
2. `cmrproject1.jpeg` through `cmrproject5.jpeg` — AuraFields / CMR Hackfest images
3. `githubrepositories.jpeg` — GSSoC / open source visual
4. `1M1Bproject.png` — 1M1B Green Internship project

## Stack

Frontend: HTML, CSS, JavaScript
Backend: Node.js + Express
Database: MongoDB + Mongoose

## Run locally

1. Install Node.js.
2. Open a terminal in this project folder.
3. Run:

```bash
npm install
```

4. Copy `.env.example` to `.env`.
5. Put your MongoDB Atlas connection string in `MONGO_URI`.
6. Run:

```bash
npm run dev
```

7. Open `http://localhost:5000`.

## API

GET `/api/projects`
POST `/api/projects`
PUT `/api/projects/:id`
DELETE `/api/projects/:id`

The current landing page already works without project API data. The API is ready for the next step: connecting an admin dashboard and loading project cards dynamically from MongoDB.

## Before deployment

Change:
• `your-email@example.com`
• GitHub URL
• LinkedIn URL

For production, use MongoDB Atlas and deploy the Node/Express application on a Node-compatible host.
