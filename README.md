# PokéAPI Express Proxy

Servidor pequeño en Node/Express que consulta la PokéAPI y proporciona endpoints para listar y filtrar pokémon por nombre.

Instalación (PowerShell):

```
npm install
npm start
```

Endpoints:

- `GET /pokemons?name=...&limit=...&offset=...`
  - Lista pokémon (por defecto `limit=100`, `offset=0`).
  - `name` filtra por substring dentro del nombre (case-insensitive).

- `GET /pokemon/:name`
  - Devuelve detalle completo para un pokémon por `name` o `id`.

Ejemplos (PowerShell):

```
# Listar primeros 50 pokémon
Invoke-RestMethod http://localhost:3000/pokemons?limit=50

# Buscar por nombre (substring)
Invoke-RestMethod http://localhost:3000/pokemons?name=char

# Obtener detalle
Invoke-RestMethod http://localhost:3000/pokemon/pikachu
```
