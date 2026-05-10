
<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&height=180&color=0:111827,100:f59e0b&text=Ecommerce%20Website&fontColor=ffffff&fontSize=44&fontAlignY=36" alt="Ecommerce Website banner" />

  <p><strong>A full-stack marketplace built with React, Vite, Django REST Framework, PostgreSQL, MinIO, and Docker Compose.</strong></p>

  <p>
    <img src="https://img.shields.io/badge/Django-5.1.2-092E20?logo=django&logoColor=white" alt="Django" />
    <img src="https://img.shields.io/badge/DRF-API-red?logo=django&logoColor=white" alt="Django REST Framework" />
    <img src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=111827" alt="React" />
    <img src="https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white" alt="Vite" />
    <img src="https://img.shields.io/badge/Redux-State-764ABC?logo=redux&logoColor=white" alt="Redux" />
    <img src="https://img.shields.io/badge/Bootstrap-5-7952B3?logo=bootstrap&logoColor=white" alt="Bootstrap" />
    <img src="https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&logoColor=white" alt="PostgreSQL" />
    <img src="https://img.shields.io/badge/MinIO-S3-C72E49?logo=minio&logoColor=white" alt="MinIO" />
    <img src="https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=white" alt="Docker Compose" />
  </p>
</div>

## Overview

Ecommerce Website is a full-stack marketplace application where users can register, log in with JWT auth, browse products, view offers, inspect product details, manage a cart, and start PayPal sandbox checkout. The repository includes a root Docker Compose stack for the whole system and folder-level Compose files for running the backend or frontend independently.

![Application preview](ecomApp.png)

## Project Links

| Area | Path | Purpose |
| --- | --- | --- |
| Root stack | [`docker-compose.yml`](docker-compose.yml) | Runs the frontend, backend, PostgreSQL, and MinIO together |
| Backend docs | [`backend/README.md`](backend/README.md) | Django API setup, env variables, Docker commands, and endpoints |
| Frontend docs | [`frontend/README.md`](frontend/README.md) | React app routes, env variables, scripts, and local workflow |
| Root env template | [`.env.example`](.env.example) | Safe template for the full-stack Compose environment |
| Backend env template | [`backend/.env.example`](backend/.env.example) | Safe template for backend-only Docker or local backend setup |
| Frontend env template | [`frontend/.env.example`](frontend/.env.example) | Safe template for frontend API and media URLs |

## Tech Stack

| Layer | Tools |
| --- | --- |
| Frontend | React 18, Vite 5, Redux, React Router, Axios, Bootstrap 5, Font Awesome |
| Backend | Python 3.12, Django 5.1, Django REST Framework, Simple JWT, django-storages, boto3 |
| Database | PostgreSQL 16 |
| Object storage | MinIO with S3-compatible media storage |
| Payments | PayPal sandbox order creation |
| DevOps | Docker, Docker Compose, folder-level `.env` files, `.env.example` templates |

## Feature Guide

| Feature | Frontend area | Backend area | Notes |
| --- | --- | --- | --- |
| Authentication | Login and signup screens | `ecomapp` user endpoints | JWT token is stored in local storage |
| Product catalog | Home and products pages | `GET /api/product/` | Paginated listing with offer support |
| Product details | `/#/product/:id` | `GET /api/s_product/<id>` | Shows stock, rating, and media |
| Cart | Add, list, and remove cart items | `manageCart` viewset | Protected with bearer token auth |
| Offers | Product cards with offer badges | `GET /api/product/offers/` | Rendered from a dedicated frontend action |
| Payments | PayPal checkout flow | `POST /api/paypal/payment/` | Uses sandbox credentials from env vars |
| Media storage | Product images in the UI | Django storage backend | Can use local media or MinIO based on `USE_MINIO` |

## Architecture

```mermaid
flowchart LR
  Browser[Browser] --> Frontend[Vite React app]
  Frontend --> Backend[Django REST API]
  Backend --> Postgres[(PostgreSQL)]
  Backend --> MinIO[(MinIO)]
  Backend --> PayPal[PayPal Sandbox API]
```

## Project Structure

```text
EcommerceWebsite2/
  backend/
    ecomapp/
    manageCart/
    ecommerce/
    Dockerfile
    docker-compose.yml
    requirements.txt
  frontend/
    ecommerce/
      src/
      Dockerfile
      package.json
      README.md
    docker-compose.yml
    README.md
  docker-compose.yml
  .env.example
  README.md
```

## Quick Start With Docker

Copy the example files first:

```bash
cp .env.example .env
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Run the full stack from the repository root:

```bash
docker compose up --build
```

Open these URLs:

| Service | URL |
| --- | --- |
| Frontend | http://localhost:5173 |
| Backend API root | http://localhost:8000/api/ |
| Cart API root | http://localhost:8000/cart/ |
| Django admin | http://localhost:8000/admin/ |
| MinIO API | http://localhost:9000 |
| MinIO Console | http://localhost:9001 |
| PostgreSQL | `localhost:5432` |

Stop the stack:

```bash
docker compose down
```

Reset PostgreSQL and MinIO volumes:

```bash
docker compose down -v
```

## Environment Setup

The project uses three local env files:

| File | Used by | Notes |
| --- | --- | --- |
| `.env` | Root `docker-compose.yml` | Full-stack Docker setup |
| `backend/.env` | `backend/docker-compose.yml` and local backend work | Backend-only settings |
| `frontend/.env` | `frontend/docker-compose.yml` and local frontend work | Vite API/media settings |

The real `.env` files are now ignored by git. Commit the `*.env.example` files only.

## Important Environment Values

| File | Key | Purpose |
| --- | --- | --- |
| `.env` and `backend/.env` | `DJANGO_SECRET_KEY` | Django signing key |
| `.env` and `backend/.env` | `DJANGO_DEBUG` | Enables or disables debug mode |
| `.env` and `backend/.env` | `POSTGRES_*` | PostgreSQL connection settings |
| `.env` and `backend/.env` | `USE_MINIO`, `MINIO_*` | Toggle and configure MinIO-backed media storage |
| `.env` and `backend/.env` | `PAYPAL_CLIENT_ID`, `PAYPAL_SECRET` | PayPal sandbox credentials |
| `.env` and `backend/.env` | `CORS_ALLOWED_ORIGINS`, `CSRF_TRUSTED_ORIGINS` | Browser and CSRF allowlists |
| `.env` and `frontend/.env` | `VITE_API_BASE_URL` | Base URL for API calls |
| `.env` and `frontend/.env` | `VITE_MEDIA_BASE_URL` | Base URL for product image rendering |
| `.env` and `frontend/.env` | `CHOKIDAR_USEPOLLING` | Improves file watching inside Docker on some systems |

## Docker Services

| Service | Image/build | Port | Description |
| --- | --- | --- | --- |
| `frontend` | `./frontend/ecommerce` | `5173:5173` | Vite development server for the React app |
| `backend` | `./backend` | `8000:8000` | Django app that runs migrations and starts `runserver` |
| `postgres` | `postgres:16-alpine` | `5432:5432` | Application database |
| `minio` | `minio/minio` | `9000:9000`, `9001:9001` | S3-compatible object storage and console |
| `minio-init` | `minio/mc` | none | Creates the MinIO bucket on startup |

## Common Commands

| Task | Command |
| --- | --- |
| Run full stack | `docker compose up --build` |
| Run full stack in background | `docker compose up --build -d` |
| View backend logs | `docker compose logs -f backend` |
| View frontend logs | `docker compose logs -f frontend` |
| Stop containers | `docker compose down` |
| Reset named volumes | `docker compose down -v` |
| Run backend-only stack | `docker compose -f backend/docker-compose.yml up --build` |
| Run frontend-only stack | `docker compose -f frontend/docker-compose.yml up --build` |

## API Summary

| Area | Base path | Examples |
| --- | --- | --- |
| Health/test | `/api/` | `/api/` |
| Products | `/api/product/` | `GET /api/product/`, `GET /api/product/offers/`, `GET /api/s_product/<id>` |
| Users | `/api/users/` | `POST /api/users/register/`, `POST /api/users/login/`, `GET /api/users/profile/` |
| Account activation | `/api/activate/` | `GET /api/activate/<uidb64>/<token>` |
| Cart | `/cart/` | `GET /cart/carItems/`, `POST /cart/add/`, `DELETE /cart/remove/<id>/` |
| Payments | `/api/paypal/` | `POST /api/paypal/payment/` |

## Local Development Without Docker

Backend:

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

Frontend:

```bash
cd frontend/ecommerce
npm install
npm run dev
```

The frontend uses `HashRouter`, so local client routes appear as `/#/Products`, `/#/Cart`, and similar hash-based URLs.

## Security Notes

- Real `.env` files are ignored by git. Keep secrets only in local `.env` files.
- `backend/db.sqlite3` is useful only when `USE_SQLITE=true` and should stay untracked.
- Replace the default example values before deploying anywhere public.
- PayPal credentials in this project are intended for sandbox testing, not live payments.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Frontend cannot reach the backend | Check `VITE_API_BASE_URL` in `.env` or `frontend/.env` |
| Product images do not load | Check `VITE_MEDIA_BASE_URL`, `USE_MINIO`, and `MINIO_PUBLIC_ENDPOINT` |
| Backend cannot connect to PostgreSQL | Confirm `POSTGRES_HOST=postgres` inside Docker or use a local host value outside Docker |
| Cart requests return `401` | Log in first so the frontend can send the JWT bearer token |
| Docker file watching feels stale | Keep `CHOKIDAR_USEPOLLING=true` for the frontend container |
