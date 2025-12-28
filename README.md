# URL Shortening Service

A TypeScript + Express backend to create, manage, and track short URLs using **Prisma**, **MySQL**, and **Zod**.

Project link: [URL Shortening Service Project](https://roadmap.sh/projects/url-shortening-service)

---

## Features

- Create, update, delete short URLs
- Retrieve original URL and click stats
- Input validation with Zod
- Type-safe DB access via Prisma

---

## Tech Stack

Node.js, TypeScript, Express, Prisma, MySQL, Zod, dotenv-safe, Repository Pattern

---

## Setup

1. Clone & install dependencies:

```bash
git clone <repo-url>
npm install
```

2. Create `.env` with your own DB credentials.
3. Create DB and run migrations:

```bash
npx prisma migrate dev --name init
```

4. Start server:

```bash
npm run dev
```

---

## API

- `POST /shorten` – create URL
- `GET /shorten/:shortCode` – get original URL
- `PATCH /shorten/:shortCode` – update URL
- `DELETE /shorten/:shortCode` – delete URL
- `GET /shorten/:shortCode/clicks` – get click stats

---

## Notes

- Repository Pattern used for clean DB access
- Local MySQL, cloud optional
- Env variables enforced with dotenv-safe

---

## License
