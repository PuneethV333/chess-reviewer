# chess-reviewer

Review your chess games from lichess.org or chess.com — free and unlimited.

## Backend

Prerequisites: Node.js 24+ and PostgreSQL 15+ (Neon works).

### Setup

Create a free project at [neon.tech](https://neon.tech) and copy its connection
string (it includes `sslmode=require`). Then:

```bash
cd backend
npm install
cp .env.example .env
# Set DATABASE_URL in .env to your Neon connection string
npm run db:init   # creates the tables and records the contract signature
npm run dev       # starts the API on http://localhost:3000
```

The server connects to PostgreSQL before it starts listening, so a missing or
invalid `DATABASE_URL` fails fast with a clear error.

The data contract lives in `backend/src/prisma/contract.prisma`. After changing
it, regenerate the typed artifacts and update the database:

```bash
npm run contract:emit
npm run db:update        # development databases only
```

For changes that keep a migration history (staging/production), use:

```bash
npm run db:plan -- --name <migration-name>
npm run db:migrate
npm run db:verify
```

## Frontend

```bash
cd frontend
npm install
npm run dev
```
