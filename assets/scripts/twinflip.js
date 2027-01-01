function openTwinFlip() {
  openPuzzleSet('twinflip', 'Twin Flip', `<p class="wm-guide-lead">Match all eight pairs of words in as few moves as you can.</p>
    <ul>
      <li>The set name tells you how the words are connected, for example <strong>Opposites</strong>: BIG and SMALL.</li>
      <li>Turn over two cards at a time. Cards that match stay face up.</li>
      <li><strong>Peek</strong> shows every card for two seconds, but it costs two moves.</li>
    </ul>`, flipPuzzles, ({puzzle, data, body, actions, store, say, finish, best, signal}) => {
    const [name, pairs] = puzzle;
    const size = pairs.length * 2;
    // Each card has a number. Cards 2n and 2n + 1 are the two halves of pair n.
    const validDeck = Array.isArray(data.deck) && data.deck.length === size && data.deck.every(Number.isInteger) && new Set(data.deck).size === size && data.deck.every(c => c >= 0 && c < size);
    let deck = validDeck ? data.deck : shuffled([...Array(size).keys()]);
    let matched = validDeck && Array.isArray(data.matched) ? [...new Set(data.matched)].filter(n => pairs[n]) : [];
    let moves = validDeck && Number.isInteger(data.moves) && data.moves >= 0 ? data.moves : 0;
    let first = null;
    let wrong = [];
    let peeking = false;
    let timer;
    signal.addEventListener('abort', () => clearTimeout(timer));
    const text = card => pairs[card >> 1][card % 2];
    const done = () => matched.length === pairs.length;
    const keep = () => store({deck, matched, moves});

    body.innerHTML = `<h2 class="wp-title">${name}</h2>
      <dl class="pg-stats"><div><dt>Pairs</dt><dd class="tf-pairs"></dd></div><div><dt>Moves</dt><dd class="tf-moves"></dd></div><div><dt>Best</dt><dd class="tf-best"></dd></div></dl>
      <div class="tf-deck" role="group" aria-label="Word cards">${deck.map((_, i) =>
        `<button type="button" class="tf-card" data-card="${i}"><span class="tf-back" aria-hidden="true">✦</span><span class="tf-face" aria-hidden="true"></span></button>`).join('')}</div>`;
    actions.innerHTML = puzzleButtons([['peek', 'Peek'], ['restart', 'Restart']]);
    function draw() {
      body.querySelectorAll('.tf-card').forEach((button, i) => {
        const card = deck[i];
        const paired = matched.includes(card >> 1);
        const open = paired || peeking || first === i || wrong.includes(i);
        button.classList.toggle('revealed', open);
        button.classList.toggle('paired', paired);
        button.classList.toggle('long', text(card).length > 8);
        button.querySelector('.tf-face').textContent = open ? text(card) : '';
        button.setAttribute('aria-label', `Card ${i + 1}, ${open ? text(card) : 'face down'}${paired ? ', matched' : ''}`);
        button.setAttribute('aria-disabled', String(open));
      });
      body.querySelector('.tf-pairs').textContent = matched.length + ' / ' + pairs.length;
      body.querySelector('.tf-moves').textContent = moves;
      body.querySelector('.tf-best').textContent = best.get() || '–';
      actions.querySelector('[data-do=peek]').hidden = done();
      actions.querySelector('[data-do=restart]').textContent = done() ? 'Play again' : 'Restart';
      if (done()) finish();
    }
    function settle() {
      clearTimeout(timer);
      wrong = [];
      peeking = false;
    }
    body.onclick = event => {
      const button = event.target.closest('[data-card]');
      if (!button || peeking || done()) return;
      const i = Number(button.dataset.card);
      // A new tap closes two cards that did not match, so nobody has to wait.
      if (wrong.length) settle();
      if (matched.includes(deck[i] >> 1) || first === i) { draw(); return; }
      if (first === null) { first = i; say('Find its partner.'); draw(); return; }
      const other = first;
      first = null;
      moves++;
      if (deck[other] >> 1 === deck[i] >> 1) {
        matched.push(deck[i] >> 1);
        const [a, b] = pairs[deck[i] >> 1];
        if (done()) {
          const record = best.lower(moves);
          say(`All pairs found in ${moves} moves!${record ? ' New best!' : ''}`, true);
        } else say(`${a} – ${b}`, true);
      } else {
        wrong = [other, i];
        say('Not a pair. Try again.');
        timer = setTimeout(() => { settle(); draw(); }, 1400);
      }
      keep();
      draw();
    };
    actions.onclick = event => {
      const action = event.target.closest('button')?.dataset.do;
      if (action === 'peek' && !peeking) {
        settle();
        first = null;
        peeking = true;
        moves += 2;
        keep();
        say('Remember as many as you can!');
        timer = setTimeout(() => { settle(); say(''); draw(); }, 2000);
        draw();
      }
      if (action === 'restart') {
        settle();
        deck = shuffled(deck);
        matched = [];
        moves = 0;
        first = null;
        keep();
        say('Turn over any two cards.');
        draw();
      }
    };
    draw();
    say(done() ? 'All pairs found!' : 'Turn over any two cards.', done());
  });
}
