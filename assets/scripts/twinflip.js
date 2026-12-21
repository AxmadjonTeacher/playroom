const flipFaces = [
  ['✦', 'Spark'], ['☾', 'Moon'], ['☀', 'Sun'], ['♧', 'Clover'],
  ['♫', 'Notes'], ['⚓', 'Anchor'], ['♜', 'Tower'], ['♥', 'Heart']
];
const flipSaveKey = 'playroom.twinflip.1';

function dealTwinFlip() {
  const deck = flipFaces.flatMap((_, i) => [i, i]);
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return {deck, pairs: [], first: null, moves: 0};
}

function validFlipState(state) {
  if (!state || !Array.isArray(state.deck) || state.deck.length !== flipFaces.length * 2) return false;
  if (!flipFaces.every((_, i) => state.deck.filter(face => face === i).length === 2)) return false;
  const pairs = state.pairs;
  if (!Array.isArray(pairs) || new Set(pairs).size !== pairs.length || !pairs.every(id => state.deck.includes(id))) return false;
  const first = state.first;
  const validFirst = first === null || (Number.isInteger(first) && first >= 0 && first < state.deck.length && !pairs.includes(state.deck[first]));
  return validFirst && Number.isSafeInteger(state.moves) && state.moves >= pairs.length;
}

function openTwinFlip() {
  let game = read(flipSaveKey, null);
  if (!validFlipState(game)) {
    game = dealTwinFlip();
    save(flipSaveKey, game);
  }
  let mismatch = [];
  let flipTimer;
  document.title = 'Twin Flip · Playroom';
  main.innerHTML = `<a href="#home" class="back">← Arcade</a>
    <section class="tf-game" aria-labelledby="tf-title">
      <div class="tf-info"><span class="eyebrow">Memory game</span><h1 id="tf-title">Twin Flip</h1>
        <p>Turn over two cards at a time. Find all eight pairs in as few moves as you can.</p>
        <dl class="tf-score"><div><dt>Pairs</dt><dd id="tf-pairs"></dd></div><div><dt>Moves</dt><dd id="tf-moves"></dd></div></dl>
        <button class="tf-replay" hidden>Shuffle &amp; play again <span aria-hidden="true">↻</span></button>
      </div>
      <div class="tf-table"><div class="tf-deck" role="group" aria-label="Matching cards"></div>
      <p class="tf-status" role="status" aria-live="polite"></p></div>
    </section>`;
  const deck = main.querySelector('.tf-deck');
  const status = main.querySelector('.tf-status');
  const replay = main.querySelector('.tf-replay');
  const pairCount = main.querySelector('#tf-pairs');
  const moveCount = main.querySelector('#tf-moves');
  const cards = game.deck.map((_, i) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'tf-card';
    card.innerHTML = '<span class="tf-back" aria-hidden="true">✦</span><span class="tf-face" aria-hidden="true"><b></b><small></small></span>';
    card.onclick = () => choose(i);
    deck.append(card);
    return card;
  });

  function draw() {
    cards.forEach((card, i) => {
      const id = game.deck[i];
      const [symbol, name] = flipFaces[id];
      const matched = game.pairs.includes(id);
      const revealed = matched || game.first === i || mismatch.includes(i);
      card.classList.toggle('revealed', revealed);
      card.classList.toggle('paired', matched);
      card.setAttribute('aria-label', 'Card '+(i+1)+', '+(revealed ? name : 'face down')+(matched ? ', matched' : ''));
      card.setAttribute('aria-disabled', String(revealed || mismatch.length > 0));
      card.tabIndex = matched ? -1 : 0;
      card.querySelector('b').textContent = revealed ? symbol : '';
      card.querySelector('small').textContent = revealed ? name : '';
    });
    pairCount.textContent = game.pairs.length+' / '+flipFaces.length;
    moveCount.textContent = game.moves;
    replay.hidden = game.pairs.length !== flipFaces.length;
    if (!replay.hidden) status.textContent = 'All eight pairs found in '+game.moves+' moves!';
  }

  function choose(index) {
    const id = game.deck[index];
    if (mismatch.length || game.pairs.includes(id) || game.first === index) return;
    if (game.first === null) {
      game.first = index;
      status.textContent = flipFaces[id][1]+'. Turn over a second card.';
    } else {
      const previous = game.first;
      game.first = null;
      game.moves++;
      if (game.deck[previous] === id) {
        game.pairs.push(id);
        status.textContent = 'Matched the '+flipFaces[id][1].toLowerCase()+' pair.';
      } else {
        mismatch = [previous, index];
        status.textContent = flipFaces[game.deck[previous]][1]+' and '+flipFaces[id][1]+'. Try another pair.';
        flipTimer = setTimeout(() => {
          mismatch = [];
          draw();
        }, 1250);
      }
    }
    save(flipSaveKey, game);
    draw();
    if (!replay.hidden) replay.focus();
  }

  replay.onclick = () => {
    game = dealTwinFlip();
    save(flipSaveKey, game);
    draw();
    status.textContent = 'New deck. Turn over any two cards.';
    cards[0].focus();
  };
  window.addEventListener('hashchange', () => clearTimeout(flipTimer), {once:true});
  status.textContent = game.first === null ? 'Turn over any two cards.' : 'Choose a partner for '+flipFaces[game.deck[game.first]][1]+'.';
  draw();
}
