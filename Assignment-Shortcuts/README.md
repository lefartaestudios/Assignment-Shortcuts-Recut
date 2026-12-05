# Assignment Shortcuts

Plain HTML, CSS, JavaScript, and Node.js educational app directory.

## Local run
1. Install Node.js 18 or newer.
2. Run `npm start` in this folder.
3. Open http://localhost:3000.

No third-party npm dependencies are required.

## Render
Create a Node Web Service connected to this repository:
- Build command: `npm install`
- Start command: `npm start`

The server uses Render's `PORT` environment variable and serves the `public/` directory. `/health` returns a small health-check response.

## Included
- Responsive dashboard and sidebar
- Search and category filters
- 20 educational website shortcuts
- Favorites stored in browser localStorage
- Optional B1GG13DEV.PROX demonstration flow (role selection, sample quiz, and feedback survey)

The demo is not identity verification or authorization and does not start a proxy. This starter intentionally opens websites in normal tabs; it does not disguise tabs or bypass network restrictions. Integrate only services you own or are explicitly authorized to access. `worker.js` is an optional placeholder and is not needed by the current app.
