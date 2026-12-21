const trailMaps = [
  ['#..S', '...F', '...#', '..##'],
  ['....', '...S', '...#', '..F#'],
  ['.....', '....S', '.F#.#', '.#..#', '...##'],
  ['....#', '....#', '....S', '....F', '###..'],
  ['....#', '.##..', '.....', '..S..', '.F#..'],
  ['....##', '.##..#', '..#S.#', '#.#..F', '......', '...#..'],
  ['F.#...', '#.#...', '..#...', '....#.', '#S..#.', '#.....'],
  ['##..##', '#....#', '..S..F', '......', '......', '......']
];
const trailKey = 'playroom.tiletrail.1';

function trailBoard(level) {
  const rows = trailMaps[level];
  const tiles = rows.join('');
  return {tiles, width:rows.length, start:tiles.indexOf('S'), finish:tiles.indexOf('F'), total:tiles.replace(/#/g,'').length};
}

function trailAdjacent(a, b, width) {
  return Math.abs(a % width - b % width) + Math.abs(Math.floor(a / width) - Math.floor(b / width)) === 1;
}

function trailMoveError(board, path, next) {
  if (!Number.isInteger(next) || !board.tiles[next] || board.tiles[next] === '#') return 'That tile is blocked.';
  if (!trailAdjacent(path.at(-1), next, board.width)) return 'Choose a tile directly beside the trail head.';
  if (path.includes(next)) return 'That tile is on your trail. Undo to retrace your steps.';
  if (next === board.finish && path.length + 1 !== board.total) return 'Save the flag for your last tile.';
  return '';
}

function openTileTrail() {
  const stored = read(trailKey, null);
  let level = Number.isInteger(stored?.level) && trailMaps[stored.level] ? stored.level : 0;
  let board = trailBoard(level);
  let path = [board.start];
  if (stored?.path?.[0] === board.start && Array.isArray(stored.path)) {
    for (const tile of stored.path.slice(1)) {
      if (trailMoveError(board, path, tile)) break;
      path.push(tile);
    }
  }

  document.title = 'Tile Trail · Playroom';
  main.innerHTML = `<a class="back" href="#home">← Arcade</a>
    <section class="tt-game" aria-labelledby="tt-title">
      <div class="tt-intro"><span class="eyebrow">Logic game</span><h1 id="tt-title">Tile Trail</h1>
        <p>Draw one continuous trail from the dot to the flag. Step on every open tile exactly once.</p>
        <div class="tt-stats"><div><span>Trail</span><strong id="tt-level"></strong></div><div><span>Tiles visited</span><strong id="tt-count"></strong></div></div>
        <div class="tt-actions"><button type="button" id="tt-undo">↶ Undo</button><button type="button" id="tt-reset">Restart trail</button></div>
      </div>
      <div class="tt-play"><div class="tt-board" role="group" aria-label="Trail board. Use the arrow keys to move and Backspace to undo."></div>
        <p class="tt-status" role="status"></p><button class="tt-next" hidden></button>
      </div>
    </section>`;
  const field = main.querySelector('.tt-board');
  const status = main.querySelector('.tt-status');
  const nextButton = main.querySelector('.tt-next');
  const undoButton = main.querySelector('#tt-undo');
  const resetButton = main.querySelector('#tt-reset');
  const levelText = main.querySelector('#tt-level');
  const count = main.querySelector('#tt-count');

  function draw(note = '') {
    const head = path.at(-1);
    const complete = head === board.finish;
    field.style.setProperty('--tt-cols', board.width);
    const nextSteps = [];
    field.innerHTML = Array.from(board.tiles, (type, tile) => {
      if (type === '#') return '<span class="tt-rock" aria-hidden="true"></span>';
      const index = path.indexOf(tile);
      const here = tile === head;
      const available = !complete && !trailMoveError(board, path, tile);
      if (available) nextSteps.push(tile);
      const state = here ? 'trail head' : index >= 0 ? 'visited' : available ? 'available' : 'open';
      const label = `Row ${Math.floor(tile / board.width)+1}, column ${tile % board.width+1}, ${state}`;
      let links = '';
      if (index >= 0) {
        for (const neighbor of [path[index-1], path[index+1]]) {
          if (neighbor === undefined) continue;
          const diff = neighbor - tile;
          const direction = diff === 1 ? 'east' : diff === -1 ? 'west' : diff > 0 ? 'south' : 'north';
          links += `<i aria-hidden="true" class="tt-line ${direction}"></i>`;
        }
      }
      const marker = type === 'F' ? '⚑' : here || type === 'S' ? '●' : '';
      return `<button class="tt-cell" type="button" data-tile="${tile}" data-state="${state}"
        aria-label="${label}${type === 'F' ? ', finish flag' : ''}" tabindex="${here ? 0 : -1}">${links}<b aria-hidden="true">${marker}</b></button>`;
    }).join('');
    levelText.textContent = (level+1)+' / '+trailMaps.length;
    count.textContent = path.length+' / '+board.total;
    undoButton.disabled = resetButton.disabled = path.length === 1;
    nextButton.hidden = !complete;
    nextButton.textContent = level === trailMaps.length-1 ? 'Play trails again ↻' : 'Next trail →';
    status.textContent = note || (complete ? (level === trailMaps.length-1 ? 'All eight trails complete!' : 'Trail complete!')
      : nextSteps.length ? 'Tap a neighboring tile or use the arrow keys.' : 'Dead end. Undo a step to try a different route.');
  }
  function commit() {
    save(trailKey, {level, path});
    draw();
    if (!nextButton.hidden) nextButton.focus();
    else field.querySelector('[tabindex="0"]').focus({preventScroll:true});
  }
  function step(tile) {
    if (path.at(-1) === board.finish) return;
    const error = trailMoveError(board, path, tile);
    if (error) {status.textContent = error; return;}
    path.push(tile);
    commit();
  }
  function undo() {
    if (path.length < 2) return;
    path.pop();
    commit();
  }
  field.onclick = event => {
    const cell = event.target.closest('[data-tile]');
    if (cell) step(Number(cell.dataset.tile));
  };
  field.onkeydown = event => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const offsets = {ArrowLeft:-1, ArrowRight:1, ArrowUp:-board.width, ArrowDown:board.width};
    if (Object.hasOwn(offsets,event.key)) {
      event.preventDefault();
      step(path.at(-1)+offsets[event.key]);
    } else if (event.key === 'Backspace') {
      event.preventDefault();
      undo();
    }
  };
  undoButton.onclick = undo;
  resetButton.onclick = () => { path = [board.start]; commit(); };
  nextButton.onclick = () => {
    level = (level+1) % trailMaps.length;
    board = trailBoard(level);
    path = [board.start];
    commit();
  };
  draw();
}
