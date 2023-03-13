# Next.js GSP vs GSSP

## Features

- Catalog route with `getStaticProps` + `getStaticPaths`.
- Live price route with `getServerSideProps` on every request.
- `notFound` handling when data is missing.

## Stack

- react 18.2.0
- react-dom 18.2.0
- next 12.2.5

## Scripts

Run `npm install && npm run dev` for local development.

## Project Structure

- `lib/` — server/auth helpers.
- `package.json` — dependencies and npm scripts.
- `pages/` — Next.js `pages/` routes.
