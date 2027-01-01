// Share of the target score needed for each rank.
const beeRanks = [[0,'Starter'],[.05,'Warming Up'],[.12,'Good'],[.2,'Strong'],[.35,'Great'],[.5,'Brilliant'],[.7,'Expert']];
const beeAccepted = new Set([...beeWords, ...beeBonusWords]);
const beeIsPangram = word => new Set(word).size === 7;
const beePoints = word => (word.length === 4 ? 1 : word.length) + (beeIsPangram(word) ? 7 : 0);

function beePuzzle(day, extra) {
  const half = beePuzzles.length / 2;
  const entry = beePuzzles[extra ? half + (day * 7 + extra - 1) % half : day % half];
  return beePuzzleFrom(entry, 'playroom.bee.' + day + '.' + extra);
}

function beePuzzleFrom(entry, key) {
  const [letters, center] = entry.split('-');
  const words = beeWords.filter(word => word.includes(center) && [...word].every(l => letters.includes(l)));
  return {entry, letters, center, words, target: words.reduce((sum, word) => sum + beePoints(word), 0), key};
}

const beeRoundMs = 60000;

function beeRandomPuzzle(previous) {
  const choices = beePuzzles.filter(entry => entry !== previous);
  return beePuzzleFrom(choices[Math.floor(Math.random() * choices.length)], null);
}

function openSpellingBee(day) {
  if (read('playroom.bee.mode', 'classic') === 'timed') { showSpellingBee(day, 0, true); return; }
  const current = read('playroom.bee.current', null);
  const extra = current?.day === day && Number.isSafeInteger(current.extra) && current.extra > 0 ? current.extra : 0;
  showSpellingBee(day, extra);
}

// In timed mode, pass the last puzzle as `previous` to start the next round at once.
function showSpellingBee(day, extra, timed = false, previous = null) {
  const puzzle = timed ? beeRandomPuzzle(previous) : beePuzzle(day, extra);
  const {letters, center, words, target, key} = puzzle;
  const stored = timed ? null : read(key, null);
  const fits = word => typeof word === 'string' && beeAccepted.has(word) && word.includes(center) && [...word].every(l => letters.includes(l));
  const found = Array.isArray(stored?.found) ? [...new Set(stored.found.filter(fits))] : [];
  let ended = stored?.ended === true;
  let outer = [...letters].filter(l => l !== center);
  let entry = '';
  let confirmEnd = false;
  let running = false;
  let stopClock = () => {};
  let deadline = 0;
  let newBest = false;
  const savedBest = read('playroom.bee.best', 0);
  let best = Number.isSafeInteger(savedBest) && savedBest > 0 ? savedBest : 0;
  const waiting = () => timed && !running && !ended;
  const locked = () => ended || waiting();
  const plural = (n, word) => n + ' ' + word + (n === 1 ? '' : 's');
  const store = () => { if (!timed) save(key, {found, ended}); };

  const rules = `<p class="wm-guide-lead">Make as many words as you can from the seven letters.</p>
    <ul>
      <li>Every word needs at least <strong>four letters</strong>.</li>
      <li>Every word must use the <strong>center letter</strong>.</li>
      <li>You can use a letter more than once.</li>
      <li>Names and words with a hyphen do not count.</li>
    </ul>
    <h3>Points</h3>
    <ul>
      <li>A four-letter word scores 1 point.</li>
      <li>Longer words score 1 point for each letter.</li>
      <li>A <strong>pangram</strong> uses all seven letters and scores 7 extra points. Every puzzle has at least one.</li>
      <li>Less common words are marked with +. They score points, but you don’t need them to finish.</li>
    </ul>
    <h3>Two ways to play</h3>
    <ul>
      <li><strong>Classic:</strong> no time limit. There is a new puzzle every day, and you can play more whenever you like.</li>
      <li><strong>1 Minute:</strong> find as many words as you can in 60 seconds. Every word counts as one, and you get new letters each round.</li>
    </ul>`;
  openWordScreen('Spelling Bee', rules, `<div class="sb-game${timed ? ' timed' : ''}">
    <section class="sb-side" aria-label="Your progress">
      <div class="sb-rankline"><strong class="sb-rank"></strong><span class="sb-score"></span></div>
      <div class="sb-track" aria-hidden="true"><i></i>${timed ? '' : beeRanks.slice(1).map(([share]) => `<b style="left:${share / .7 * 100}%"></b>`).join('')}</div>
      <p class="sb-next"></p>
      <h2 class="sb-count"></h2>
      <ul class="sb-found"></ul>
    </section>
    <section class="sb-play" aria-label="Letters">
      <div class="sb-modes" role="group" aria-label="Game mode"><button type="button" data-bee="classic" aria-pressed="${!timed}">Classic</button><button type="button" data-bee="timed" aria-pressed="${timed}">1 Minute</button></div>
      <p class="sb-label${timed ? ' sb-clock' : ''}">${timed ? '1:00' : extra ? 'Extra puzzle ' + extra : 'Today’s puzzle'}</p>
      <div class="sb-entry"></div>
      <p class="sb-message" role="status"></p>
      <div class="sb-hive"></div>
      <div class="sb-actions"><button type="button" data-bee="delete">Delete</button><button type="button" data-bee="shuffle" aria-label="Shuffle letters">Shuffle</button><button type="button" data-bee="enter" class="sb-enter">Enter</button></div>
      <div class="sb-more">${timed ? '<button type="button" data-bee="again" class="sb-again" hidden>Play again</button></div>' : `<button type="button" data-bee="end"></button>${extra ? '<button type="button" data-bee="today">Today’s puzzle</button>' : ''}<button type="button" data-bee="new">New puzzle →</button></div>`}
    </section></div>`);
  const stage = main.querySelector('.wm-stage');
  const play = main.querySelector('.sb-play');
  const find = selector => main.querySelector(selector);
  const listeners = new AbortController();

  function drawHive() {
    if (waiting()) {
      find('.sb-hive').innerHTML = '<button type="button" data-bee="start" class="sb-hex sb-start">Start</button>' + '<span class="sb-hex"></span>'.repeat(6);
      return;
    }
    find('.sb-hive').innerHTML = [center, ...outer].map((l, i) =>
      `<button type="button" data-letter="${l}" class="sb-hex" ${ended ? 'disabled' : ''} aria-label="${l.toUpperCase()}${i ? '' : ', center letter'}">${l.toUpperCase()}</button>`).join('');
  }
  function drawEntry() {
    find('.sb-entry').innerHTML = [...entry].map(l => `<span class="${l === center ? 'center' : letters.includes(l) ? '' : 'wrong'}">${l.toUpperCase()}</span>`).join('') + (locked() ? '' : '<i aria-hidden="true"></i>');
  }
  function drawProgress() {
    if (timed) { drawTimedProgress(); return; }
    const score = found.reduce((sum, word) => sum + beePoints(word), 0);
    const complete = words.every(word => found.includes(word));
    const needed = share => Math.ceil(target * share);
    const level = beeRanks.filter(([share]) => score >= needed(share)).length - 1;
    const next = beeRanks[level + 1];
    find('.sb-rank').textContent = complete ? 'Word Master' : beeRanks[level][1];
    find('.sb-score').textContent = score + (score === 1 ? ' point' : ' points');
    find('.sb-track i').style.width = Math.min(100, score / needed(.7) * 100) + '%';
    find('.sb-next').textContent = complete ? 'You found every target word!' : next ? `${needed(next[0]) - score} more to reach ${next[1]}` : 'Top rank! Find every word to become a Word Master.';
    const common = found.filter(word => words.includes(word)).length;
    find('.sb-count').textContent = ended ? `You found ${common} of ${words.length} words` : `${found.length} ${found.length === 1 ? 'word' : 'words'} found`;
    drawWords();
  }
  function drawTimedProgress() {
    find('.sb-rank').textContent = plural(found.length, 'word');
    find('.sb-score').textContent = best ? 'Best: ' + plural(best, 'word') : '';
    find('.sb-next').textContent = ended ? (newBest ? 'New best!' : found.length && found.length === best ? 'You matched your best.' : '') : '';
    find('.sb-count').textContent = ended ? 'All the words' : 'Your words';
    drawWords();
  }
  function drawWords() {
    const list = ended ? [...new Set([...found, ...words])] : found;
    find('.sb-found').innerHTML = list.slice().sort().map(word => {
      const notes = [beeIsPangram(word) ? 'pangram' : '', words.includes(word) ? '' : 'extra word', found.includes(word) ? '' : 'missed'].filter(Boolean);
      return `<li class="${notes.map(n => n.split(' ')[0]).join(' ')}"${notes.length ? ` aria-label="${word}, ${notes.join(', ')}"` : ''}>${word}</li>`;
    }).join('');
  }
  function drawEnd() {
    for (const b of play.querySelectorAll('.sb-actions button')) b.disabled = locked();
    find('.sb-game').classList.toggle('ended', ended);
    if (timed) { find('[data-bee="again"]').hidden = !ended; return; }
    const button = find('[data-bee="end"]');
    button.hidden = ended;
    button.textContent = confirmEnd ? 'End puzzle and show?' : 'Show answers';
  }
  function say(text, tone = '') {
    const message = find('.sb-message');
    message.textContent = text;
    message.className = 'sb-message ' + tone;
  }
  function tick() {
    const left = Math.max(0, deadline - Date.now());
    const seconds = Math.ceil(left / 1000);
    const clock = find('.sb-clock');
    clock.textContent = Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
    clock.classList.toggle('low', seconds <= 10);
    find('.sb-track i').style.width = left / beeRoundMs * 100 + '%';
    if (left === 0) finishRound();
  }
  function startRound() {
    running = true;
    deadline = Date.now() + beeRoundMs;
    const timer = setInterval(tick, 100);
    listeners.signal.addEventListener('abort', () => clearInterval(timer));
    stopClock = () => clearInterval(timer);
    say('Go!');
    drawHive(); drawEntry(); drawEnd(); tick();
  }
  function finishRound() {
    stopClock();
    running = false; ended = true; entry = '';
    newBest = found.length > best;
    if (newBest) { best = found.length; save('playroom.bee.best', best); }
    say(`Time’s up! You found ${plural(found.length, 'word')}.`, 'good');
    drawHive(); drawEntry(); drawProgress(); drawEnd();
  }
  function submit() {
    if (timed && Date.now() >= deadline) { tick(); return; }
    if (!entry) return;
    const word = entry;
    entry = '';
    if (word.length < 4) say('Too short. Use four letters or more.');
    else if ([...word].some(l => !letters.includes(l))) say('Use only the seven letters.');
    else if (!word.includes(center)) say(`Use the center letter, ${center.toUpperCase()}.`);
    else if (found.includes(word)) say(`You already found ${word.toUpperCase()}.`);
    else if (!beeAccepted.has(word)) say(`${word.toUpperCase()} is not in the word list.`);
    else {
      found.push(word);
      store();
      const points = beePoints(word);
      say(`${beeIsPangram(word) ? 'Pangram!' : word.length > 6 ? 'Excellent!' : word.length > 4 ? 'Great!' : 'Good!'} ${word.toUpperCase()}${timed ? '' : ' +' + points}`, 'good');
      drawProgress();
    }
    drawEntry();
  }
  function act(action) {
    if (action !== 'end' && confirmEnd) { confirmEnd = false; drawEnd(); }
    if (action === 'new' || action === 'today') {
      const target = action === 'new' ? extra + 1 : 0;
      listeners.abort();
      save('playroom.bee.current', {day, extra: target});
      showSpellingBee(day, target);
      main.tabIndex = -1;
      main.focus({preventScroll: true});
      return;
    }
    if (action === 'classic' || action === 'timed') {
      if ((action === 'timed') === timed) return;
      listeners.abort();
      save('playroom.bee.mode', action);
      openSpellingBee(day);
      main.tabIndex = -1;
      main.focus({preventScroll: true});
      return;
    }
    if (action === 'again') {
      listeners.abort();
      showSpellingBee(day, 0, true, puzzle.entry);
      main.tabIndex = -1;
      main.focus({preventScroll: true});
      return;
    }
    if (waiting()) {
      if (action === 'start' || action === 'enter') startRound();
      return;
    }
    if (ended) return;
    if (action === 'delete') { entry = entry.slice(0, -1); drawEntry(); }
    if (action === 'enter') submit();
    if (action === 'shuffle') {
      for (let i = outer.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [outer[i], outer[j]] = [outer[j], outer[i]];
      }
      drawHive();
    }
    if (action === 'end') {
      if (!confirmEnd) { confirmEnd = true; drawEnd(); return; }
      ended = true; entry = '';
      store();
      say('Here are all the target words.');
      drawHive(); drawEntry(); drawProgress(); drawEnd();
    }
  }
  function add(letter) {
    if (locked()) return;
    if (confirmEnd) { confirmEnd = false; drawEnd(); }
    if (entry.length < 18) entry += letter;
    say('');
    drawEntry();
  }
  play.onclick = event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.letter) add(button.dataset.letter);
    else act(button.dataset.bee);
  };
  // Keep keyboard focus where it is, so Enter still submits after a mouse click.
  play.onpointerdown = event => event.preventDefault();
  document.addEventListener('keydown', event => {
    if (!stage.isConnected || event.metaKey || event.ctrlKey || event.altKey || event.isComposing) return;
    const onControl = event.target.closest?.('a,button');
    if (/^[a-z]$/i.test(event.key)) { event.preventDefault(); add(event.key.toLowerCase()); }
    else if (event.key === 'Backspace') { event.preventDefault(); act('delete'); }
    else if (event.key === 'Enter' && !onControl) { event.preventDefault(); act('enter'); }
    else if (event.key === ' ' && !onControl) { event.preventDefault(); act('shuffle'); }
  }, {signal: listeners.signal});
  window.addEventListener('hashchange', () => listeners.abort(), {once: true, signal: listeners.signal});
  drawHive(); drawEntry(); drawProgress(); drawEnd();
  if (timed) {
    find('.sb-track i').style.width = '100%';
    if (previous) startRound();
    else say('How many words can you find in one minute?');
  }
}
