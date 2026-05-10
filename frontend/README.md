<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&height=180&color=0:0f172a,100:0ea5e9&text=Ecommerce%20Frontend&fontColor=ffffff&fontSize=42&fontAlignY=36" alt="Ecommerce Frontend banner" />

  <p><strong>React and Vite frontend for browsing products, handling auth, managing cart state, and starting the PayPal checkout flow.</strong></p>

  <p>
    <img src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=111827" alt="React" />
    <img src="https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white" alt="Vite" />
    <img src="https://img.shields.io/badge/Redux-5-764ABC?logo=redux&logoColor=white" alt="Redux" />
    <img src="https://img.shields.io/badge/React_Router-6-CA4245?logo=reactrouter&logoColor=white" alt="React Router" />
    <img src="https://img.shields.io/badge/Axios-HTTP-5A29E4?logo=axios&logoColor=white" alt="Axios" />
    <img src="https://img.shields.io/badge/Bootstrap-5-7952B3?logo=bootstrap&logoColor=white" alt="Bootstrap" />
  </p>
</div>

## Overview

The frontend lives in [`ecommerce/`](ecommerce) and is powered by Vite, React 18, Redux, and React Router. It talks to the Django backend through environment-driven API and media base URLs, so the same UI can run with the root Docker stack, the frontend-only Docker stack, or a locally started backend.

## Folder Layout

| Path | Purpose |
| --- | --- |
| [`ecommerce/src/App.jsx`](ecommerce/src/App.jsx) | Top-level route definitions |
| [`ecommerce/src/strore.js`](ecommerce/src/strore.js) | Redux store setup |
| [`ecommerce/src/utils/api.js`](ecommerce/src/utils/api.js) | API and media URL helpers |
| [`ecommerce/src/actions`](ecommerce/src/actions) | Async Redux actions for auth, products, cart, and payments |
| [`ecommerce/src/components/screens`](ecommerce/src/components/screens) | Page-level UI screens |
| [`docker-compose.yml`](docker-compose.yml) | Frontend-only Docker stack |
| [`.env.example`](.env.example) | Safe frontend env template |

## Routes

The app uses `HashRouter`, so routes appear after `#/` in the browser.

| Route | Purpose |
| --- | --- |
| `/#/` | Home page |
| `/#/Products` | Paginated product listing |
| `/#/product/:id` | Product details |
| `/#/Addcart/:id` | Product quantity selection and add-to-cart flow |
| `/#/Cart` | Authenticated cart view |
| `/#/Login` | Login page |
| `/#/Signup` | Signup page |
| `/#/About` | About page |
| `/#/Contact` | Contact page |
| `/#/paypal/callback` | PayPal callback screen |

## Environment Variables

Copy the template before running the frontend on a new machine:

```bash
cp .env.example .env
```

| Key | Purpose |
| --- | --- |
| `CHOKIDAR_USEPOLLING` | Improves file watching in Docker |
| `VITE_API_BASE_URL` | Base URL for backend API requests |
| `VITE_MEDIA_BASE_URL` | Base URL for product image rendering |

Examples:

- Local backend: `VITE_API_BASE_URL=http://localhost:8000`
- Docker root stack: `VITE_API_BASE_URL=http://localhost:8000`
- Media from MinIO: set `VITE_MEDIA_BASE_URL` to the backend or MinIO-facing public URL you want the browser to use

## Scripts

Run these commands inside `frontend/ecommerce`:

| Task | Command |
| --- | --- |
| Start dev server | `npm run dev` |
| Build production bundle | `npm run build` |
| Preview build | `npm run preview` |
| Run ESLint | `npm run lint` |

## Run With Docker

From the `frontend/` directory:

```bash
docker compose up --build
```

This starts the Vite dev server on:

| Service | URL |
| --- | --- |
| Frontend | http://localhost:5173 |

## Run Locally Without Docker

```bash
cd ecommerce
npm install
npm run dev
```

## State and Data Flow

| Area | Files |
| --- | --- |
| Products | `src/actions/productsActions.js`, `src/reducers/productReducers.js` |
| Offers | `src/actions/Offerproducts.js`, `src/reducers/OffersReducer.js` |
| Auth | `src/actions/userActions.js`, `src/reducers/userReducer.js` |
| Cart | `src/actions/cartActions.js`, `src/reducers/cartReducers.js` |
| PayPal | `src/actions/paymentActions.js`, `src/reducers/paymentReducer.js` |

## Notes

- Product and cart requests use the helper in `src/utils/api.js`, so API URLs are not hardcoded into components.
- User auth is stored in local storage and reused for protected cart requests.
- Images are normalized through `buildMediaUrl`, which supports absolute URLs and env-based base paths.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| API calls fail from the browser | Check `VITE_API_BASE_URL` and the backend CORS settings |
| Images are broken | Check `VITE_MEDIA_BASE_URL` and the backend media configuration |
| Cart actions fail after refresh | Log in again and confirm `userInfo` still exists in local storage |
| Docker hot reload feels inconsistent | Keep `CHOKIDAR_USEPOLLING=true` |
