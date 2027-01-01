# Playroom

Playroom is a browser arcade with fifteen games. Each game has a link you can bookmark or share, such as `/#twinflip`. Game progress is stored in the player's browser.

## Run locally

From the repository directory, start a local HTTP server.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [Playroom locally](http://127.0.0.1:8000/). Use the same address on later visits to keep access to saved progress.

## Project layout

- `index.html` loads the styles and scripts in order.
- `assets/scripts/app.js` handles library cards, bookmarks, routing, and Wordfold.
- `assets/scripts/arcade-games.js` contains Pulse Path, Pocket Balance, Shadow Stack, Odd Word Out, and Window Seat.
- Wordle, Twin Flip, and Tile Trail have individual scripts in `assets/scripts/`.
- `assets/scripts/spelling-bee.js` runs Spelling Bee. Its puzzles and word lists are in `assets/scripts/bee-words.js`.
- `assets/scripts/word-puzzles.js` runs Word Groups, Topic Hunt, Mini Crossword, and Letter Square, and the frame that all puzzle sets share. Their puzzles are in `assets/scripts/puzzle-data.js`.
- `assets/scripts/arcade-data.js` holds the puzzles for Twin Flip, Tile Trail, and the games in `arcade-games.js`.
- `assets/scripts/quiz-board.js` runs Quiz Board, the team game. Edit its questions in `assets/scripts/quiz-data.js`.
- `assets/styles/` contains the shared interface and game styles.

## Publish with GitHub Pages

Push the project to the repository's `main` branch. In **Settings → Pages**, select **Deploy from a branch**, then choose **main** and **/(root)** and save. Future pushes to that branch publish the static site automatically.

The expected project address after a successful deployment is [axmadjonteacher.github.io/playroom/](https://axmadjonteacher.github.io/playroom/). To check a release, open a game from the library, reload its URL, and verify that its board and controls appear.
