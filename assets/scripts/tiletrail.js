function trailBoard(rows) {
  const tiles = rows.join('');
  return {tiles, width: rows[0].length, start: tiles.indexOf('S'), finish: tiles.indexOf('F'), total: tiles.replace(/#/g, '').length};
}

function trailNeighbors(board, tile) {
  const {tiles, width} = board;
  return [tile - width, tile + 1, tile + width, tile - 1].filter(next =>
    tiles[next] && tiles[next] !== '#' && (Math.abs(next - tile) === width || Math.floor(next / width) === Math.floor(tile / width)));
}

function trailMoveError(board, path, next) {
  if (!board.tiles[next] || board.tiles[next] === '#') return 'That tile is blocked.';
  if (!trailNeighbors(board, path.at(-1)).includes(next)) return 'Choose a tile directly beside the end of your trail.';
  if (path.includes(next)) return 'You have already used that tile. Undo to go back.';
  if (next === board.finish && path.length + 1 !== board.total) return 'Save the flag for your last tile.';
  return '';
}

// Returns the rest of the trail after `path`, or null if it can't be finished.
function trailSolve(board, path) {
  const used = new Set(path);
  const rest = [];
  function reachable(from) {
    const seen = new Set([from]);
    const queue = [from];
    while (queue.length) for (const next of trailNeighbors(board, queue.pop())) if (!used.has(next) && !seen.has(next)) { seen.add(next); queue.push(next); }
    return used.size + seen.size - 1 === board.total;
  }
  function go(tile) {
    if (tile === board.finish) return used.size === board.total;
    if (!reachable(tile)) return false;
    for (const next of trailNeighbors(board, tile)) {
      if (used.has(next) || next === board.finish && used.size + 1 !== board.total) continue;
      used.add(next);
      rest.push(next);
      if (go(next)) return true;
      used.delete(next);
      rest.pop();
    }
    return false;
  }
  return go(path.at(-1)) ? rest : null;
}

function openTileTrail() {
  openPuzzleSet('tiletrail', 'Tile Trail', `<p class="wm-guide-lead">Draw one path from the dot to the flag.</p>
    <ul>
      <li>Step on every open tile exactly once. The flag must be your last tile.</li>
      <li>Move up, down, left or right. Dark tiles are blocked.</li>
      <li>Tap a tile, or use the arrow keys. Press Backspace to undo.</li>
      <li>Tap a tile on your trail to go back to it.</li>
      <li><strong>Hint</strong> takes the next correct step. If you are on a wrong path, it takes you back first.</li>
    </ul>`, trailPuzzles, ({puzzle, data, body, actions, store, say, finish}) => {
    const board = trailBoard(puzzle);
    let path = [board.start];
    if (Array.isArray(data.path) && data.path[0] === board.start) {
      for (const tile of data.path.slice(1)) {
        if (trailMoveError(board, path, tile)) break;
        path.push(tile);
      }
    }
    const done = () => path.at(-1) === board.finish;
    body.innerHTML = `<p class="wp-count"></p><div class="tt-board" style="--tt-cols:${board.width}" role="group" aria-label="Trail board. Use the arrow keys to move and Backspace to undo."></div>`;
    const field = body.querySelector('.tt-board');
    actions.innerHTML = puzzleButtons([['undo', 'Undo'], ['restart', 'Restart'], ['hint', 'Hint']]);

    function draw(note = '') {
      const head = path.at(-1);
      let open = 0;
      field.innerHTML = Array.from(board.tiles, (type, tile) => {
        if (type === '#') return '<span class="tt-rock" aria-hidden="true"></span>';
        const index = path.indexOf(tile);
        const here = tile === head;
        const available = !done() && !trailMoveError(board, path, tile);
        if (available) open++;
        const state = here ? 'trail head' : index >= 0 ? 'visited' : available ? 'available' : 'open';
        const links = index < 0 ? '' : [path[index - 1], path[index + 1]].filter(n => n !== undefined).map(n => {
          const diff = n - tile;
          return `<i aria-hidden="true" class="tt-line ${diff === 1 ? 'east' : diff === -1 ? 'west' : diff > 0 ? 'south' : 'north'}"></i>`;
        }).join('');
        return `<button class="tt-cell" type="button" data-tile="${tile}" data-state="${state}" tabindex="${here ? 0 : -1}"
          aria-label="Row ${Math.floor(tile / board.width) + 1}, column ${tile % board.width + 1}, ${state}${type === 'F' ? ', finish flag' : ''}">${links}<b aria-hidden="true">${type === 'F' ? '⚑' : here || type === 'S' ? '●' : ''}</b></button>`;
      }).join('');
      body.querySelector('.wp-count').textContent = `${path.length} of ${board.total} tiles`;
      actions.hidden = done();
      for (const name of ['undo', 'restart']) actions.querySelector(`[data-do=${name}]`).disabled = path.length === 1;
      if (done()) { say('Trail complete!', true); finish(); }
      else say(note || (open ? '' : 'Dead end. Undo, or press Hint.'));
    }
    function commit(note) {
      store({path});
      draw(note);
      field.querySelector('[tabindex="0"]').focus({preventScroll: true});
    }
    function step(tile) {
      if (done()) return;
      const at = path.indexOf(tile);
      if (at >= 0 && at < path.length - 1) { path = path.slice(0, at + 1); commit(); return; }
      if (at >= 0) return;
      const error = trailMoveError(board, path, tile);
      if (error) { say(error); return; }
      path.push(tile);
      commit();
    }
    function undo() {
      if (path.length < 2 || done()) return;
      path.pop();
      commit();
    }
    field.onclick = event => {
      const cell = event.target.closest('[data-tile]');
      if (cell) step(Number(cell.dataset.tile));
    };
    field.onkeydown = event => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const move = {ArrowLeft: -1, ArrowRight: 1, ArrowUp: -board.width, ArrowDown: board.width}[event.key];
      if (move) {
        event.preventDefault();
        const next = path.at(-1) + move;
        // Moving back along the trail undoes the last step.
        if (next === path.at(-2)) undo();
        else if (!path.includes(next)) step(next);
      } else if (event.key === 'Backspace') {
        event.preventDefault();
        undo();
      }
    };
    actions.onclick = event => {
      const action = event.target.closest('button')?.dataset.do;
      if (action === 'undo') undo();
      if (action === 'restart') { path = [board.start]; commit(); }
      if (action === 'hint') {
        const before = path.length;
        let rest;
        while (!(rest = trailSolve(board, path))) path.pop();
        if (path.length < before) commit(`That way was blocked, so you went back ${before - path.length} ${before - path.length === 1 ? 'step' : 'steps'}. Press Hint again for the next step.`);
        else { path.push(rest[0]); commit('One step added.'); }
      }
    };
    draw();
  });
}
