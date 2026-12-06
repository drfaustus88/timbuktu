# timbuktu

Plain HTML + JavaScript project connected to Supabase.

## Setup

1. Create a free project at [https://supabase.com](https://supabase.com)
2. Go to **Project Settings → API**
3. Copy your **Project URL** and **anon public** key
4. Open `js/app.js` and replace the placeholders:

```js
const SUPABASE_URL = 'https://your-project.supabase.co';
const SUPABASE_ANON_KEY = 'your-anon-key';
```

5. Open `index.html` in a browser (or use any static server)

## Files

- `index.html` – main page
- `js/app.js` – Supabase client + simple connection test

## Next steps

You can now use the full Supabase JS client for:
- Authentication
- Database (Postgres)
- Storage
- Realtime

Example:

```js
const { data, error } = await supabase.from('your_table').select('*');
```
