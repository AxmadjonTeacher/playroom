const main = document.querySelector('main');
const dialog = document.querySelector('dialog');
const memory = new Map();
function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key) || 'null') ?? memory.get(key) ?? fallback; }
  catch { return memory.get(key) ?? fallback; }
}
function save(key, value) {
  memory.set(key, value);
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}
const games = [
  {id:'wordmark', title:'Wordmark', type:'Word deduction', description:'Type a guess and follow the alphabet clues.', art:'daily', href:'#wordmark', action:'Play game'},
  {id:'wordfold', title:'Wordfold', type:'Word game', description:'Unfold the letters to find the hidden word.', art:'mint', href:'#wordfold', action:'Play game'},
  {id:'twinflip', title:'Twin Flip', type:'Memory game', description:'Flip the cards and find their partners.', art:'purple', href:'#twinflip', action:'Play game'},
  {id:'tiletrail', title:'Tile Trail', type:'Logic game', description:'Find a path through a field of tiles.', art:'peach', href:'#tiletrail', action:'Play game'},
  ...arcadeGames
];
const puzzles = [
  ['ORBIT','The path a planet takes around a star.'],['VELVET','A fabric with a soft, dense pile.'],
  ['LANTERN','A portable light with a protective case.'],['ANCHOR','What keeps a boat from drifting?'],
  ['MAPLE','A tree tapped for its sweet sap.'],['COMPASS','Its needle points north.'],
  ['BRIDGE','A crossing that spans a river.'],['POCKET','A little storage sewn into clothing.'],
  ['WILLOW','A tree known for its drooping branches.'],['COMET','An icy visitor with a glowing tail.'],
  ['MARBLE','A small glass sphere used in games.'],['BEACON','A light that guides travelers from afar.'],
  ['PENCIL','A writing tool with a graphite core.'],['MEADOW','An open field filled with grass and wildflowers.'],
  ['QUILT','A blanket made from stitched layers.'],['RIPPLE','A small wave that spreads across water.'],
  ['FOSSIL','A trace of ancient life preserved in stone.'],['ACORN','An oak tree starts here.'],
  ['WALNUT','A wrinkled kernel inside a hard shell.'],['SPIRAL','A curve that winds around a central point.'],
  ['RIBBON','A narrow strip tied around a present.'],['CABIN','A small wooden home in the woods.'],
  ['ECHO','A sound that travels back to you.'],['GLACIER','A slowly moving mass of ice.'],
  ['FEATHER','A bird wears thousands of these.'],['PETAL','One colorful part of a flower.'],
  ['KETTLE','A vessel that can whistle when water boils.'],['VIOLIN','A four-stringed instrument played with a bow.'],
  ['HARBOR','Sheltered water where ships can dock.'],['SHADOW','The shape cast when something blocks light.'],
  ['CANDLE','A wick surrounded by wax.']
];
let bookmarks = read('playroom.saved', []);
if (!Array.isArray(bookmarks)) bookmarks = [];
if (bookmarks.includes('wordle')) {
  bookmarks = [...new Set(bookmarks.map(id => id === 'wordle' ? 'wordmark' : id))];
  save('playroom.saved', bookmarks);
}
const arts = {
  daily:'<div class="mini"><b>W</b></div>',
  mint:'<div class="mini"><b>F</b><b>O</b><b>L</b><b>D</b></div>',
  purple:'<div class="pairs"><i>✦</i><i>✦</i></div>',
  peach:'<div class="trail">'+'<i></i>'.repeat(9)+'</div>'
};
function card(game) {
  const marked = bookmarks.includes(game.id);
  return `<article class="card"><div class="cardArt ${game.art}" aria-hidden="true">${arts[game.art] || game.cover}</div>
  <button class="bookmark" data-save="${game.id}" aria-label="Save ${game.title}" aria-pressed="${marked}"><svg viewBox="0 0 16 21" aria-hidden="true"><path d="M2 2h12v16l-6-4-6 4z" stroke="currentColor" stroke-width="1.8" fill="${marked?'currentColor':'none'}"/></svg></button>
  <div class="cardBody"><span class="tag">${game.type}</span><h3>${game.title}</h3><p>${game.description}</p>
  <div class="cardFooter">${game.href?`<a href="${game.href}">${game.action} <span aria-hidden="true">↗</span></a>`:'<span class="soon">Coming soon</span>'}</div></div></article>`;
}
const hero = `<section class="hero"><div class="heroCopy"><span class="eyebrow light">Featured daily game</span><h1>Wordmark</h1><p>Find the hidden five-letter word.<br>Let each guess point the way.</p><a class="primary" href="#wordmark">Play daily puzzle <span aria-hidden="true">→</span></a></div><div class="heroArt" aria-hidden="true"><div class="artGroup"><b class="block b1">W</b><b class="block b2">O</b><b class="block b3">R</b><b class="block b4">D</b><span class="spark s1">✦</span><span class="spark s2">✦</span><span class="spark s3">✧</span></div></div></section>`;
let session;
function openPuzzle(date) {
  const day = Math.floor(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate()) / 86400000);
  const [word, clue] = puzzles[day % puzzles.length];
  const key = 'playroom.wordfold.' + day;
  const history = read(key, []);
  const guesses = Array.isArray(history) ? history.filter(g => typeof g === 'string' && sorted(g) === sorted(word)).slice(0,3) : [];
  const rack = word.slice(2) + word.slice(0,2);
  session = {word, clue, key, guesses, rack};
  showPuzzle();
}
function sorted(s) { return [...s].sort().join(''); }
function showPuzzle() {
  const {word, clue, guesses, rack} = session;
  const won = guesses.includes(word);
  const done = won || guesses.length === 3;
  main.innerHTML = `<a class="back" href="#home">← Arcade</a><section class="game"><span class="eyebrow">Daily word game</span><h1>Wordfold</h1><p>${clue}</p>
  ${done ? `<h2>${won?'You unfolded it!':'Puzzle complete'}</h2><p>Today’s word was <strong>${word}</strong>.</p><p>Come back tomorrow for the next puzzle.</p><a class="primary" href="#home">Back to arcade</a>` :
  `<div class="rack">${[...rack].map(l=>`<button class="tile" data-letter="${l}" aria-label="Add ${l}">${l}</button>`).join('')}</div>
  <form id="guess"><label for="answer">Your word</label><input id="answer" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="${word.length}"><div class="actions"><button type="button" class="secondary" id="undo">Delete letter</button><button class="primary">Check word</button></div></form>`}
  <p class="meta"> ${done?guesses.length+' of 3 guesses used':'Guess '+(guesses.length+1)+' of 3'}</p><p id="feedback" role="status"></p><button class="help" id="rules">How to play</button></section>`;
  document.title = 'Wordfold · Playroom';
  if (done) return;
  const input = document.querySelector('#answer');
  const feedback = document.querySelector('#feedback');
  if (guesses.length) feedback.textContent = 'Last guess: '+ guesses.at(-1)+'. Hint: starts with '+word.slice(0,guesses.length)+'.';
  function sync() {
    input.value = input.value.toUpperCase().replace(/[^A-Z]/g,'');
    const used = [...input.value];
    for (const tile of main.querySelectorAll('.tile')) {
      const idx = used.indexOf(tile.dataset.letter);
      tile.disabled = idx >= 0;
      if (idx >= 0) used.splice(idx,1);
    }
  }
  input.oninput = sync;
  for (const tile of main.querySelectorAll('.tile')) tile.onclick=()=>{
    if(input.value.length < word.length) input.value += tile.dataset.letter;
    sync();
  };
  document.querySelector('#undo').onclick=()=>{input.value=input.value.slice(0,-1);sync();};
  document.querySelector('#guess').onsubmit=e=>{
    e.preventDefault();
    const value = input.value.toUpperCase();
    if(sorted(value)!==sorted(word)){ feedback.textContent='Use every tile exactly once.';input.focus();return; }
    if(guesses.includes(value)){feedback.textContent='You already tried that word.';input.select();return;}
    guesses.push(value);
    save(session.key,guesses);
    showPuzzle();
    const next = document.querySelector('#answer') || main.querySelector('.game .primary');
    next.focus();
  };
}
function render() {
  const route = location.hash.slice(1);
  const saved = route === 'saved';
  const date = new Date();
  document.querySelector('time').textContent=date.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'});
  for (const id of ['saved','arcade']) {
    const link=document.getElementById(id);
    const active=(id==='saved')===saved;
    link.classList.toggle('active',active);
    if(active)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');
  }
  document.body.classList.toggle('playing-mark', route === 'wordmark');
  const extra = arcadeGames.find(game => game.id === route);
  if(extra){openArcadeGame(extra);return;}
  if(route==='wordmark'){openWordmark(date);return;}
  if(route==='tiletrail'){openTileTrail();return;}
  if(route==='twinflip'){openTwinFlip();return;}
  if(route==='wordfold'){openPuzzle(date);return;}
  document.title = (saved?'Saved games':'Arcade')+' · Playroom';
  const list = games.filter(g=>!saved||bookmarks.includes(g.id));
  main.innerHTML=(saved?'':hero)+`<div class="sectionhead">${saved?'<h1 style="font-size:38px">Saved games</h1>':'<h2>Game library</h2>'}<span class="meta">${list.length} ${list.length===1?'game':'games'}</span></div>`+
  (list.length?'<div class="cards">'+list.map(card).join('')+'</div>':'<div class="empty"><p>Save a game using the bookmark on its card.</p><a class="primary" href="#home">Browse games</a></div>');
}
main.addEventListener('click',e=>{
  if(e.target.closest('#rules'))dialog.showModal();
  const button=e.target.closest('[data-save]');
  if(!button)return;
  const id=button.dataset.save;
  bookmarks=bookmarks.includes(id)?bookmarks.filter(x=>x!==id):[...bookmarks,id];
  save('playroom.saved',bookmarks);
  render();
  (document.querySelector('[data-save="'+id+'"]') || main.querySelector('a,button'))?.focus();
});
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0);main.tabIndex=-1;main.focus({preventScroll:true});});
render();
