const arcadeGames = [
  ['pulsepath','Pulse Path','Rhythm','Keep the beat after the dot disappears.','●',openPulsePath],
  ['pocketbalance','Pocket Balance','Number puzzle','Place the weights to balance the beam.','⚖',openPocketBalance],
  ['shadowstack','Shadow Stack','Spatial puzzle','Turn the shapes to match the shadow.','◩',openShadowStack],
  ['oddwordout','Odd Word Out','Vocabulary','Find the word that doesn’t belong, and learn why.','≠',openOddWordOut],
  ['windowseat','Window Seat','Reading puzzle','Read the clues and find everyone’s seat.','▦',openWindowSeat]
].map(([id,title,type,description,icon,open]) => ({
  id,title,type,description,open,art:id,href:'#'+id,action:'Play game',
  cover:`<span class="ag-emblem">${icon}</span>`
}));

/* Pulse Path */
function openPulsePath() {
  openPuzzleSet('pulsepath', 'Pulse Path', `<p class="wm-guide-lead">Tap when the hidden dot reaches the last marker.</p>
    <ul>
      <li>The dot moves from marker to marker with a steady beat, then disappears.</li>
      <li>Keep counting the beat, and press the button (or Space) when the dot should reach marker five.</li>
      <li><strong>Practice run</strong> shows the dot all the way.</li>
      <li>Later levels are faster, or hide the dot sooner.</li>
    </ul>`, pulsePuzzles, ({puzzle: [beat, visible], data, body, actions, store, say, finish, best, signal, onKey}) => {
    const allowed = Math.round(beat * .28);
    let won = data.won === true;
    let start = 0, frame, running = false, practice = false;
    body.innerHTML = `<p class="pg-lead">The dot disappears after marker ${visible + 1}. Be within ${allowed} ms of the last beat.</p>
      <div class="ag-board"><div class="pp-track"><div class="pp-line"></div>${'<i></i>'.repeat(5)}<b></b></div><button type="button" class="ag-action">Start</button></div>
      <p class="wp-count"></p>`;
    actions.innerHTML = puzzleButtons([['practice', 'Practice run']]);
    const dot = body.querySelector('.pp-track b');
    const button = body.querySelector('.ag-action');
    function rest() {
      cancelAnimationFrame(frame);
      running = false;
      dot.hidden = false;
      dot.style.left = '0%';
      button.textContent = won ? 'Play again' : 'Start';
      actions.querySelector('button').disabled = false;
      body.querySelector('.wp-count').textContent = best.get() === null ? '' : `Best: ${best.get()} ms away`;
    }
    function move(now) {
      const step = Math.max(0, now - start) / beat;
      dot.style.left = Math.min(100, step * 25) + '%';
      dot.hidden = !practice && step > visible + .12;
      if (step > (practice ? 4.4 : 6)) { const was = practice; rest(); say(was ? 'Now try it without the dot.' : 'Too late. Try again.'); return; }
      frame = requestAnimationFrame(move);
    }
    function run(slow) {
      practice = slow;
      running = true;
      start = performance.now();
      button.textContent = slow ? 'Watch…' : 'Tap on beat five';
      actions.querySelector('button').disabled = true;
      say('Count: one, two, three, four, five.');
      move(start);
    }
    function press() {
      if (!running) { run(false); return; }
      if (practice) return;
      const off = Math.round(performance.now() - start - beat * 4);
      // Ignore an accidental double tap on Start.
      if (off < -beat * 3.6) return;
      const text = off === 0 ? 'Exactly on the beat!' : `${Math.abs(off)} ms ${off < 0 ? 'early' : 'late'}.`;
      if (Math.abs(off) <= allowed) {
        won = true;
        store({won});
        const record = best.lower(Math.abs(off));
        rest();
        say(`${text} Beat caught!${record ? ' New best!' : ''}`, true);
        finish();
      } else { rest(); say(text + ' Try again.'); }
    }
    button.onclick = press;
    actions.onclick = event => { if (event.target.closest('button') && !running) run(true); };
    onKey(key => key === ' ' ? (press(), true) : false);
    signal.addEventListener('abort', () => cancelAnimationFrame(frame));
    rest();
    if (won) finish();
  });
}

/* Pocket Balance */
const weightText = n => n + (n === 1 ? ' unit' : ' units');

function balanceSolutions([reach, weights, fixed]) {
  const base = fixed.reduce((sum, [peg, weight]) => sum + peg * weight, 0);
  const pegs = Array.from({length: reach * 2 + 1}, (_, i) => i - reach).filter(p => p && !fixed.some(([peg]) => peg === p));
  const found = [];
  (function place(i, used, sum) {
    if (i === weights.length) { if (sum === 0) found.push(used); return; }
    for (const peg of pegs) if (!used.includes(peg)) place(i + 1, [...used, peg], sum + peg * weights[i]);
  })(0, [], base);
  return found;
}

function openPocketBalance() {
  openPuzzleSet('pocketbalance', 'Pocket Balance', `<p class="wm-guide-lead">Place every weight so the beam is level.</p>
    <ul>
      <li>Choose a weight, then choose a peg.</li>
      <li>A weight pulls harder when it is further from the middle. Its pull is <strong>weight × distance</strong>.</li>
      <li>For example, 2 on peg 3 pulls with 6. That balances 6 on peg 1 on the other side.</li>
      <li>Dark weights are fixed. You can’t move them.</li>
      <li><strong>Hint</strong> puts one weight in a correct place.</li>
    </ul>`, balancePuzzles, ({puzzle, data, body, actions, store, say, finish}) => {
    const [reach, weights, fixed] = puzzle;
    const pegs = Array.from({length: reach * 2 + 1}, (_, i) => i - reach).filter(Boolean);
    const solutions = balanceSolutions(puzzle);
    const fixedAt = peg => fixed.find(([p]) => p === peg)?.[1];
    let placed = weights.map(() => null);
    if (Array.isArray(data.placed) && data.placed.length === weights.length) {
      data.placed.forEach((peg, i) => { if (pegs.includes(peg) && !fixedAt(peg) && !placed.includes(peg)) placed[i] = peg; });
    }
    let selected = Math.max(0, placed.indexOf(null));
    const pull = side => [...fixed, ...placed.map((peg, i) => [peg || 0, weights[i]])].filter(([peg]) => peg * side > 0).reduce((sum, [peg, weight]) => sum + Math.abs(peg) * weight, 0);
    const done = () => !placed.includes(null) && pull(-1) === pull(1);
    body.innerHTML = '<div class="ag-board"><div class="pb-pulls"><span></span><span></span></div><div class="pb-platform"><div class="pb-beam"></div><div class="pb-pivot">▲</div></div><div class="ag-options"></div></div>';
    actions.innerHTML = puzzleButtons([['restart', 'Restart'], ['hint', 'Hint']]);
    const beam = body.querySelector('.pb-beam');
    function draw(note) {
      const left = pull(-1), right = pull(1);
      beam.style.transform = `rotate(${Math.max(-7, Math.min(7, (right - left) * .7))}deg)`;
      beam.style.setProperty('--pegs', pegs.length);
      beam.innerHTML = pegs.map(peg => {
        const i = placed.indexOf(peg);
        const weight = fixedAt(peg) || (i < 0 ? 0 : weights[i]);
        return `<button type="button" data-peg="${peg}" ${fixedAt(peg) || done() ? 'disabled' : ''} class="${fixedAt(peg) ? 'fixed' : weight ? 'full' : ''}" aria-label="Peg ${Math.abs(peg)} ${peg < 0 ? 'left' : 'right'}, ${weight ? weightText(weight) + (fixedAt(peg) ? ', fixed' : '') : 'empty'}"><b>${weight || '·'}</b><small>${Math.abs(peg)}</small></button>`;
      }).join('');
      const [a, b] = body.querySelectorAll('.pb-pulls span');
      a.textContent = 'Left pull: ' + left;
      b.textContent = 'Right pull: ' + right;
      body.querySelector('.ag-options').innerHTML = done() ? '' : weights.map((w, i) => `<button type="button" data-weight="${i}" aria-pressed="${i === selected}" class="${placed[i] === null ? '' : 'placed'}">${weightText(w)}${placed[i] === null ? '' : ' ✓'}</button>`).join('');
      actions.hidden = done();
      if (done()) { say(`Level! Both sides pull with ${left}.`, true); finish(); }
      else say(note || (placed.includes(null) ? '' : 'Every weight is placed, but the beam isn’t level. Move one.'));
    }
    body.onclick = event => {
      const button = event.target.closest('button');
      if (!button || done()) return;
      if (button.dataset.weight) { selected = Number(button.dataset.weight); draw(); return; }
      const peg = Number(button.dataset.peg);
      const there = placed.indexOf(peg);
      // Tapping a placed weight picks it up; placing onto one swaps them.
      if (there === selected) placed[selected] = null;
      else {
        if (there >= 0) placed[there] = placed[selected];
        placed[selected] = peg;
        const next = placed.indexOf(null);
        if (next >= 0) selected = next;
      }
      store({placed});
      draw();
    };
    actions.onclick = event => {
      const action = event.target.closest('button')?.dataset.do;
      if (action === 'restart') { placed = weights.map(() => null); selected = 0; store({placed}); draw(); }
      if (action === 'hint') {
        const score = solution => solution.filter((peg, i) => peg === placed[i]).length;
        const target = solutions.reduce((a, b) => score(b) > score(a) ? b : a);
        const i = target.findIndex((peg, n) => peg !== placed[n]);
        const there = placed.indexOf(target[i]);
        if (there >= 0) placed[there] = null;
        placed[i] = target[i];
        selected = Math.max(0, placed.indexOf(null));
        store({placed});
        draw(`${weightText(weights[i])} goes on peg ${Math.abs(target[i])} on the ${target[i] < 0 ? 'left' : 'right'}.`);
      }
    };
    draw();
  });
}

/* Shadow Stack */
const rotateMask = mask => mask.map(p => (p % 3) * 3 + 2 - Math.floor(p / 3));

function openShadowStack() {
  openPuzzleSet('shadowstack', 'Shadow Stack', `<p class="wm-guide-lead">Turn the shapes until your stack looks like the target.</p>
    <ul>
      <li>Tap a shape to turn it. All the shapes are placed on top of each other.</li>
      <li>A darker square means that more shapes cover it.</li>
      <li>Later puzzles use three shapes.</li>
      <li><strong>Hint</strong> turns one shape to the correct position.</li>
    </ul>`, shadowPuzzles, ({puzzle: [masks, answer], data, body, actions, store, say, finish}) => {
    let turns = Array.isArray(data.turns) && data.turns.length === masks.length && data.turns.every(t => [0,1,2,3].includes(t)) ? data.turns : masks.map(() => 0);
    const turned = (mask, n) => { for (let i = 0; i < n; i++) mask = rotateMask(mask); return mask; };
    const layers = list => {
      const grid = Array(9).fill(0);
      masks.forEach((mask, i) => turned(mask, list[i]).forEach(p => grid[p]++));
      return grid;
    };
    const goal = layers(answer);
    const shape = (cells, label) => `<div class="ss-grid" role="img" aria-label="${label}: ${[0,3,6].map(r => cells.slice(r, r + 3).join(' ')).join(', ')}">${cells.map(n => `<i data-depth="${n}"></i>`).join('')}</div>`;
    const done = () => layers(turns).every((n, i) => n === goal[i]);
    body.innerHTML = '<div class="ag-board"></div>';
    const board = body.firstElementChild;
    actions.innerHTML = puzzleButtons([['hint', 'Hint']]);
    function draw() {
      board.innerHTML = `<div class="ss-display"><div><h2>Target</h2>${shape(goal, 'Target')}</div><div><h2>Your stack</h2>${shape(layers(turns), 'Your stack')}</div></div>
        <div class="ss-controls">${masks.map((mask, i) => {
          const cells = turned(mask, turns[i]);
          return `<button type="button" data-mask="${i}" ${done() ? 'disabled' : ''} aria-label="Turn shape ${'ABC'[i]}">${shape(Array.from({length: 9}, (_, p) => Number(cells.includes(p))), 'Shape')}<span>${'ABC'[i]} ↻</span></button>`;
        }).join('')}</div>`;
      actions.hidden = done();
      if (done()) { say('The shadows match!', true); finish(); }
    }
    board.onclick = event => {
      const i = event.target.closest('[data-mask]')?.dataset.mask;
      if (i === undefined || done()) return;
      turns = turns.map((t, n) => n === Number(i) ? (t + 1) % 4 : t);
      say('');
      store({turns});
      draw();
      board.querySelector(`[data-mask="${i}"]`).focus({preventScroll: true});
    };
    actions.onclick = event => {
      if (!event.target.closest('button')) return;
      const i = turns.findIndex((t, n) => t !== answer[n]);
      turns = turns.map((t, n) => n === i ? answer[n] : t);
      say(`Shape ${'ABC'[i]} is now correct.`);
      store({turns});
      draw();
    };
    draw();
  });
}

/* Odd Word Out */
function openOddWordOut() {
  openPuzzleSet('oddwordout', 'Odd Word Out', `<p class="wm-guide-lead">Three words belong together. Find the one that doesn’t.</p>
    <ul>
      <li>Think about meaning, grammar, spelling and sound.</li>
      <li>You have one try for each question, and then you see the reason.</li>
      <li>Each set has five questions. The sets get harder.</li>
    </ul>`, oddPuzzles, ({puzzle, data, body, actions, store, say, finish, best}) => {
    let answers = Array.isArray(data.answers) ? data.answers.slice(0, puzzle.length) : [];
    if (!answers.every((word, i) => puzzle[i][0].includes(word))) answers = [];
    let at = answers.length;
    let order = at < puzzle.length ? shuffled(puzzle[at][0]) : [];
    const right = () => answers.filter((word, i) => word === puzzle[i][0][3]).length;
    actions.innerHTML = puzzleButtons([['again', 'Try this set again']]);
    function draw() {
      const over = at >= puzzle.length;
      actions.hidden = !over;
      if (over) {
        body.innerHTML = `<h2 class="wp-title">You got ${right()} of ${puzzle.length}</h2>
          <ul class="ow-review">${puzzle.map(([words, reason], i) => `<li class="${answers[i] === words[3] ? 'good' : 'bad'}"><strong>${words[3]}</strong> <span>${reason}</span></li>`).join('')}</ul>`;
        say(`Best: ${best.get()} of ${puzzle.length}`);
        finish(best.get() === puzzle.length);
        return;
      }
      const [words, reason] = puzzle[at];
      const answered = answers.length > at;
      body.innerHTML = `<p class="wp-count">Question ${at + 1} of ${puzzle.length}</p>
        <div class="ow-grid">${order.map(word => `<button type="button" data-word="${word}" ${answered ? 'disabled' : ''} class="${!answered ? '' : word === words[3] ? 'right' : word === answers[at] ? 'wrong' : ''}">${word}</button>`).join('')}</div>
        ${answered ? `<p class="ow-reason">${reason}</p><button type="button" class="primary" data-next>${at === puzzle.length - 1 ? 'See your score' : 'Next question'} →</button>` : ''}`;
    }
    body.onclick = event => {
      if (event.target.closest('[data-next]')) {
        at++;
        if (at < puzzle.length) order = shuffled(puzzle[at][0]);
        else best.higher(right());
        say('');
        draw();
        body.querySelector('button')?.focus({preventScroll: true});
        return;
      }
      const word = event.target.closest('[data-word]')?.dataset.word;
      if (!word || answers.length > at) return;
      answers.push(word);
      if (answers.length === puzzle.length) best.higher(right());
      store({answers});
      const odd = puzzle[at][0][3];
      say(word === odd ? 'Correct!' : `The odd word is “${odd}”.`, word === odd);
      draw();
      body.querySelector('[data-next]').focus({preventScroll: true});
    };
    actions.onclick = event => {
      if (!event.target.closest('button')) return;
      answers = [];
      at = 0;
      order = shuffled(puzzle[0][0]);
      store({answers});
      say('');
      draw();
    };
    draw();
  });
}

/* Window Seat */
const seatClues = {
  behind: ['{a} sits directly behind {b}.', (a, b, s) => a.row === b.row + 1 && a.col === b.col],
  front: ['{a} sits directly in front of {b}.', (a, b) => a.row === b.row - 1 && a.col === b.col],
  next: ['{a} sits next to {b}.', (a, b) => a.row === b.row && Math.abs(a.col - b.col) === 1 && a.side === b.side],
  notnext: ['{a} doesn’t sit next to {b}.', (a, b) => !(a.row === b.row && Math.abs(a.col - b.col) === 1 && a.side === b.side)],
  across: ['{a} sits across the aisle from {b}.', (a, b) => a.row === b.row && Math.abs(a.col - b.col) === 1 && a.side !== b.side],
  same: ['{a} and {b} sit in the same row.', (a, b) => a.row === b.row],
  different: ['{a} and {b} sit in different rows.', (a, b) => a.row !== b.row],
  window: ['{a} has a window seat.', a => a.window],
  nowindow: ['{a} doesn’t have a window seat.', a => !a.window],
  frontrow: ['{a} sits in the front row.', a => a.row === 0],
  backrow: ['{a} sits in the back row.', a => a.row === 1],
  left: ['{a} sits on the left of the aisle.', a => a.side === 0],
  right: ['{a} sits on the right of the aisle.', a => a.side === 1]
};

function openWindowSeat() {
  openPuzzleSet('windowseat', 'Window Seat', `<p class="wm-guide-lead">Read the clues and work out where everyone sits.</p>
    <ul>
      <li>Choose a person, then choose a seat. Choose a full seat to swap two people.</li>
      <li><strong>Next to</strong> means beside someone, with no aisle between them.</li>
      <li><strong>Across the aisle from</strong> means in the same row, just on the other side of the aisle.</li>
      <li><strong>Directly behind</strong> means in the next row back, in the same place.</li>
      <li><strong>Check</strong> shows which clues are right (✓) and wrong (✗). <strong>Hint</strong> seats one person.</li>
    </ul>`, cabinPuzzles, ({puzzle, data, body, actions, store, say, finish}) => {
    const [[left, rightSeats], rows, names, clues, answer] = puzzle;
    const cols = left + rightSeats;
    const spot = seat => ({row: Math.floor(seat / cols), col: seat % cols, side: Number(seat % cols >= left), window: seat % cols === 0 || seat % cols === cols - 1});
    let seats = names.map(() => -1);
    if (Array.isArray(data.seats) && data.seats.length === names.length) data.seats.forEach((seat, i) => { if (Number.isInteger(seat) && seat >= 0 && seat < names.length && !seats.includes(seat)) seats[i] = seat; });
    let selected = Math.max(0, seats.indexOf(-1));
    let checked = false;
    const words = ([type, a, b]) => seatClues[type][0].replace('{a}', names[a]).replace('{b}', names[b]);
    const holds = ([type, a, b]) => seatClues[type][1](spot(seats[a]), b === undefined ? null : spot(seats[b]));
    const ready = ([, a, b]) => seats[a] >= 0 && (b === undefined || seats[b] >= 0);
    const done = () => !seats.includes(-1) && clues.every(holds);
    actions.innerHTML = puzzleButtons([['restart', 'Restart'], ['hint', 'Hint'], ['check', 'Check']]);
    actions.querySelector('[data-do=check]').classList.add('sb-enter');
    function draw() {
      body.innerHTML = `<div class="ag-board"><ol class="ws-clues">${clues.map(clue => {
          const mark = done() || checked && ready(clue) ? holds(clue) ? 'yes' : 'no' : '';
          return `<li class="${mark}">${words(clue)}${mark ? `<b aria-label="${mark === 'yes' ? 'right' : 'wrong'}">${mark === 'yes' ? '✓' : '✗'}</b>` : ''}</li>`;
        }).join('')}</ol>
        ${done() ? '' : `<div class="ag-options ws-names">${names.map((name, i) => `<button type="button" data-person="${i}" aria-pressed="${selected === i}" class="${seats[i] < 0 ? '' : 'placed'}">${name}</button>`).join('')}</div>`}
        <div class="ws-caption">Front ↑</div>
        <div class="ws-seats" style="grid-template-columns:repeat(${left},1fr) 22px repeat(${rightSeats},1fr)">${names.map((_, seat) => {
          const person = seats.indexOf(seat);
          const label = (spot(seat).row + 1) + 'ABCD'[seat % cols];
          return (seat % cols === left ? '<i class="ws-aisle" aria-hidden="true"></i>' : '') +
            `<button type="button" data-seat="${seat}" ${done() ? 'disabled' : ''} class="${person < 0 ? '' : 'taken'}" aria-label="Seat ${label}, ${names[person] || 'empty'}"><small>${label}</small><b>${names[person] || '–'}</b></button>`;
        }).join('')}</div></div>`;
      actions.hidden = done();
      if (done()) { say('Everyone is in the right seat!', true); finish(); }
    }
    body.onclick = event => {
      const button = event.target.closest('button');
      if (!button || done()) return;
      checked = false;
      say('');
      if (button.dataset.person) selected = Number(button.dataset.person);
      else {
        const seat = Number(button.dataset.seat);
        const other = seats.indexOf(seat);
        if (other === selected) seats[selected] = -1;
        else {
          if (other >= 0) seats[other] = seats[selected];
          seats[selected] = seat;
          const free = seats.indexOf(-1);
          if (free >= 0) selected = free;
        }
        store({seats});
      }
      draw();
    };
    actions.onclick = event => {
      const action = event.target.closest('button')?.dataset.do;
      if (action === 'restart') { seats = names.map(() => -1); selected = 0; checked = false; store({seats}); say(''); draw(); }
      if (action === 'check') {
        if (!clues.some(ready)) { say('Seat some people first.'); return; }
        checked = true;
        draw();
        const wrong = clues.filter(clue => ready(clue) && !holds(clue)).length;
        say(wrong ? `${wrong} ${wrong === 1 ? 'clue doesn’t' : 'clues don’t'} fit yet.` : 'Everything fits so far. Seat the others.', !wrong);
      }
      if (action === 'hint') {
        const i = answer.findIndex((seat, n) => seats[n] !== seat);
        const other = seats.indexOf(answer[i]);
        if (other >= 0) seats[other] = -1;
        seats[i] = answer[i];
        selected = Math.max(0, seats.indexOf(-1));
        checked = false;
        store({seats});
        say(`${names[i]} is in the right seat now.`);
        draw();
      }
    };
    draw();
  });
}
