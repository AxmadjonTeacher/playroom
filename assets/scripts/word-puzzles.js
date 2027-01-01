// Every game with numbered puzzles uses this frame. It works through the puzzles in order,
// and remembers the current puzzle, the solved puzzles and the best scores.
function solvedPuzzles(id) {
  const list = read('playroom.solved.' + id, []);
  return Array.isArray(list) ? list.filter(Number.isInteger) : [];
}

function openPuzzleSet(id, title, rules, puzzles, play) {
  const key = 'playroom.' + id;
  const stored = read(key, null);
  const index = Number.isInteger(stored?.index) && puzzles[stored.index] ? stored.index : 0;
  const data = stored?.index === index && stored.data && typeof stored.data === 'object' ? stored.data : {};
  const listeners = new AbortController();
  openWordScreen(title, rules, `<section class="wp-game ${id}">
    <p class="sb-label wp-label"></p>
    <div class="wp-body"></div>
    <p class="wp-message" role="status"></p>
    <div class="sb-actions wp-actions"></div>
    <div class="sb-more"><button type="button" class="wp-next">New puzzle →</button></div>
  </section>`);
  const stage = main.querySelector('.wm-stage');
  const find = selector => main.querySelector(selector);
  const next = find('.wp-next');
  const bests = read('playroom.best.' + id, {});
  const scores = bests && typeof bests === 'object' ? bests : {};
  const setBest = value => { scores[index] = value; save('playroom.best.' + id, scores); return true; };
  const best = {
    get: () => Number.isFinite(scores[index]) ? scores[index] : null,
    lower: value => best.get() === null || value < best.get() ? setBest(value) : false,
    higher: value => best.get() === null || value > best.get() ? setBest(value) : false
  };
  function label() {
    const solved = solvedPuzzles(id);
    find('.wp-label').innerHTML = `Puzzle ${index + 1} of ${puzzles.length}${solved.includes(index) ? ' <b>✓ Solved</b>' : ''}<small>${solved.length} solved</small>`;
  }
  label();
  next.onclick = () => {
    listeners.abort();
    save(key, {index: (index + 1) % puzzles.length, data: {}});
    openPuzzleSet(id, title, rules, puzzles, play);
    main.tabIndex = -1;
    main.focus({preventScroll: true});
  };
  window.addEventListener('hashchange', () => listeners.abort(), {once: true, signal: listeners.signal});
  play({
    puzzle: puzzles[index], data, body: find('.wp-body'), actions: find('.wp-actions'),
    store: value => save(key, {index, data: value}),
    say(text, good = false) {
      find('.wp-message').textContent = text;
      find('.wp-message').classList.toggle('good', good);
    },
    best, signal: listeners.signal,
    // Pass false when the puzzle is over but not solved.
    finish(won = true) {
      next.classList.add('sb-again');
      const solved = solvedPuzzles(id);
      if (won && !solved.includes(index)) { save('playroom.solved.' + id, [...solved, index]); label(); }
    },
    onKey(handler) {
      document.addEventListener('keydown', event => {
        if (!stage.isConnected || event.metaKey || event.ctrlKey || event.altKey || event.isComposing) return;
        const onControl = event.target.closest?.('a,button');
        if ((event.key === 'Enter' || event.key === ' ') && onControl) return;
        if (handler(event.key)) event.preventDefault();
      }, {signal: listeners.signal});
    }
  });
}

function shuffled(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function puzzleButtons(list) {
  return list.map(([action, label]) => `<button type="button" data-do="${action}">${label}</button>`).join('');
}

/* Word Groups */
function openWordGroups() {
  openPuzzleSet('wordgroups', 'Word Groups', `<p class="wm-guide-lead">Sort the 16 words into four groups of four.</p>
    <ul>
      <li>Choose four words that belong together, then press <strong>Submit</strong>.</li>
      <li>A group can share a meaning, a topic or a grammar rule.</li>
      <li>You can make four mistakes. The game tells you when you are one word away.</li>
      <li><strong>Hint</strong> tells you the name of one group.</li>
    </ul>`, groupPuzzles, ({puzzle, data, body, actions, store, say, finish}) => {
    const words = puzzle.flatMap(([, list]) => list);
    const groupOf = word => puzzle.findIndex(([, list]) => list.includes(word));
    const validOrder = Array.isArray(data.order) && data.order.length === 16 && words.every(word => data.order.includes(word));
    let order = validOrder ? data.order : shuffled(words);
    const solved = validOrder && Array.isArray(data.solved) ? [...new Set(data.solved)].filter(i => puzzle[i]) : [];
    let misses = validOrder && Number.isInteger(data.misses) ? Math.min(4, Math.max(0, data.misses)) : 0;
    const tried = validOrder && Array.isArray(data.tried) ? data.tried : [];
    let chosen = [];
    const over = () => solved.length === 4 || misses >= 4;
    const keep = () => store({order, solved, misses, tried});

    actions.innerHTML = puzzleButtons([['shuffle', 'Shuffle'], ['clear', 'Clear'], ['hint', 'Hint'], ['submit', 'Submit']]);
    actions.querySelector('[data-do=submit]').classList.add('sb-enter');
    function row(i, missed) {
      const [name, list] = puzzle[i];
      return `<div class="wg-row g${i}"><strong>${name}</strong><span>${list.join(', ')}</span>${missed ? '<small>Not found</small>' : ''}</div>`;
    }
    function draw() {
      const rest = misses >= 4 ? [0,1,2,3].filter(i => !solved.includes(i)) : [];
      const open = over() ? [] : order.filter(word => !solved.includes(groupOf(word)));
      body.innerHTML = `<div class="wg-rows">${solved.map(i => row(i)).join('')}${rest.map(i => row(i, true)).join('')}</div>
        <div class="wg-grid">${open.map(word => `<button type="button" data-word="${word}" aria-pressed="${chosen.includes(word)}" class="${word.length > 9 ? 'long' : ''}">${word}</button>`).join('')}</div>
        ${over() ? '' : `<p class="wg-lives" aria-label="${4 - misses} mistakes left">Mistakes left: <span aria-hidden="true">${'●'.repeat(4 - misses)}${'○'.repeat(misses)}</span></p>`}`;
      actions.hidden = over();
      actions.querySelector('[data-do=submit]').disabled = chosen.length !== 4;
      actions.querySelector('[data-do=clear]').disabled = !chosen.length;
      if (over()) finish(solved.length === 4 && misses < 4);
    }
    function submit() {
      const id = [...chosen].sort().join('|');
      if (tried.includes(id)) { say('You already tried those four words.'); return; }
      const counts = [0,0,0,0];
      chosen.forEach(word => counts[groupOf(word)]++);
      if (Math.max(...counts) === 4) {
        solved.push(counts.indexOf(4));
        // The last four words are a group, so there is nothing left to solve.
        if (solved.length === 3) solved.push([0,1,2,3].find(i => !solved.includes(i)));
        chosen = [];
        say(solved.length === 4 ? (misses ? 'Well done! You found all four groups.' : 'Perfect! No mistakes.') : 'Correct!', true);
      } else {
        tried.push(id);
        misses++;
        if (misses >= 4) { chosen = []; say('No mistakes left. Here are the groups.'); }
        else say(Math.max(...counts) === 3 ? 'So close! One word is wrong.' : 'Not a group. Try again.');
      }
      keep();
      draw();
    }
    body.onclick = event => {
      const word = event.target.closest('[data-word]')?.dataset.word;
      if (!word) return;
      if (chosen.includes(word)) chosen = chosen.filter(w => w !== word);
      else if (chosen.length < 4) chosen.push(word);
      else { say('You can choose only four words.'); return; }
      say('');
      draw();
      [...body.querySelectorAll('[data-word]')].find(b => b.dataset.word === word)?.focus({preventScroll: true});
    };
    actions.onclick = event => {
      const action = event.target.closest('button')?.dataset.do;
      if (action === 'shuffle') { order = shuffled(order); keep(); draw(); }
      if (action === 'clear') { chosen = []; say(''); draw(); }
      if (action === 'hint') say('One group is: ' + puzzle[[0,1,2,3].find(i => !solved.includes(i))][0]);
      if (action === 'submit') submit();
    };
    draw();
    if (over()) say(solved.length === 4 ? 'You found all four groups.' : 'Here are the groups.', true);
    keep();
  });
}

/* Topic Hunt */
function openTopicHunt() {
  const size = 6;
  openPuzzleSet('topichunt', 'Topic Hunt', `<p class="wm-guide-lead">Find the hidden words. They all belong to one topic.</p>
    <ul>
      <li>Drag across the letters, or tap them one by one.</li>
      <li>A word can go in any direction and can turn corners.</li>
      <li>Every letter on the board is used in exactly one word.</li>
      <li><strong>Hint</strong> marks the letters of one word and shows where it starts.</li>
    </ul>`, topicPuzzles, ({puzzle, data, body, actions, store, say, finish}) => {
    const [topic, letters, words] = puzzle;
    const found = Array.isArray(data.found) ? [...new Set(data.found)].filter(i => words[i]) : [];
    let hinted = words[data.hinted] && !found.includes(data.hinted) ? data.hinted : -1;
    let path = [];
    let drag = null;
    const done = () => found.length === words.length;
    const near = (a, b) => a !== b && Math.abs(a % size - b % size) <= 1 && Math.abs(Math.floor(a / size) - Math.floor(b / size)) <= 1;
    const owner = cell => found.find(i => words[i][1].includes(cell));
    const points = cells => cells.map(c => (c % size + .5) + ',' + (Math.floor(c / size) + .5)).join(' ');

    body.innerHTML = `<h2 class="th-topic">${topic}</h2><p class="th-count"></p>
      <div class="th-board"><svg viewBox="0 0 ${size} ${size}" aria-hidden="true"></svg>${[...letters].map((l, i) =>
        `<button type="button" data-cell="${i}">${l.toUpperCase()}</button>`).join('')}</div>
      <p class="th-entry"></p><ul class="th-words"></ul>`;
    const board = body.querySelector('.th-board');
    const cells = [...board.querySelectorAll('button')];
    actions.innerHTML = puzzleButtons([['clear', 'Clear'], ['hint', 'Hint']]);
    function draw() {
      board.querySelector('svg').innerHTML = found.map(i => `<polyline class="found" points="${points(words[i][1])}"/>`).join('') +
        (path.length ? `<polyline class="path" points="${points(path)}"/>` : '');
      cells.forEach((cell, i) => {
        const at = hinted >= 0 ? words[hinted][1].indexOf(i) : -1;
        cell.className = [owner(i) !== undefined ? 'found' : '', path.includes(i) ? 'on' : '', at >= 0 ? 'hint' : '', at === 0 ? 'first' : ''].join(' ');
        cell.disabled = owner(i) !== undefined;
        cell.setAttribute('aria-label', `${letters[i].toUpperCase()}, row ${Math.floor(i / size) + 1}, column ${i % size + 1}${path.includes(i) ? ', selected' : ''}${at === 0 ? ', hint: first letter' : at > 0 ? ', hint' : ''}`);
      });
      body.querySelector('.th-count').textContent = `${found.length} of ${words.length} words found`;
      body.querySelector('.th-entry').textContent = path.map(c => letters[c]).join('').toUpperCase();
      body.querySelector('.th-words').innerHTML = words.map(([word], i) => `<li class="${found.includes(i) ? 'found' : ''}">${found.includes(i) ? word : `<span aria-label="${word.length} letters">${'•'.repeat(word.length)}</span>`}</li>`).join('');
      actions.hidden = done();
      if (done()) finish();
    }
    function check() {
      const text = path.map(c => letters[c]).join('');
      const i = words.findIndex(([word], n) => word === text && !found.includes(n));
      if (i < 0) return false;
      // If the same letters were reached another way, mark the word's own squares.
      found.push(i);
      if (hinted === i) hinted = -1;
      path = [];
      drag = null;
      store({found, hinted});
      say(done() ? 'You found every word!' : `Yes! ${text.toUpperCase()}`, true);
      draw();
      return true;
    }
    function step(cell, dragging) {
      if (owner(cell) !== undefined) return;
      const at = path.indexOf(cell);
      if (at >= 0) path = dragging ? path.slice(0, at + 1) : path.slice(0, at);
      else if (!path.length || near(path.at(-1), cell)) path.push(cell);
      else if (dragging) return;
      else path = [cell];
      say('');
      if (!check()) draw();
    }
    board.onpointerdown = event => {
      const cell = event.target.closest('[data-cell]');
      if (!cell || cell.disabled || event.button) return;
      drag = {start: Number(cell.dataset.cell), moved: false};
      if (event.target.hasPointerCapture?.(event.pointerId)) event.target.releasePointerCapture(event.pointerId);
    };
    board.onpointermove = event => {
      if (!drag) return;
      if (!event.buttons) { drag = null; return; }
      const cell = document.elementFromPoint(event.clientX, event.clientY)?.closest('[data-cell]');
      if (!cell || !board.contains(cell)) return;
      const box = cell.getBoundingClientRect();
      // Use the middle of each square, so diagonal moves don't catch a corner.
      if (Math.hypot(event.clientX - box.left - box.width / 2, event.clientY - box.top - box.height / 2) > box.width * .42) return;
      const i = Number(cell.dataset.cell);
      if (!drag.moved) {
        if (i === drag.start) return;
        drag.moved = true;
        path = [];
        step(drag.start, true);
      }
      if (drag && i !== path.at(-1)) step(i, true);
    };
    let skipClick = false;
    const release = () => {
      if (drag?.moved) {
        const text = path.map(c => letters[c]).join('').toUpperCase();
        path = [];
        if (text.length > 2) say(`${text} is not one of the words.`);
        draw();
        skipClick = true;
        setTimeout(() => skipClick = false, 0);
      }
      drag = null;
    };
    board.onpointerup = release;
    board.onpointercancel = release;
    board.onpointerleave = release;
    board.onclick = event => {
      const cell = event.target.closest('[data-cell]');
      if (cell && !skipClick) step(Number(cell.dataset.cell), false);
    };
    board.onkeydown = event => {
      const move = {ArrowLeft: [0,-1], ArrowRight: [0,1], ArrowUp: [-1,0], ArrowDown: [1,0]}[event.key];
      const from = Number(event.target.dataset.cell);
      if (!move || Number.isNaN(from)) return;
      event.preventDefault();
      let row = Math.floor(from / size) + move[0], col = from % size + move[1];
      while (row >= 0 && col >= 0 && row < size && col < size) {
        const cell = cells[row * size + col];
        if (!cell.disabled) { cell.focus(); return; }
        row += move[0]; col += move[1];
      }
    };
    actions.onclick = event => {
      const action = event.target.closest('button')?.dataset.do;
      if (action === 'clear') { path = []; say(''); draw(); }
      if (action === 'hint') {
        if (hinted < 0) hinted = words.findIndex((_, i) => !found.includes(i));
        path = [];
        store({found, hinted});
        say(`Look for a word with ${words[hinted][0].length} letters. The circle shows the first letter.`);
        draw();
      }
    };
    draw();
    if (done()) say('You found every word!', true);
  });
}

/* Mini Crossword */
function openMiniCrossword() {
  const across = [[0,'across',1],[10,'across',4],[20,'across',5],[0,'down',1],[2,'down',2],[4,'down',3]];
  openPuzzleSet('minicrossword', 'Mini Crossword', `<p class="wm-guide-lead">Use the clues to fill the grid. There are only six words.</p>
    <ul>
      <li>Choose a square or a clue, then type. Tap a square again to change direction.</li>
      <li><strong>Check</strong> marks any wrong letters.</li>
      <li><strong>Show letter</strong> fills in the square you have chosen.</li>
    </ul>`, crosswordPuzzles, ({puzzle, data, body, actions, store, say, finish, onKey}) => {
    const entries = across.map(([start, direction, number], i) => ({
      direction, number, word: puzzle[i], clue: crosswordClues[puzzle[i]],
      cells: [0,1,2,3,4].map(n => start + n * (direction === 'across' ? 1 : 5))
    }));
    const answer = {};
    entries.forEach(entry => entry.cells.forEach((cell, i) => answer[cell] = entry.word[i]));
    const letters = {};
    for (const cell in answer) if (/^[A-Z]$/.test(data.letters?.[cell] || '')) letters[cell] = data.letters[cell];
    const shown = Array.isArray(data.shown) ? data.shown.filter(cell => answer[cell]) : [];
    shown.forEach(cell => letters[cell] = answer[cell]);
    let wrong = [];
    let active = 0;
    let spot = 0;
    const done = () => Object.keys(answer).every(cell => letters[cell] === answer[cell]);
    const full = () => Object.keys(answer).every(cell => letters[cell]);
    const cellAt = () => entries[active].cells[spot];

    body.innerHTML = `<div class="mc-layout"><div class="mc-main">
        <div class="mc-grid">${Array.from({length: 25}, (_, i) => answer[i] ? `<button type="button" data-cell="${i}"><small></small><b></b></button>` : '<i></i>').join('')}</div>
        <p class="mc-clue" aria-live="polite"></p></div>
      <div class="mc-clues">${['across','down'].map(direction => `<h2>${direction === 'across' ? 'Across' : 'Down'}</h2><ul>${entries.map((entry, i) =>
        entry.direction === direction ? `<li><button type="button" data-entry="${i}"><b>${entry.number}</b><span>${entry.clue}</span></button></li>` : '').join('')}</ul>`).join('')}</div></div>
      <div class="wm-keys mc-keys">${['QWERTYUIOP','ASDFGHJKL','ZXCVBNM<'].map(row => `<div class="wm-keyrow">${[...row].map(k =>
        k === '<' ? '<button type="button" data-key="Backspace" aria-label="Delete" class="wide">⌫</button>' : `<button type="button" data-key="${k}">${k}</button>`).join('')}</div>`).join('')}</div>`;
    actions.innerHTML = puzzleButtons([['check', 'Check'], ['letter', 'Show letter']]);
    function draw() {
      const current = entries[active];
      for (const button of body.querySelectorAll('[data-cell]')) {
        const cell = Number(button.dataset.cell);
        const number = entries.find(entry => entry.cells[0] === cell)?.number;
        button.querySelector('small').textContent = number || '';
        button.querySelector('b').textContent = letters[cell] || '';
        button.className = [done() ? 'right' : '', !done() && current.cells.includes(cell) ? 'word' : '', !done() && cell === cellAt() ? 'here' : '', wrong.includes(cell) ? 'wrong' : '', shown.includes(cell) ? 'shown' : ''].join(' ');
        button.setAttribute('aria-label', `Row ${Math.floor(cell / 5) + 1}, column ${cell % 5 + 1}, ${letters[cell] || 'empty'}${wrong.includes(cell) ? ', wrong' : ''}`);
      }
      body.querySelectorAll('[data-entry]').forEach(button => {
        const entry = entries[button.dataset.entry];
        button.classList.toggle('on', !done() && entry === current);
        button.classList.toggle('filled', entry.cells.every(cell => letters[cell]));
      });
      body.querySelector('.mc-clue').textContent = done() ? '' : `${current.number} ${current.direction}: ${current.clue}`;
      body.querySelector('.mc-keys').hidden = done();
      actions.hidden = done();
      if (done()) finish();
    }
    const keep = () => store({letters, shown});
    function settle() {
      if (done()) say('Solved! Every word is right.', true);
      else if (full()) say('The grid is full, but something is wrong. Press Check.');
      else say('');
    }
    function advance() {
      if (spot < 4) { spot++; return; }
      // At the end of a word, go to the next word with an empty square.
      for (let n = 1; n < entries.length; n++) {
        const i = (active + n) % entries.length;
        const empty = entries[i].cells.findIndex(cell => !letters[cell]);
        if (empty >= 0) { active = i; spot = empty; return; }
      }
    }
    function press(key) {
      if (done()) return false;
      const cell = cellAt();
      if (/^[a-z]$/i.test(key)) {
        if (!shown.includes(cell)) letters[cell] = key.toUpperCase();
        wrong = wrong.filter(c => c !== cell);
        advance();
      } else if (key === 'Backspace') {
        if ((!letters[cell] || shown.includes(cell)) && spot) spot--;
        const target = cellAt();
        if (!shown.includes(target)) delete letters[target];
        wrong = wrong.filter(c => c !== target);
      } else if (key === ' ') toggle();
      else if (key.startsWith('Arrow')) {
        const [row, col] = {ArrowLeft: [0,-1], ArrowRight: [0,1], ArrowUp: [-1,0], ArrowDown: [1,0]}[key];
        const direction = row ? 'down' : 'across';
        let r = Math.floor(cell / 5) + row, c = cell % 5 + col;
        while (r >= 0 && c >= 0 && r < 5 && c < 5 && !answer[r * 5 + c]) { r += row; c += col; }
        if (r >= 0 && c >= 0 && r < 5 && c < 5) select(r * 5 + c, direction);
        draw();
        return true;
      } else return false;
      keep();
      draw();
      settle();
      return true;
    }
    function select(cell, direction = entries[active].direction) {
      const options = entries.map((_, i) => i).filter(i => entries[i].cells.includes(cell));
      active = options.find(i => entries[i].direction === direction) ?? options[0];
      spot = entries[active].cells.indexOf(cell);
    }
    function toggle() { select(cellAt(), entries[active].direction === 'across' ? 'down' : 'across'); }
    body.onclick = event => {
      const button = event.target.closest('button');
      if (!button || done()) return;
      if (button.dataset.key) press(button.dataset.key);
      if (button.dataset.cell) {
        const cell = Number(button.dataset.cell);
        if (cell === cellAt()) toggle(); else select(cell);
        draw();
      }
      if (button.dataset.entry) {
        active = Number(button.dataset.entry);
        spot = Math.max(0, entries[active].cells.findIndex(cell => !letters[cell]));
        draw();
      }
    };
    actions.onclick = event => {
      const action = event.target.closest('button')?.dataset.do;
      if (action === 'check') {
        wrong = Object.keys(answer).map(Number).filter(cell => letters[cell] && letters[cell] !== answer[cell]);
        draw();
        say(wrong.length ? `${wrong.length} ${wrong.length === 1 ? 'letter is' : 'letters are'} wrong.` : Object.keys(letters).length ? 'Everything is right so far!' : 'Type a letter first.', !wrong.length);
      }
      if (action === 'letter') {
        const cell = cellAt();
        letters[cell] = answer[cell];
        if (!shown.includes(cell)) shown.push(cell);
        wrong = wrong.filter(c => c !== cell);
        advance(); keep(); draw(); settle();
      }
    };
    // Mouse and touch presses keep focus off the keys, so Space and Enter stay free for the grid.
    body.onpointerdown = event => { if (event.target.closest('button')) event.preventDefault(); };
    onKey(press);
    const firstEmpty = entries.findIndex(entry => entry.cells.some(cell => !letters[cell]));
    if (firstEmpty >= 0) { active = firstEmpty; spot = entries[active].cells.findIndex(cell => !letters[cell]); }
    draw();
    if (done()) say('Solved! Every word is right.', true);
  });
}

/* Letter Square */
function openLetterSquare() {
  const goal = 5;
  const spots = [[20,0],[50,0],[80,0],[100,20],[100,50],[100,80],[80,100],[50,100],[20,100],[0,80],[0,50],[0,20]];
  openPuzzleSet('lettersquare', 'Letter Square', `<p class="wm-guide-lead">Use all 12 letters by making a chain of words.</p>
    <ul>
      <li>Words need at least <strong>three letters</strong>.</li>
      <li>The next letter must come from a <strong>different side</strong> of the square.</li>
      <li>Each new word starts with the <strong>last letter</strong> of the word before it.</li>
      <li>You can use a letter more than once.</li>
      <li>Try to finish in ${goal} words or fewer. You can use more if you need to.</li>
    </ul>
    <p>For example, FUN can be followed by NIGHT, and then TREE.</p>`, squarePuzzles, ({puzzle, data, body, actions, store, say, finish, onKey}) => {
    const [letters, ...solution] = puzzle;
    const side = letter => Math.floor(letters.indexOf(letter) / 3);
    const fits = word => [...word].every((l, i) => letters.includes(l) && (!i || side(l) !== side(word[i - 1])));
    let words = [];
    if (Array.isArray(data.words) && data.words.every((word, i) => typeof word === 'string' && squareWords.has(word) && fits(word) && (!i || word[0] === data.words[i - 1].at(-1)))) words = data.words;
    let gaveUp = data.gaveUp === true;
    let confirm = false;
    const carry = () => words.length ? words.at(-1).at(-1) : '';
    let entry = carry();
    const used = () => new Set(words.join(''));
    const done = () => used().size === 12;
    const point = letter => spots[letters.indexOf(letter)];
    const line = text => [...text].map(l => point(l).join(',')).join(' ');

    body.innerHTML = `<div class="ls-entry"></div><p class="ls-words"></p><div class="ls-square"><svg viewBox="0 0 100 100" aria-hidden="true"></svg>${[...letters].map((l, i) =>
      `<button type="button" data-letter="${l}" style="left:${spots[i][0]}%;top:${spots[i][1]}%">${l.toUpperCase()}</button>`).join('')}</div>`;
    actions.innerHTML = puzzleButtons([['delete', 'Delete'], ['restart', 'Restart'], ['answer', 'Answer'], ['enter', 'Enter']]);
    actions.querySelector('[data-do=enter]').classList.add('sb-enter');
    function draw() {
      const over = done() || gaveUp;
      const all = used();
      const chain = gaveUp ? solution : words;
      body.querySelector('.ls-entry').textContent = over ? '' : entry.toUpperCase();
      body.querySelector('.ls-entry').classList.toggle('typing', !over);
      body.querySelector('.ls-words').textContent = chain.length ? chain.map(w => w.toUpperCase()).join(' – ') : `Try to finish in ${goal} words or fewer.`;
      body.querySelector('svg').innerHTML = '<rect x="0" y="0" width="100" height="100"/>' + chain.map(w => `<polyline class="old" points="${line(w)}"/>`).join('') + (over ? '' : `<polyline class="now" points="${line(entry)}"/>`);
      for (const button of body.querySelectorAll('[data-letter]')) {
        const l = button.dataset.letter;
        const isUsed = gaveUp || all.has(l) || entry.includes(l);
        button.className = [isUsed ? 'used' : '', !over && entry.at(-1) === l ? 'here' : ''].join(' ');
        button.disabled = over || Boolean(entry) && side(l) === side(entry.at(-1));
        button.setAttribute('aria-label', l.toUpperCase() + (isUsed ? ', used' : ''));
      }
      actions.hidden = over;
      actions.querySelector('[data-do=answer]').textContent = confirm ? 'Show it?' : 'Answer';
      if (over) finish(!gaveUp);
    }
    const keep = () => store({words, gaveUp});
    function add(letter) {
      if (done() || gaveUp) return;
      confirm = false;
      if (!letters.includes(letter)) say(`${letter.toUpperCase()} is not on the square.`);
      else if (entry && side(letter) === side(entry.at(-1))) say(letter === entry.at(-1) ? 'You can’t use the same letter twice in a row.' : 'Choose a letter from a different side.');
      else if (entry.length < 16) { entry += letter; say(''); }
      draw();
    }
    function act(action) {
      if (done() || gaveUp) return;
      if (action !== 'answer') confirm = false;
      if (action === 'delete') {
        if (entry.length > (words.length ? 1 : 0)) entry = entry.slice(0, -1);
        else if (words.length) { entry = words.at(-1); words = words.slice(0, -1); keep(); }
        say('');
      }
      if (action === 'restart') { words = []; entry = ''; keep(); say(''); }
      if (action === 'answer') {
        if (confirm) { gaveUp = true; keep(); say('This is one way to do it in two words.'); }
        confirm = true;
      }
      if (action === 'enter' && entry.length > (words.length ? 1 : 0)) {
        if (entry.length < 3) say('Too short. Use three letters or more.');
        else if (words.includes(entry)) say(`You already used ${entry.toUpperCase()}.`);
        else if (!squareWords.has(entry)) say(`${entry.toUpperCase()} is not in the word list.`);
        else {
          words = [...words, entry];
          keep();
          entry = carry();
          const left = 12 - used().size;
          if (done()) say(`Done in ${words.length} ${words.length === 1 ? 'word' : 'words'}!${words.length <= goal ? ' You reached the goal.' : ''}`, true);
          else say(`Good! ${left} ${left === 1 ? 'letter' : 'letters'} left. Start the next word with ${entry.toUpperCase()}.`, true);
        }
      }
      draw();
    }
    body.onclick = event => {
      const letter = event.target.closest('[data-letter]')?.dataset.letter;
      if (letter) add(letter);
    };
    actions.onclick = event => act(event.target.closest('button')?.dataset.do);
    for (const area of [body, actions]) area.onpointerdown = event => { if (event.target.closest('button')) event.preventDefault(); };
    onKey(key => {
      if (/^[a-z]$/i.test(key)) add(key.toLowerCase());
      else if (key === 'Backspace') act('delete');
      else if (key === 'Enter') act('enter');
      else return false;
      return true;
    });
    draw();
    if (done()) say(`Done in ${words.length} ${words.length === 1 ? 'word' : 'words'}!`, true);
    else if (gaveUp) say('This is one way to do it in two words.');
  });
}
