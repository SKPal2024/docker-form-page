# Docker User Form

A simple full-stack web application that collects a user's name, date of birth, and email, then stores the submitted information in a MongoDB database. The project is containerized with Docker Compose so it can be started quickly on any machine with Docker installed.

## Features

- Clean registration form for collecting user details
- Node.js and Express backend for handling form submissions
- MongoDB database for persistent storage
- Docker Compose setup for running both services together

## How it works

- The frontend in the app/public folder serves a simple HTML form and JavaScript.
- When the form is submitted, the browser sends a POST request to the API endpoint /api/users.
- The Express server in app/server.js receives the request, validates the input, and saves the user data to a MongoDB collection.
- MongoDB runs in a separate container and stores its data in a persistent Docker volume so the data remains available between restarts.

## Requirements

Before running the app, make sure you have:

- Docker Desktop installed and running
- Docker Compose available

## How to run the website

1. Open a terminal in the project root.
2. Build and start the containers:

   ```bash
   docker compose up --build
   ```

3. Open your browser and go to:

   ```text
   http://localhost:3000
   ```

4. Fill out the form and submit it.

### Stop the app

To stop the running containers:

```bash
docker compose down
```

### Remove stored database data

To stop the app and remove the MongoDB volume:

```bash
docker compose down -v
```

## Project structure

- app/Dockerfile: builds the Node.js application container
- app/server.js: Express server and MongoDB connection logic
- app/public/: frontend files (HTML, CSS, and JavaScript)
- docker-compose.yml: defines the app and MongoDB services

## Notes

- The application uses MongoDB at mongodb://mongo:27017/userdb inside the Docker network.
- The database is also exposed on port 27017 for local access if needed.

webpage 👇👇

![alt text]({99EB9683-9DB0-4AD8-8291-FC0F3D0019A3}.png)



mongodb compass page 👇👇

![alt text]({3AE17913-2DB5-47DB-B4BE-663FF838BF6F}.png)