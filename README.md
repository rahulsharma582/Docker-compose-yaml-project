# Three-Tier Application — Docker Compose

A local three-tier reference application with a React frontend, FastAPI backend and PostgreSQL database. Docker Compose wires the tiers together on a private bridge network and persists database data in a named volume.

## Architecture

```mermaid
flowchart LR
  Browser[Browser :8080] --> FE[React + NGINX]
  FE -->|/api/*| API[FastAPI :8000]
  API -->|SQL| DB[(PostgreSQL 16)]
  DB --- VOL[(Named volume)]
```

## Repository layout

- `frontend/`: React/Vite UI, multi-stage Docker build and NGINX reverse proxy.
- `backend/`: FastAPI service, SQLAlchemy database access and health endpoint.
- `database/init.sql`: initial users table and sample records.
- `docker-compose.yml`: three services, health checks, dependency ordering and persistent storage.
- `.env.example`: safe configuration template; never commit your real `.env`.

## Run locally

Requirements: Docker Engine/Desktop with the Compose plugin.

```bash
cp .env.example .env
# Edit .env and set a unique local POSTGRES_PASSWORD.
docker compose config
docker compose up --build -d
docker compose ps
```

Open **http://localhost:8080**. API endpoints are available through the frontend proxy at `http://localhost:8080/api/` and `http://localhost:8080/api/users`. The API's OpenAPI page is available inside the backend container at `http://localhost:8000/docs` (use `docker compose port backend 8000` only if you temporarily publish that port for local debugging).

## Operations

```bash
docker compose logs -f frontend backend database
docker compose exec database pg_isready -U appuser -d appdb
docker compose down
```

To remove the database volume and all local data deliberately:

```bash
docker compose down --volumes
```

## Configuration and security

- Database credentials are injected from the untracked `.env` file; no password is stored in application source.
- The database and backend are not published to the host by default.
- The backend runs as a non-root user.
- NGINX adds basic browser security headers and proxies API traffic privately.
- Health checks gate backend/frontend startup on database/API readiness.
- For shared or production deployments, use a managed secret store, TLS termination, image scanning, pinned image digests, backups and network policies.

## CI validation

The repository should be validated with `docker compose config`, frontend `npm ci && npm run build`, and backend Python compilation before merge. A successful local build or CI run is required before calling the stack deployment-verified.

## Deployment scope

This repository demonstrates a complete local Docker Compose three-tier deployment. It does not provision Azure infrastructure or claim a production cloud deployment.
