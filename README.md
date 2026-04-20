# MoviePulse — Fullstack

React + TypeScript frontend + Spring Boot backend + MongoDB, all in Docker.

## Quick Start

### 1. Install Docker Desktop
Download from https://www.docker.com/products/docker-desktop

### 2. Copy backend source files
Copy everything from `teamProject_back/src` into `backend/src`  
Copy `teamProject_back/pom.xml` into `backend/pom.xml`

### 3. Set your OMDb API key (optional — default already set in .env)
Edit `.env`:
```
OMDB_API_KEY=your_key_here
```

### 4. Run everything
```bash
docker compose up --build
```

### 5. Open in browser
```
http://localhost
```

---

## Project Structure

```
moviepulse-fullstack/
├── docker-compose.yml     ← starts all 3 services
├── .env                   ← API keys and secrets
├── frontend/              ← React + TypeScript
│   ├── Dockerfile         ← builds with Node, serves with Nginx
│   ├── nginx.conf         ← proxies /api/* to backend
│   └── src/
└── backend/               ← Spring Boot
    ├── Dockerfile         ← builds with Maven, runs with JRE
    ├── pom.xml            ← copy from teamProject_back
    └── src/               ← copy from teamProject_back/src
```

## Services

| Service  | Container            | Port          |
|----------|----------------------|---------------|
| Frontend | moviepulse-frontend  | 80 (public)   |
| Backend  | moviepulse-backend   | 8080 (internal)|
| MongoDB  | moviepulse-mongo     | 27017 (internal)|

## Local Development (without Docker)

**Backend:**
```powershell
cd backend
$env:OMDB_API_KEY="your_key"
$env:MONGO_DB_URI="your_mongo_uri"
mvn spring-boot:run
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
# opens http://localhost:5173
```

## Stop
```bash
docker compose down
```

## Stop and delete data
```bash
docker compose down -v
```
