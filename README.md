# Colosseum LOS Tool

[![Netlify Status](https://api.netlify.com/api/v1/badges/a1378f9d-de1e-415d-9cda-860dcbbb21ab/deploy-status)](https://app.netlify.com/sites/osrs-colosseum/deploys)

Originally written by [Backseat](https://bistools.github.io/inferno.html) and [iFreedive](https://ifreedive-osrs.github.io/).

## Wave solver

The panel above the board finds the quickest inputs, or the fewest clicks, that stack two NPCs or bring them to
chosen tiles, and plays them back. The search is in `src/solver`, copied from
[ColosseumTrainer](https://github.com/Supalosa/ColosseumTrainer), and runs in a web worker.

For stacking, NPC collision on the board follows the game's clip flags: running through an NPC frees its tiles until it
next tries to move, the red-x'd NPC stays put while you are under it, and any other NPC you are under steps randomly.

## Installation

    npm install

## Development

    npm run dev

Then navigate to http://localhost:5173

## Testing

    npm run test
