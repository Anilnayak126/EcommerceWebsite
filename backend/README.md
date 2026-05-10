<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&height=180&color=0:092E20,100:166534&text=Ecommerce%20Backend&fontColor=ffffff&fontSize=42&fontAlignY=36" alt="Ecommerce Backend banner" />

  <p><strong>Django REST Framework backend for authentication, products, cart operations, media storage, and PayPal sandbox checkout.</strong></p>

  <p>
    <img src="https://img.shields.io/badge/Python-3.12-3776AB?logo=python&logoColor=white" alt="Python" />
    <img src="https://img.shields.io/badge/Django-5.1.2-092E20?logo=django&logoColor=white" alt="Django" />
    <img src="https://img.shields.io/badge/DRF-3.15.2-red?logo=django&logoColor=white" alt="Django REST Framework" />
    <img src="https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&logoColor=white" alt="PostgreSQL" />
    <img src="https://img.shields.io/badge/MinIO-S3-C72E49?logo=minio&logoColor=white" alt="MinIO" />
    <img src="https://img.shields.io/badge/JWT-Simple%20JWT-000000?logo=jsonwebtokens&logoColor=white" alt="JWT" />
  </p>
</div>

## Overview

The backend is a Django 5.1 project with two main apps:

| App | Responsibility |
| --- | --- |
| `ecomapp` | Authentication, user registration, profile endpoints, products, offers, and PayPal checkout |
| `manageCart` | Authenticated cart list, add, and remove endpoints |

The backend can run against PostgreSQL for Docker-based development or `db.sqlite3` when `USE_SQLITE=true`.

## Key Files

| Path | Purpose |
| --- | --- |
| [`ecommerce/settings.py`](ecommerce/settings.py) | Environment-driven Django settings |
| [`ecommerce/urls.py`](ecommerce/urls.py) | Root URL routing |
| [`ecomapp/views.py`](ecomapp/views.py) | Product, auth, and PayPal views |
| [`manageCart/views.py`](manageCart/views.py) | Cart viewset |
| [`Dockerfile`](Dockerfile) | Backend container image |
| [`docker-compose.yml`](docker-compose.yml) | Backend-only Docker stack |
| [`.env.example`](.env.example) | Safe backend env template |

## Environment Variables

Copy the template before running the backend on a new machine:

```bash
cp .env.example .env
```

Important keys:

| Key | Purpose |
| --- | --- |
| `DJANGO_SECRET_KEY` | Django signing key |
| `DJANGO_DEBUG` | Enables debug mode |
| `DJANGO_ALLOWED_HOSTS` | Allowed Django hosts |
| `USE_SQLITE` | Switches between SQLite and PostgreSQL |
| `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_HOST`, `POSTGRES_PORT` | PostgreSQL configuration |
| `USE_MINIO`, `MINIO_*` | Object storage toggle and connection values |
| `CORS_ALLOW_ALL_ORIGINS`, `CORS_ALLOWED_ORIGINS`, `CSRF_TRUSTED_ORIGINS` | Browser access controls |
| `PAYPAL_CLIENT_ID`, `PAYPAL_SECRET` | PayPal sandbox credentials |

## Run With Docker

From the `backend/` directory:

```bash
docker compose up --build
```

Available services:

| Service | URL |
| --- | --- |
| Backend API root | http://localhost:8000/api/ |
| Cart API root | http://localhost:8000/cart/ |
| Django admin | http://localhost:8000/admin/ |
| PostgreSQL | localhost:5432 |
| MinIO API | http://localhost:9000 |
| MinIO Console | http://localhost:9001 |

Useful commands:

| Task | Command |
| --- | --- |
| Start backend stack | `docker compose up --build` |
| Start in background | `docker compose up --build -d` |
| View backend logs | `docker compose logs -f backend` |
| Stop services | `docker compose down` |
| Remove volumes | `docker compose down -v` |

## Run Locally Without Docker

```bash
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

If you are not using Docker for PostgreSQL, change `POSTGRES_HOST` in `.env` to match your local database host or enable `USE_SQLITE=true`.

## API Reference

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/` | Simple test endpoint |
| `GET` | `/api/product/` | Paginated product list |
| `GET` | `/api/product/offers/` | Offer products only |
| `GET` | `/api/s_product/<id>` | Single product detail |
| `POST` | `/api/users/register/` | Register a new user |
| `POST` | `/api/users/login/` | Obtain JWT auth payload |
| `GET` | `/api/users/profile/` | Authenticated user profile |
| `GET` | `/api/users/profiles/` | Admin-only list of users |
| `GET` | `/api/activate/<uidb64>/<token>` | Account activation endpoint |
| `POST` | `/api/paypal/payment/` | Create a PayPal sandbox order |
| `GET` | `/cart/carItems/` | List current user's cart |
| `POST` | `/cart/add/` | Add a product to the cart |
| `DELETE` | `/cart/remove/<id>/` | Remove a cart item |

## Implementation Notes

- The container entrypoint runs `python manage.py migrate --noinput` before starting the server.
- JWT auth is configured through `rest_framework_simplejwt`.
- Media URLs come from local storage or MinIO depending on `USE_MINIO`.
- `MINIO_PUBLIC_ENDPOINT` controls the URL the frontend will use for image access.
- The PayPal integration is wired for sandbox endpoints.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| `OperationalError` connecting to PostgreSQL | Confirm the `POSTGRES_*` values and that the database container is healthy |
| Images save but do not render | Check `USE_MINIO`, `MINIO_ENDPOINT`, and `MINIO_PUBLIC_ENDPOINT` |
| CORS issues from the frontend | Update `CORS_ALLOWED_ORIGINS` and `CSRF_TRUSTED_ORIGINS` |
| Cart endpoints return unauthorized | Send a valid `Authorization: Bearer <token>` header |
