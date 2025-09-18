const express = require('express');
const fetch = require('node-fetch');

// Helper to fetch list of pokemons with pagination from PokeAPI
async function fetchPokemons(limit = 100, offset = 0) {
  const url = `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`PokeAPI list fetch failed: ${res.status}`);
  return res.json();
}

// Helper to fetch a pokemon detail by name or id
async function fetchPokemonDetail(name) {
  const url = `https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(name)}`;
  const res = await fetch(url);
  if (!res.ok) {
    const err = new Error(`PokeAPI detail fetch failed: ${res.status}`);
    err.status = res.status;
    throw err;
  }
  return res.json();
}

// Create and configure Express app. Exported so tests can import without starting the server.
function createApp() {
  const app = express();

  // GET /pokemons?name=...&limit=...&offset=...
  // Returns a list of pokemons (name and url). Optional query `name` filters by substring case-insensitive.
  app.get('/pokemons', async (req, res) => {
    try {
      const { name = '', limit = '100', offset = '0' } = req.query;
      const lim = Math.min(1000, Math.max(1, parseInt(limit, 10) || 100));
      const off = Math.max(0, parseInt(offset, 10) || 0);

      const data = await fetchPokemons(lim, off);
      let results = data.results || [];

      if (name) {
        const needle = String(name).toLowerCase();
        results = results.filter(p => p.name.toLowerCase().includes(needle));
      }

      res.json({ count: results.length, results });
    } catch (err) {
      console.error(err);
      res.status(err.status || 500).json({ error: err.message || 'Internal error' });
    }
  });

  // GET /pokemon/:name - returns detailed pokemon info
  app.get('/pokemon/:name', async (req, res) => {
    try {
      const { name } = req.params;
      const data = await fetchPokemonDetail(name);
      res.json(data);
    } catch (err) {
      console.error(err);
      if (err.status === 404) return res.status(404).json({ error: 'Pokemon not found' });
      res.status(err.status || 500).json({ error: err.message || 'Internal error' });
    }
  });

  return app;
}

// Start the server and return the server instance (useful for tests and graceful shutdown)
function start(port = process.env.PORT || 3000) {
  const app = createApp();
  const server = app.listen(port, () => {
    console.log(`Poké proxy server listening on http://localhost:${port}`);
  });
  return server;
}

module.exports = { createApp, start };
