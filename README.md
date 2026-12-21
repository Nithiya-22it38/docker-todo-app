# Dockerized To-do App

A simple to-do list built with Node.js and MongoDB, packaged with Docker and run with Docker Compose.

## Tech stack
Node.js, Express, MongoDB, mongo-express, Docker, Docker Compose

## Architecture
Three containers on one Docker network:
- **app**: the Node.js to-do app (port 3000)
- **mongodb**: the database, with a persistent volume
- **mongo-express**: web UI to view the database (port 8081)

## How to run
1. Clone the repo
2. Copy `.env.example` to `.env` and set your own values
3. Start everything:

```bash
docker compose up -d
```

4. Open http://localhost:3000

## Docker image
Published on Docker Hub: `nithiyadharshini/todo-app:1.0`

## What I learned
- Writing a Dockerfile and building images
- Multi-container apps with Docker Compose
- Persisting data with volumes
- Keeping secrets out of code with a `.env` file
- Publishing images to Docker Hub
