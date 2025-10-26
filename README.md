# AI Outfit Planner - Backend

Minimal Express backend to support the frontend during development.

## Quick start

1. Copy env file

```
cp .env.example .env
```

2. Install deps

```
npm install
```

3. Run in dev

```
npm run dev
```

Backend will start at http://localhost:5000

## API

- GET /api/health
- GET /api/outfits
- POST /api/outfits/suggest
- POST /api/upload (form-data, key: file)

## Notes

- Uploads are stored locally under backend/uploads and served at /uploads/*.
- This is a placeholder API; replace suggest logic with your AI integration later.
