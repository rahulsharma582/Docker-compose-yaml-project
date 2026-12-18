# 🚀 Full-Stack 3-Tier Application | React + FastAPI + PostgreSQL + Docker

A containerized full-stack application demonstrating a practical 3-tier architecture using React, Python FastAPI, and PostgreSQL. The project showcases how frontend, backend API, and database layers communicate in a Docker-based development environment.

## 📌 Project Scenario

Imagine an organization wants to build a web application where users can access information through a modern frontend. The application must separate presentation, business logic, and data storage so that each layer can be developed, maintained, and scaled independently.

This project demonstrates that scenario using a three-tier architecture:

- **Presentation Tier:** React application provides the user interface.
- **Application Tier:** FastAPI exposes REST APIs and handles backend operations.
- **Database Tier:** PostgreSQL stores and manages application data.

Docker makes the backend and database deployment consistent and easy to reproduce.

## 🏗️ Architecture

```mermaid
flowchart TD
    A["👤 User / Browser"] --> B["⚛️ React Frontend<br/>Vite - Port 5173"]
    B -->|"HTTP API Request"| C["🐍 FastAPI Backend<br/>Port 8000"]
    C -->|"SQLAlchemy / psycopg2"| D[("🐘 PostgreSQL<br/>Port 5432")]
    D -->|"Query Results"| C
    C -->|"JSON Response"| B
    B --> A
```

## 🛠️ Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Vite |
| Backend | Python, FastAPI |
| API | REST API, JSON |
| ORM / Database Connectivity | SQLAlchemy, psycopg2 |
| Database | PostgreSQL 16 |
| Containerization | Docker |
| Multi-container Management | Docker Compose |
| Development Environment | GitHub Codespaces |
| Version Control | Git & GitHub |

## ✨ Key Features

- Three-tier application architecture.
- React-based frontend interface.
- REST API development using FastAPI.
- PostgreSQL database integration.
- SQLAlchemy-based database connectivity.
- Dockerized backend and database services.
- Docker Compose for multi-container orchestration.
- Vite development proxy for frontend-to-backend API communication.
- Modular project structure for easier maintenance.

## 📂 Project Structure

```text
docker-postgres-python-app/
│
├── backend/
│   ├── Dockerfile
│   ├── requirements.txt
│   └── main.py
│
├── database/
│   └── init.sql
│
├── frontend/
│   ├── src/
│   │   ├── App
