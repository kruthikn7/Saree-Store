# Sri Ganda Sarees — Store Management

## Project Structure

```
saree-store/
├── backend/          ← Express API + SQLite database
│   ├── server.js
│   ├── package.json
│   └── Dockerfile
├── frontend/         ← React app
│   ├── src/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   ├── nginx.conf
│   ├── package.json
│   └── Dockerfile
├── data/             ← SQLite .db file lives here (auto-created)
├── docker-compose.yml
└── README.md
```

## Run with Docker (Recommended)

### Step 1 — Install Docker Desktop
Download from: https://www.docker.com/products/docker-desktop/
Install and open it. Make sure it's running (whale icon in taskbar).

### Step 2 — Run the app
Open terminal, navigate to this folder, then run:

```bash
docker compose up --build
```

First time takes 2-3 minutes to build. After that open:

👉 http://localhost:3000

### Stop the app
```bash
docker compose down
```

### Restart (after first build, much faster)
```bash
docker compose up
```

## Your data is safe!
The SQLite database is stored in the `data/` folder on your computer.
Even if you stop or delete the Docker containers, your data stays in `data/saree_store.db`.

To back up your data, just copy the `data/` folder anywhere.
