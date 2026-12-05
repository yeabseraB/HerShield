# GBV Platform Backend (Dev 2 part)

Setup
1. `npm install`
2. `cp .env.example .env` and fill in values
3. In MySQL: run `src/database/dev1_stub.sql` (only if Dev 1's tables don't exist yet), then `src/database/dev2_schema.sql`
4. `npm run seed` (prints test tokens and a reference code)
5. `npm run dev`
