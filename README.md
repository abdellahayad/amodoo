# WanderMatch
WanderMatch pairs solo travelers by personality type using a 16-personalities quiz, then lets matched users collaboratively plan trips and communicate in real time. covering personality based matching, collaborative trip planning
# WanderMatch — Laravel + React Setup Guide

A step-by-step log of setting up the project with a separate `backend` (Laravel) and `frontend` (React + Vite), and connecting them.

---

## Project structure

```
WanderMatch/
├── backend/    → Laravel (API)
└── frontend/   → React + Vite (UI)
```

---

## 1. Create the Laravel backend

From the project root:

```bash
cd ~/Desktop/WanderMatch
composer create-project laravel/laravel backend
```

### Fix: missing PHP extensions
If you hit an error about `ext-xml` / `ext-dom` missing:

```bash
sudo apt update
sudo apt install php8.3-xml php8.3-dom
php -m | grep -E "xml|dom"   # confirm they're enabled
```

Then finish the install:

```bash
cd ~/Desktop/WanderMatch/backend
composer install
```

### Verify Laravel runs

```bash
php artisan serve
```

Visit `http://127.0.0.1:8000` → should show the Laravel welcome page.

---

## 2. Create the React frontend (Vite)

**Important:** run this from the project root (`WanderMatch/`), **not** inside `backend/`.

```bash
cd ~/Desktop/WanderMatch
npm create vite@latest frontend -- --template react
```

- Choose **React** as the framework (if prompted)
- Choose **ESLint** as the linter (more mature ecosystem than Oxlint)

### Fix: Node version too old
`create-vite` requires Node `^20.19.0` or `>=22.12.0`. If you're on Node 18, upgrade using `nvm`:

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
source ~/.bashrc
nvm install 20
nvm use 20
node -v   # confirm v20.x.x
```

### Install dependencies and run

```bash
cd frontend
npm install
npm run dev
```

Visit `http://localhost:5173` → should show the default Vite + React starter page.

---

## 3. Enable CORS on the Laravel backend

CORS (Cross-Origin Resource Sharing) allows the browser to let React (`localhost:5173`) make requests to Laravel (`localhost:8000`) — different ports count as different "origins," and browsers block cross-origin requests by default unless the server explicitly allows them.

If `backend/config/cors.php` doesn't exist yet:

```bash
cd ~/Desktop/WanderMatch/backend
php artisan config:publish cors
```

Edit `config/cors.php`:

```php
'paths' => ['api/*', 'sanctum/csrf-cookie'],

'allowed_origins' => ['http://localhost:5173'],
```

---

## 4. Enable API routing in Laravel

Laravel 11+ (including v13) does **not** create `routes/api.php` by default — it must be enabled explicitly.

```bash
cd ~/Desktop/WanderMatch/backend
php artisan install:api
```

This will:
- Create `routes/api.php`
- Register it in `bootstrap/app.php`
- Install Laravel Sanctum (for future API authentication)

### Confirm it exists

```bash
ls routes/
```

You should now see `api.php` alongside `web.php`.

---

## 5. Create a test API route

Open `routes/api.php` and add:

```php
Route::get('/ping', function () {
    return response()->json(['message' => 'Laravel is connected!']);
});
```

**Note:** Laravel automatically prefixes every route in `api.php` with `/api`. So this route is reachable at:

```
http://localhost:8000/api/ping
```

not `http://localhost:8000/ping`.

### Verify the route registered

```bash
php artisan route:list
```

You should see a line like:

```
GET|HEAD   api/ping ................ Closure
```

### Test it directly (before touching React)

```bash
curl http://localhost:8000/api/ping
```

Expected output:

```json
{"message":"Laravel is connected!"}
```

---

## 6. Call the API from React

Edit `frontend/src/App.jsx`:

```jsx
import { useEffect, useState } from 'react';

function App() {
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('http://localhost:8000/api/ping')
      .then(res => res.json())
      .then(data => setMessage(data.message))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1>WanderMatch</h1>
      <p>{message || 'Loading...'}</p>
    </div>
  );
}

export default App;
```

### What this code does
- `useState('')` — holds the message text, starts empty
- `useEffect(..., [])` — runs once, right after the component first renders
- `fetch(...)` — sends a GET request to the Laravel API
- `.then(res => res.json())` — parses the JSON response body
- `.then(data => setMessage(data.message))` — stores the message in state, triggering a re-render
- `.catch(...)` — logs any error (network failure, CORS issue, etc.)

---

## 7. Run both servers together

You need **two terminals** open at the same time — neither server starts the other.

```bash
# Terminal 1 — backend
cd ~/Desktop/WanderMatch/backend
php artisan serve
```

```bash
# Terminal 2 — frontend
cd ~/Desktop/WanderMatch/frontend
npm run dev
```

### Success looks like:
Visit `http://localhost:5173` → page briefly shows "Loading...", then updates to **"Laravel is connected!"**

If you see a **CORS error** in the browser console instead, double-check step 3.

---

## Key concepts recap

| Concept | What it means |
|---|---|
| **CORS** | Server-side permission that lets a frontend on one origin (port/domain) call an API on another origin |
| **`web.php`** | Routes for browser page navigation — returns HTML, uses sessions/CSRF |
| **`api.php`** | Routes for programmatic access (React, mobile apps) — returns JSON, stateless, auto-prefixed with `/api` |
| **Route** | A rule: "when a request hits *this URL* with *this HTTP method*, run *this code*" |
| **`php artisan route:list`** | Lists every registered route — first debugging step when something 404s |
| **`fetch()`** | Browser API for making HTTP requests from JavaScript |

---

## Useful debugging commands

```bash
php -v                    # check PHP version
composer -v               # check Composer version
node -v                   # check Node version
npm -v                    # check npm version
php artisan route:list    # list all registered Laravel routes
php artisan serve         # run Laravel dev server (localhost:8000)
npm run dev                # run Vite dev server (localhost:5173)
curl http://localhost:8000/api/ping   # test an API route directly
```