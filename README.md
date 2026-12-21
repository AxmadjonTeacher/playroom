# Playroom

Playroom is a browser arcade with twelve games. Each game has a link you can bookmark or share, such as `/#twinflip`. Game progress is stored in the player's browser.

## Run locally

From the repository directory, start a local HTTP server.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [Playroom locally](http://127.0.0.1:8000/). Use the same address on later visits to keep access to saved progress.

## Project layout

- `index.html` loads the styles and scripts in order.
- `assets/scripts/app.js` handles library cards, bookmarks, routing, and Wordfold.
- `assets/scripts/arcade-games.js` contains the eight three-round games.
- Wordmark, Twin Flip, and Tile Trail have individual scripts in `assets/scripts/`.
- `assets/styles/` contains the shared interface and game styles.

## Publish with GitHub Pages

Push the project to the repository's `main` branch. In **Settings → Pages**, select **Deploy from a branch**, then choose **main** and **/(root)** and save. Future pushes to that branch publish the static site automatically.

The expected project address after a successful deployment is [axmadjonteacher.github.io/playroom/](https://axmadjonteacher.github.io/playroom/). To check a release, open a game from the library, reload its URL, and verify that its board and controls appear.
