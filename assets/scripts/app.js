const main = document.querySelector('main');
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
  {id:'wordle', title:'Wordle', type:'Word deduction', description:'Use tile colors and alphabet clues to solve as many words as you like.', art:'daily', href:'#wordle', action:'Play game'},
  {id:'wordfold', title:'Wordfold', type:'Word game', description:'Use the clue to unscramble three words a day.', art:'mint', href:'#wordfold', action:'Play game'},
  {id:'spellingbee', title:'Spelling Bee', type:'Word game', description:'Make words from seven letters. Take your time or race the clock.', art:'hive', href:'#spellingbee', action:'Play game'},
  {id:'wordgroups', title:'Word Groups', type:'Vocabulary', description:'Sort 16 words into four groups.', art:'groups', href:'#wordgroups', action:'Play game'},
  {id:'topichunt', title:'Topic Hunt', type:'Word search', description:'Find the hidden words that share one topic.', art:'hunt', href:'#topichunt', action:'Play game'},
  {id:'minicrossword', title:'Mini Crossword', type:'Crossword', description:'Solve six short clues in a small grid.', art:'cross', href:'#minicrossword', action:'Play game'},
  {id:'lettersquare', title:'Letter Square', type:'Word game', description:'Link words together to use all 12 letters.', art:'square', href:'#lettersquare', action:'Play game'},
  {id:'quizboard', title:'Quiz Board', type:'Team game', description:'Play in teams. Choose a topic and win up to 500 points.', art:'quiz', href:'#quizboard', action:'Play game'},
  {id:'twinflip', title:'Twin Flip', type:'Vocabulary memory', description:'Flip the cards and match the words.', art:'purple', href:'#twinflip', action:'Play game'},
  {id:'tiletrail', title:'Tile Trail', type:'Logic game', description:'Find a path through a field of tiles.', art:'peach', href:'#tiletrail', action:'Play game'},
  ...arcadeGames
];
// Wordfold uses three of these a day, in order, so 90 words last 30 days.
const puzzles = [
  ['BRIDGE','You use it to cross a river.'],
  ['DOCTOR','This person helps you when you are ill.'],
  ['WINTER','The coldest season of the year.'],
  ['PENCIL','You write with it and can rub the writing out.'],
  ['MARKET','A place where people buy and sell fruit, vegetables and clothes.'],
  ['CLOUD','It is white or grey, and rain falls from it.'],
  ['TICKET','You buy this before you get on a train or watch a film.'],
  ['KITCHEN','The room where you cook food.'],
  ['HONEY','Bees make this sweet food.'],
  ['CAMERA','You use it to take photos.'],
  ['ISLAND','Land with water all around it.'],
  ['BREAD','You use it to make a sandwich.'],
  ['DOLPHIN','A clever sea animal that loves to jump out of the water.'],
  ['PILOT','This person flies a plane.'],
  ['GARDEN','A place next to a house where flowers grow.'],
  ['CASTLE','A large, strong building where kings and queens lived.'],
  ['ORANGE','A fruit and a colour.'],
  ['CLOCK','It hangs on the wall and shows the time.'],
  ['WINDOW','You open it to let fresh air into a room.'],
  ['TIGER','A big wild cat with black stripes.'],
  ['DENTIST','This person takes care of your teeth.'],
  ['SUMMER','The hottest season of the year.'],
  ['PIANO','A musical instrument with black and white keys.'],
  ['WALLET','You keep your money and cards in it.'],
  ['FOREST','A large area full of trees.'],
  ['CHEESE','A food made from milk. It goes on pizza.'],
  ['ROBOT','A machine that can do jobs for people.'],
  ['POCKET','The part of your trousers where you keep your phone.'],
  ['DESERT','A hot, dry place with a lot of sand.'],
  ['CHAIR','You sit on it.'],
  ['MIRROR','You look in it to see your face.'],
  ['FARMER','This person grows food and keeps animals.'],
  ['RABBIT','A small animal with long ears that likes carrots.'],
  ['SCHOOL','Students go there to learn.'],
  ['BUTTER','A soft yellow food that you put on bread.'],
  ['TRAIN','It carries people and travels on rails.'],
  ['BOTTLE','You keep water or juice in it.'],
  ['SPIDER','It has eight legs and makes a web.'],
  ['GUITAR','A musical instrument with six strings.'],
  ['PLANET','Earth is one of these.'],
  ['JACKET','A short coat.'],
  ['SUGAR','You add this to tea to make it sweet.'],
  ['AIRPORT','You go there to catch a plane.'],
  ['FINGER','You have five of these on each hand, if you count the thumb.'],
  ['MONKEY','A funny animal that climbs trees and eats bananas.'],
  ['HAMMER','A tool for hitting nails.'],
  ['DINNER','The meal you eat in the evening.'],
  ['BEACH','A sandy place next to the sea.'],
  ['CANDLE','You light it when there is no electricity, or put it on a birthday cake.'],
  ['SINGER','This person performs songs.'],
  ['WEATHER','It can be sunny, rainy or cold.'],
  ['LEMON','A yellow fruit that tastes sour.'],
  ['BASKET','You carry your shopping in this at the supermarket.'],
  ['SNAKE','A long animal with no legs.'],
  ['HOTEL','You sleep there when you travel.'],
  ['FLOWER','A rose is one example.'],
  ['UMBRELLA','You hold this over your head when it rains.'],
  ['SISTER','A girl with the same parents as you.'],
  ['TOMATO','It is red and used in salads and ketchup.'],
  ['GLASSES','You wear these to see better.'],
  ['SPRING','The season after winter, when plants start to grow.'],
  ['MOUSE','A small animal that cats like to catch.'],
  ['BLANKET','It keeps you warm in bed.'],
  ['COFFEE','A hot drink that helps people wake up.'],
  ['WAITER','This man brings your food in a restaurant.'],
  ['CIRCLE','A round shape.'],
  ['CARROT','A long orange vegetable.'],
  ['LIBRARY','You go there to read and borrow books.'],
  ['HELMET','You wear it on your head when you ride a motorbike.'],
  ['KNIFE','You use it to cut food.'],
  ['PARROT','A colourful bird that can copy what people say.'],
  ['ENGINE','The part of a car that makes it move.'],
  ['OFFICE','A place where people work at desks.'],
  ['HUNGRY','How you feel when you need to eat.'],
  ['CAMEL','This animal lives in the desert and can have two humps.'],
  ['LADDER','You climb it to reach high places.'],
  ['POTATO','A vegetable used to make chips.'],
  ['STREET','A road in a city with houses or shops.'],
  ['PILLOW','You put your head on it when you sleep.'],
  ['COUSIN','Your aunt’s or uncle’s child.'],
  ['GLOVES','You wear these on your hands in winter.'],
  ['DRAGON','In stories, this animal flies and breathes fire.'],
  ['VILLAGE','It is smaller than a town.'],
  ['CHICKEN','A farm bird that lays eggs.'],
  ['MUSEUM','You go there to see old and interesting things.'],
  ['SALAD','A cold dish made with vegetables.'],
  ['TEACHER','This person works in a school and gives homework.'],
  ['YELLOW','The colour of the sun in children’s drawings.'],
  ['RIVER','Water that flows to the sea. The Amazon is one.'],
  ['SOLDIER','This person works in the army.']
];
let bookmarks = read('playroom.saved', []);
if (!Array.isArray(bookmarks)) bookmarks = [];
if (bookmarks.includes('wordmark')) {
  bookmarks = [...new Set(bookmarks.map(id => id === 'wordmark' ? 'wordle' : id))];
  save('playroom.saved', bookmarks);
}
if (bookmarks.includes('oddorchard')) {
  bookmarks = [...new Set(bookmarks.map(id => id === 'oddorchard' ? 'oddwordout' : id))];
  save('playroom.saved', bookmarks);
}
// Games with numbered puzzles show how many are solved on their card.
const puzzleTotals = {
  wordgroups: groupPuzzles, topichunt: topicPuzzles, minicrossword: crosswordPuzzles, lettersquare: squarePuzzles,
  twinflip: flipPuzzles, tiletrail: trailPuzzles, pulsepath: pulsePuzzles, pocketbalance: balancePuzzles,
  shadowstack: shadowPuzzles, oddwordout: oddPuzzles, windowseat: cabinPuzzles
};
function cardProgress(id) {
  const solved = puzzleTotals[id] ? solvedPuzzles(id).length : 0;
  return solved ? `<span class="solved">${solved} / ${puzzleTotals[id].length} solved</span>` : '';
}
const arts = {
  daily:'<div class="mini wordle-tiles"><b>W</b><b>O</b><b>R</b><b>D</b><b>L</b><b>E</b></div>',
  mint:'<div class="mini"><b>F</b><b>O</b><b>L</b><b>D</b></div>',
  hive:'<div class="mini-hive">'+[...'BSEPLIN'].map(l=>'<b>'+l+'</b>').join('')+'</div>',
  groups:'<div class="mini-groups">'+'<i></i>'.repeat(16)+'</div>',
  hunt:'<div class="mini-hunt"><svg viewBox="0 0 4 4"><polyline points=".5,.5 1.5,1.5 2.5,1.5 3.5,2.5 2.5,3.5"/></svg>'+[...'TEARGOPSLNIIMACK'].map(l=>'<b>'+l+'</b>').join('')+'</div>',
  cross:'<div class="mini-cross">'+[...'BRAVEE.C.AAFTERC.O.LHURRY'].map(l=>l==='.'?'<i></i>':'<b>'+l+'</b>').join('')+'</div>',
  square:'<svg class="mini-square" viewBox="-12 -12 124 124"><rect width="100" height="100" fill="#fffdf4" stroke="#6b5a24" stroke-width="3"/><path d="M20 0 100 50 50 100 0 20 80 0" fill="none" stroke="#d99a3d" stroke-width="3"/>'+[[20,0],[50,0],[80,0],[100,20],[100,50],[100,80],[80,100],[50,100],[20,100],[0,80],[0,50],[0,20]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#6b5a24"/>`).join('')+'</svg>',
  quiz:'<div class="mini-quiz">'+[100,100,100,200,200,200,300,300,300].map((n,i)=>'<b'+(i===4?' class="on"':'')+'>'+n+'</b>').join('')+'</div>',
  purple:'<div class="pairs"><i>✦</i><i>✦</i></div>',
  peach:'<div class="trail">'+'<i></i>'.repeat(9)+'</div>'
};
function card(game) {
  const marked = bookmarks.includes(game.id);
  return `<article class="card"><div class="cardArt ${game.art}" aria-hidden="true">${arts[game.art] || game.cover}</div>
  <button class="bookmark" data-save="${game.id}" aria-label="Save ${game.title}" aria-pressed="${marked}"><svg viewBox="0 0 16 21" aria-hidden="true"><path d="M2 2h12v16l-6-4-6 4z" stroke="currentColor" stroke-width="1.8" fill="${marked?'currentColor':'none'}"/></svg></button>
  <div class="cardBody"><div class="tagRow"><span class="tag">${game.type}</span>${cardProgress(game.id)}</div><h3>${game.title}</h3><p>${game.description}</p>
  <div class="cardFooter">${game.href?`<a href="${game.href}">${game.action} <span aria-hidden="true">↗</span></a>`:'<span class="soon">Coming soon</span>'}</div></div></article>`;
}
const hero = `<section class="hero"><div class="heroCopy"><span class="eyebrow light">Welcome to Playroom</span><h1>Games</h1><p>Word, memory and logic puzzles.<br>Pick one and start playing.</p><button type="button" class="primary" data-library>Play games <span aria-hidden="true">→</span></button></div><div class="heroArt" aria-hidden="true"><div class="artGroup"><b class="block b1">W</b><b class="block b2">O</b><b class="block b3">R</b><b class="block b4">D</b><span class="spark s1">✦</span><span class="spark s2">✦</span><span class="spark s3">✧</span></div></div></section>`;
const wordfoldPerDay = 3;
const wordfoldTurns = 3;
function wordfoldRound(day, index) {
  const [word, clue] = puzzles[(day * wordfoldPerDay + index) % puzzles.length];
  const key = 'playroom.wordfold.' + day + '.' + index;
  const history = read(key, []);
  const guesses = Array.isArray(history) ? history.filter(g => typeof g === 'string' && sorted(g) === sorted(word)).slice(0, wordfoldTurns) : [];
  const won = guesses.includes(word);
  return {day, index, word, clue, key, guesses, won, done: won || guesses.length >= wordfoldTurns, rack: word.slice(2) + word.slice(0,2)};
}
function openWordfold(day) {
  const rounds = Array.from({length: wordfoldPerDay}, (_, i) => wordfoldRound(day, i));
  showPuzzle(rounds.find(round => !round.done) || rounds.at(-1));
}
function sorted(s) { return [...s].sort().join(''); }
function wordfoldResult({day, index, word, won}) {
  const last = index === wordfoldPerDay - 1;
  const solved = Array.from({length: wordfoldPerDay}, (_, i) => wordfoldRound(day, i)).filter(round => round.won).length;
  return `<h2>${won ? 'You unfolded it!' : 'Good try!'}</h2><p>The word was <strong>${word}</strong>.</p>
  ${last ? `<p>You solved ${solved} of ${wordfoldPerDay} words today. Come back tomorrow for ${wordfoldPerDay} more.</p><a class="primary" href="#home">Back to arcade</a>` :
  '<button type="button" class="primary" id="next-word">Next word →</button>'}`;
}
function showPuzzle(session) {
  const {day, index, word, clue, guesses, done, rack} = session;
  const rules = `<p>Read the clue and put all the letters in the right order. Tap the tiles or type your answer, then choose <strong>Check word</strong>.</p>
    <p>You can see the first letter from the start. You have three guesses, and each miss shows one more letter.</p>
    <p>There are three new words every day.</p>`;
  openWordScreen('Wordfold', rules, `<section class="game wf-game"><p class="meta">Word ${index+1} of ${wordfoldPerDay}</p><p>${clue}</p>
  ${done ? wordfoldResult(session) :
  `<p class="wf-hint">Starts with <strong>${word.slice(0, guesses.length + 1)}</strong></p>
  <div class="rack">${[...rack].map(l=>`<button class="tile" data-letter="${l}" aria-label="Add ${l}">${l}</button>`).join('')}</div>
  <form id="guess"><label for="answer">Your word</label><input id="answer" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="${word.length}"><div class="actions"><button type="button" class="secondary" id="undo">Delete letter</button><button class="primary">Check word</button></div></form>
  <p class="meta">Guess ${guesses.length+1} of ${wordfoldTurns}</p>`}
  <p id="feedback" role="status"></p></section>`);
  if (done) {
    const nextWord = document.querySelector('#next-word');
    if (nextWord) nextWord.onclick = () => {
      showPuzzle(wordfoldRound(day, index + 1));
      document.querySelector('#answer')?.focus({preventScroll:true});
    };
    return;
  }
  const input = document.querySelector('#answer');
  const feedback = document.querySelector('#feedback');
  if (guesses.length) feedback.textContent = guesses.at(-1) + ' is not the word. You have one more letter now.';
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
    showPuzzle(wordfoldRound(day, index));
    const next = document.querySelector('#answer') || main.querySelector('.game .primary');
    next.focus();
  };
}
function render() {
  const route = ({'#wordmark':'wordle', '#oddorchard':'oddwordout'})[location.hash] || location.hash.slice(1);
  const saved = route === 'saved';
  const date = new Date();
  const day = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
  for (const id of ['saved','arcade']) {
    const link=document.getElementById(id);
    const active=(id==='saved')===saved;
    link.classList.toggle('active',active);
    if(active)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');
  }
  document.body.classList.toggle('playing-mark', games.some(game => game.id === route));
  const extra = arcadeGames.find(game => game.id === route);
  if(extra){extra.open();return;}
  if(route==='wordle'){openWordmark(day);return;}
  if(route==='tiletrail'){openTileTrail();return;}
  if(route==='twinflip'){openTwinFlip();return;}
  if(route==='wordfold'){openWordfold(day);return;}
  if(route==='spellingbee'){openSpellingBee(day);return;}
  if(route==='wordgroups'){openWordGroups();return;}
  if(route==='topichunt'){openTopicHunt();return;}
  if(route==='minicrossword'){openMiniCrossword();return;}
  if(route==='quizboard'){openQuizBoard();return;}
  if(route==='lettersquare'){openLetterSquare();return;}
  document.title = (saved?'Saved games':'Arcade')+' · Playroom';
  const list = games.filter(g=>!saved||bookmarks.includes(g.id));
  main.innerHTML=(saved?'':hero)+`<div class="sectionhead">${saved?'<h1 style="font-size:38px">Saved games</h1>':'<h2 id="library" tabindex="-1">Game library</h2>'}<span class="meta">${list.length} ${list.length===1?'game':'games'}</span></div>`+
  (list.length?'<div class="cards">'+list.map(card).join('')+'</div>':'<div class="empty"><p>Save a game using the bookmark on its card.</p><a class="primary" href="#home">Browse games</a></div>');
}
main.addEventListener('click',e=>{
  if(e.target.closest('[data-library]')){
    const library=document.getElementById('library');
    library.focus({preventScroll:true});
    library.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
    return;
  }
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
