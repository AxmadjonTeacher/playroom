const arcadeGames = [
  ['pulsepath','Pulse Path','Rhythm','Catch the last beat after the dot disappears.','●',pulsePath],
  ['pocketbalance','Pocket Balance','Physics puzzle','Place three weights to balance the beam.','⚖',pocketBalance],
  ['shadowstack','Shadow Stack','Spatial puzzle','Rotate two translucent masks to match a shadow.','◩',shadowStack],
  ['oddorchard','Odd Orchard','Pattern puzzle','Spot the fruit that breaks the orchard’s rule.','❧',oddOrchard],
  ['onebounce','One Bounce','Aim game','Bank a marble off one wall and into the pocket.','↗',oneBounce],
  ['numberferry','Number Ferry','Number puzzle','Pack each boat to its exact carrying capacity.','⚓',numberFerry],
  ['echosketch','Echo Sketch','Visual memory','Study a line and draw its path from memory.','〽',echoSketch],
  ['windowseat','Window Seat','Deduction','Use passenger clues to seat the whole cabin.','▦',windowSeat]
].map(([id,title,type,description,icon,play]) => ({
  id,title,type,description,play,art:id,href:'#'+id,action:'Play game',
  cover:`<span class="ag-emblem">${icon}</span>`
}));

function openArcadeGame(game) {
  const key = 'playroom.round.'+game.id;
  const stored = read(key,0);
  let round = Number.isInteger(stored) && stored >= 0 && stored < 3 ? stored : 0;
  document.title = game.title+' · Playroom';
  main.innerHTML = `<a class="back" href="#home">← Arcade</a><section class="ag-stage ${game.id}">
    <div class="ag-intro"><span class="eyebrow">${game.type}</span><h1>${game.title}</h1>
    <p class="ag-rule"></p><div class="ag-round"></div></div>
    <div class="ag-panel"><div class="ag-board"></div><p class="ag-status" aria-live="polite"></p><button class="ag-next" hidden></button></div></section>`;
  const board = main.querySelector('.ag-board');
  const status = main.querySelector('.ag-status');
  const next = main.querySelector('.ag-next');
  let dispose;
  function start() {
    dispose?.();
    dispose = undefined;
    board.innerHTML = '';
    status.textContent = '';
    next.hidden = true;
    main.querySelector('.ag-round').textContent = 'Round '+(round+1)+' / 3';
    dispose = game.play({
      board,round,
      rule:text => main.querySelector('.ag-rule').textContent = text,
      say:text => status.textContent = text,
      finish(text) {
        status.textContent = text;
        next.textContent = round === 2 ? 'Play again ↻' : 'Next round →';
        next.hidden = false;
        next.focus({preventScroll:true});
      }
    });
  }
  next.onclick = () => {round=(round+1)%3;save(key,round);start();board.tabIndex=-1;board.focus({preventScroll:true});};
  window.addEventListener('hashchange',()=>dispose?.(),{once:true});
  start();
}

function pulsePath({board,round,rule,say,finish}) {
  rule('Watch the dot cross the first three markers. Keep the beat and tap when it should reach marker five.');
  board.innerHTML = '<div class="pp-track"><div class="pp-line"></div>'+ '<i></i>'.repeat(5)+'<b></b></div><button class="ag-action">Start beat</button>';
  const dot = board.querySelector('b');
  const button = board.querySelector('button');
  const beat = [690,560,460][round];
  let start, anim, running = false;
  function stop(){cancelAnimationFrame(anim);running=false;dot.hidden=true;}
  function frame(now){
    const step = (now-start)/beat;
    dot.style.left = Math.min(100,step*25)+'%';
    dot.hidden = step > 2.12;
    if(step>6){stop();say('The last beat has passed. Try again.');button.textContent='Start beat';return;}
    anim=requestAnimationFrame(frame);
  }
  button.onclick = () => {
    if (!running) {
      start=performance.now();running=true;dot.hidden=false;button.textContent='Tap the last beat';say('Follow the dot…');frame(start);
    } else {
      const delta=Math.round(performance.now()-start-beat*4);
      stop();
      const timing = delta===0 ? 'Exactly on the beat.' : Math.abs(delta)+' ms '+(delta<0?'early.':'late.');
      if(Math.abs(delta)<=220){button.disabled=true;finish(timing+' Beat caught!');}
      else {button.textContent='Try again';say(timing+' Aim for within 220 ms.');}
    }
  };
  return stop;
}

function pocketBalance({board,round,rule,say,finish}) {
  const weights=[[1,2,3],[2,3,4],[2,3,5]][round];
  const positions=[-3,-2,-1,1,2,3];
  const placed=Array(3).fill(null);
  let selected=0,done=false;
  rule('Choose a weight, then choose a peg. Balance depends on weight × distance from the center. Place all three weights to level the beam.');
  board.innerHTML='<div class="pb-platform"><div class="pb-beam"></div><div class="pb-pivot">▲</div></div><div class="ag-options"></div>';
  const beam=board.querySelector('.pb-beam'), choices=board.querySelector('.ag-options');
  function draw(){
    const torque=placed.reduce((sum,p,i)=>sum+p*weights[i],0);
    beam.style.transform='rotate('+Math.max(-9,Math.min(9,torque*1.6))+'deg)';
    beam.innerHTML=positions.map(p=>{
      const i=placed.indexOf(p);
      return `<button data-peg="${p}" aria-label="${Math.abs(p)} ${p<0?'left':'right'}, ${i<0?'empty':weights[i]+' units'}"><b>${i<0?'·':weights[i]}</b><small>${Math.abs(p)}</small></button>`;
    }).join('');
    choices.innerHTML=weights.map((w,i)=>`<button data-weight="${i}" aria-pressed="${i===selected}">${w} units</button>`).join('');
    if(placed.every(p=>p!==null)&&torque===0){done=true;finish('Perfect balance. Both sides have the same turning force.');}
    else say('Placing '+weights[selected]+' units. '+(torque===0?'The beam is level.':(torque<0?'Left':'Right')+' side is heavier.'));
  }
  board.onclick=e=>{
    if(done)return;
    const target=e.target.closest('button');
    if(!target)return;
    if(target.hasAttribute('data-weight'))selected=Number(target.dataset.weight);
    else {
      const p=Number(target.dataset.peg),old=placed.indexOf(p);
      if(old!==-1 && old!==selected){say('That peg is occupied. Choose an empty peg.');return;}
      placed[selected]=p;
      const empty=placed.indexOf(null);
      if(empty!==-1)selected=empty;
    }
    draw();
  };
  draw();
  return ()=>board.onclick=null;
}

function rotateMask(mask) {
  return mask.map(p=>(p%3)*3+2-Math.floor(p/3));
}
function shadowStack({board,round,rule,say,finish}) {
  const masks = [[[0,1,4],[3,4,7]],[[0,3,4,8],[1,2,5]],[[0,1,2,5],[0,3,4,7]]][round];
  function layers(turns){
    const grid=Array(9).fill(0);
    masks.forEach((mask,i)=>{
      for(let t=0;t<turns[i];t++)mask=rotateMask(mask);
      mask.forEach(p=>grid[p]++);
    });
    return grid;
  }
  const turns=[0,0],goal=layers([[1,3],[3,2],[2,1]][round]);
  rule('Rotate the two masks until your stack matches the target. A darker square means both masks cover that spot.');
  const shape=(cells,label)=>`<div class="ss-grid" role="img" aria-label="${label}: ${cells.join(' ')}">${cells.map(n=>`<i data-depth="${n}"></i>`).join('')}</div>`;
  function draw(){
    const current=layers(turns);
    board.innerHTML=`<div class="ss-display"><div><h2>Target</h2>${shape(goal,'Target')}</div><div><h2>Your stack</h2>${shape(current,'Your stack')}</div></div><div class="ss-controls">${masks.map((m,i)=>{
      for(let t=0;t<turns[i];t++)m=rotateMask(m);
      return `<button data-mask="${i}">${shape(Array.from({length:9},(_,p)=>Number(m.includes(p))),'Mask')}${i?'B':'A'} ↻</button>`;
    }).join('')}</div>`;
    if(current.every((c,i)=>c===goal[i])){board.onclick=null;finish('The shadows line up.');}
  }
  board.onclick=e=>{const btn=e.target.closest('[data-mask]');if(btn){const i=Number(btn.dataset.mask);turns[i]=(turns[i]+1)%4;draw();board.querySelector('[data-mask="'+i+'"]')?.focus();}};
  draw();
  return ()=>board.onclick=null;
}

function oddOrchard({board,round,rule,say,finish}) {
  rule('Inspect the fruit shapes, stripes, and leaves. Pick the one fruit that breaks the pattern.');
  const odd=Math.floor(Math.random()*6);
  const rules=['Only this fruit has two leaves.','Only this fruit has no stripes.','Only this fruit is round with stripes. All other round fruits are plain, and every pear is striped.'];
  board.innerHTML='<div class="oo-basket">'+Array.from({length:6},(_,i)=>{
    const pear=i%2===0 && !(round===2 && i===odd);
    const leaves=round===0?1+Number(i===odd):1+i%2;
    const striped=round===0?i%3===0:round===1?i!==odd:pear||i===odd;
    const label=(striped?'Striped ':'Plain ')+(pear?'pear':'round fruit')+' with '+leaves+' '+(leaves===1?'leaf':'leaves');
    return `<button aria-label="Fruit ${i+1}: ${label}" data-fruit="${i}"><span class="oo-fruit ${pear?'pear':''} ${striped?'striped':''}"><i></i>${leaves===2?'<i></i>':''}</span></button>`;
  }).join('')+'</div>';
  board.onclick=e=>{
    const btn=e.target.closest('[data-fruit]');if(!btn)return;
    if(Number(btn.dataset.fruit)===odd){
      btn.classList.add('correct');board.onclick=null;finish(rules[round]);
    }else {btn.disabled=true;say('That fruit fits the rule. Compare the others.');}
  };
  return ()=>board.onclick=null;
}

const bounceTables = [
  {start:[70,152],pocket:[245,126]},
  {start:[90,66],pocket:[210,108]},
  {start:[250,157],pocket:[84,84]}
];
function bankShot(start,pocket,angle) {
  let [x,y]=start;
  let dx=Math.cos(angle*Math.PI/180),dy=Math.sin(angle*Math.PI/180);
  const points=[start];
  for(let leg=0;leg<2;leg++){
    const tx=Math.abs(dx)<1e-8?Infinity:((dx>0?312:8)-x)/dx;
    const ty=Math.abs(dy)<1e-8?Infinity:((dy>0?192:8)-y)/dy;
    const length=Math.min(tx,ty);
    const along=(pocket[0]-x)*dx+(pocket[1]-y)*dy;
    const dist=Math.abs((pocket[0]-x)*dy-(pocket[1]-y)*dx);
    if(along>=0 && along<=length && dist<10){
      points.push(pocket);
      return {points,won:leg===1,reason:'The marble reached the pocket before bouncing.'};
    }
    x+=length*dx;y+=length*dy;points.push([x,y]);
    if(tx<=ty)dx=-dx;
    if(ty<=tx)dy=-dy;
  }
  return {points,won:false,reason:'Second wall reached. Adjust the angle and try again.'};
}
function oneBounce({board,round,rule,say,finish}) {
  rule('Aim the marble, then shoot. Reach the pocket after exactly one wall bounce. Tap the table to aim or adjust the angle below.');
  const {start,pocket}=bounceTables[round];
  board.innerHTML='<canvas class="ob-table" width="640" height="400" aria-label="Marble table with starting point and pocket"></canvas><label class="ob-angle">Aim <input type="range" min="-180" max="180" value="-45"><output>−45°</output></label><button class="ag-action">Shoot</button>';
  const canvas=board.querySelector('canvas'), ctx=canvas.getContext('2d'),slider=board.querySelector('input'),button=board.querySelector('button');
  let frame,locked=false;
  function draw(ball,aim){
    ctx.setTransform(2,0,0,2,0,0);ctx.clearRect(0,0,320,200);
    ctx.fillStyle='#173d38';ctx.beginPath();ctx.arc(...pocket,12,0,2*Math.PI);ctx.fill();
    ctx.strokeStyle='#c9ffe2';ctx.lineWidth=2;ctx.stroke();
    if(aim){
      const rad=Number(slider.value)*Math.PI/180;
      ctx.beginPath();ctx.setLineDash([3,4]);ctx.moveTo(...start);ctx.lineTo(start[0]+42*Math.cos(rad),start[1]+42*Math.sin(rad));ctx.stroke();ctx.setLineDash([]);
    }
    ctx.fillStyle='#ffdea4';ctx.beginPath();ctx.arc(...ball,6,0,2*Math.PI);ctx.fill();
  }
  slider.oninput=()=>{board.querySelector('output').textContent=slider.value+'°';draw(start,true);};
  canvas.onclick=e=>{
    if(locked)return;
    const r=canvas.getBoundingClientRect();
    slider.value=Math.round(Math.atan2((e.clientY-r.top)*200/r.height-start[1],(e.clientX-r.left)*320/r.width-start[0])*180/Math.PI);
    slider.oninput();
  };
  button.onclick=()=>{
    if(locked)return;
    locked=true;button.disabled=slider.disabled=true;say('');
    const shot=bankShot(start,pocket,Number(slider.value));
    const beginning=performance.now();
    function animate(now){
      let travel=(now-beginning)*.34;
      for(let i=1;i<shot.points.length;i++){
        const [a,b]=shot.points.slice(i-1,i+1),length=Math.hypot(b[0]-a[0],b[1]-a[1]);
        if(travel<length){
          draw([a[0]+(b[0]-a[0])*travel/length,a[1]+(b[1]-a[1])*travel/length],false);
          frame=requestAnimationFrame(animate);return;
        }
        travel-=length;
      }
      if(shot.won){draw(pocket,false);finish('One bounce. Straight into the pocket!');}
      else{locked=false;slider.disabled=button.disabled=false;draw(start,true);say(shot.reason);}
    }
    frame=requestAnimationFrame(animate);
  };
  draw(start,true);
  return ()=>cancelAnimationFrame(frame);
}

const ferryLoads=[
  {caps:[8,9],crates:[3,5,7,2]},
  {caps:[9,10,11],crates:[7,4,3,6,8,2]},
  {caps:[12,14,16],crates:[8,3,7,5,9,4,6]}
];
function numberFerry({board,round,rule,say,finish}) {
  rule('Select a crate, then a boat to load it. Fill every boat exactly. To unload a crate, select it and send it back to the dock.');
  const {caps,crates}=ferryLoads[round];
  const assignment=crates.map(()=>-1);let selected=0;
  function draw(){
    const totals=caps.map((_,b)=>crates.reduce((s,w,i)=>s+(assignment[i]===b?w:0),0));
    board.innerHTML='<div class="nf-crates">'+crates.map((w,i)=>`<button data-crate="${i}" aria-pressed="${i===selected}"><b>${w}</b><small>${assignment[i]===-1?'Dock':'Boat '+(assignment[i]+1)}</small></button>`).join('')+'</div><div class="nf-boats">'+caps.map((c,b)=>`<button data-boat="${b}">Boat ${b+1}<b>${totals[b]} / ${c}</b></button>`).join('')+'</div><button class="ag-quiet" data-boat="-1">Return selected crate to dock</button>';
    if(totals.every((t,i)=>t===caps[i])){board.onclick=null;finish('All boats loaded to capacity. Ready to sail.');}
  }
  board.onclick=e=>{
    const btn=e.target.closest('button');if(!btn)return;
    if(btn.hasAttribute('data-crate'))selected=Number(btn.dataset.crate);
    else {
      const dest=Number(btn.dataset.boat);
      const used=crates.reduce((s,w,i)=>s+(i!==selected&&assignment[i]===dest?w:0),0);
      if(dest>=0 && used+crates[selected]>caps[dest]){say('That crate would overload this boat.');return;}
      assignment[selected]=dest;
      const free=assignment.indexOf(-1);
      if(dest>=0 && free!==-1)selected=free;
    }
    say('Selected crate: '+crates[selected]+'.');draw();
  };
  draw();return ()=>board.onclick=null;
}

const echoPaths=[[0,3,7,5],[6,0,4,2,8],[3,1,5,7,4,0]];
function echoSketch({board,round,rule,say,finish}) {
  rule('Study the line for three seconds. When it disappears, connect the dots from memory. Tap them in order or trace across them.');
  const goal=echoPaths[round];
  const coords=p=>[18+(p%3)*32,18+Math.floor(p/3)*32];
  const points=path=>path.map(p=>coords(p).join(',')).join(' ');
  board.innerHTML=`<div class="es-pad"><svg viewBox="0 0 100 100" aria-hidden="true"><polyline class="es-original"/><polyline class="es-copy"/></svg>
    ${Array.from({length:9},(_,p)=>`<button data-dot="${p}" aria-label="Dot ${p+1}" style="left:${coords(p)[0]}%;top:${coords(p)[1]}%">${p+1}</button>`).join('')}</div>
    <div class="ag-options"><button data-echo="main">Study drawing</button><button data-echo="undo" hidden>Undo point</button></div>`;
  const pad=board.querySelector('.es-pad'),original=board.querySelector('.es-original'),copy=board.querySelector('.es-copy');
  const action=board.querySelector('[data-echo="main"]'),undo=board.querySelector('[data-echo="undo"]');
  const dots=[...pad.querySelectorAll('button')];
  let phase='ready', sketch=[],timer,drag=null;
  function refresh(){
    copy.setAttribute('points',points(sketch));
    for(const btn of dots){btn.disabled=phase!=='drawing';btn.classList.toggle('used',sketch.includes(Number(btn.dataset.dot)));}
    undo.hidden=phase!=='drawing';undo.disabled=!sketch.length;
  }
  function add(p){
    if(phase!=='drawing'||sketch.includes(p))return;
    sketch.push(p);refresh();
  }
  function study(){
    phase='study';sketch=[];original.setAttribute('points',points(goal));action.disabled=true;action.textContent='Memorize…';say('Watch the line.');refresh();
    timer=setTimeout(()=>{
      phase='drawing';original.setAttribute('points','');action.disabled=false;action.textContent='Compare drawing';say('Draw the line from memory.');refresh();
    },3000);
  }
  action.onclick=()=>{
    if(phase!=='drawing'){study();return;}
    if(sketch.length<2){say('Connect at least two dots.');return;}
    phase='result';original.setAttribute('points',points(goal));refresh();
    const correct=sketch.join()===goal.join()||sketch.join()===[...goal].reverse().join();
    if(correct){action.hidden=true;finish('Exact trace! Your path matches the original.');}
    else {action.textContent='Study again';say('Gold is the original. The dashed line is your trace.');}
  };
  undo.onclick=()=>{sketch.pop();refresh();};
  pad.onclick=e=>{const btn=e.target.closest('[data-dot]');if(btn)add(Number(btn.dataset.dot));};
  function touchDot(e){
    const box=pad.getBoundingClientRect(),x=(e.clientX-box.left)*100/box.width,y=(e.clientY-box.top)*100/box.height;
    const p=dots.findIndex((_,i)=>Math.hypot(coords(i)[0]-x,coords(i)[1]-y)<8);
    if(p!==-1)add(p);
  }
  pad.onpointerdown=e=>{if(phase==='drawing'){drag=e.pointerId;pad.setPointerCapture(drag);touchDot(e);}};
  pad.onpointermove=e=>{if(drag===e.pointerId)touchDot(e);};
  pad.onlostpointercapture=()=>drag=null;
  refresh();return ()=>clearTimeout(timer);
}

const cabins=[
  {cols:2,names:['Mira','Teo','Sol','Pax'],seats:[0,1,2,3],clues:['Mira sits in the front-left seat.','Sol sits directly behind Mira.','Teo sits beside Mira in the same row.']},
  {cols:3,names:['Mira','Teo','Sol','Pax','Ivy','Kit'],seats:[2,4,1,5,0,3],clues:['Ivy takes the front-left window.','Mira sits alone across the aisle in the front row.','Sol sits beside Ivy.','Teo sits directly behind Sol.','Kit sits directly behind Ivy.']},
  {cols:3,names:['Mira','Teo','Sol','Pax','Ivy','Kit'],seats:[4,2,5,0,3,1],clues:['Pax has the front-left window.','Kit sits beside Pax.','Mira sits directly behind Kit.','Teo sits alone across the aisle in the front row.','Sol sits directly behind Teo.']}
];
function windowSeat({board,round,rule,say,finish}) {
  const {cols,names,seats,clues}=cabins[round];
  rule('Choose a passenger, then a seat. Use every clue to seat the cabin. You can move a passenger or swap two passengers.');
  const assigned=names.map(()=>-1);let selected=0;
  function draw(){
    board.innerHTML=`<ul class="ws-clues">${clues.map(c=>'<li>'+c+'</li>').join('')}</ul>
      <div class="ag-options ws-names">${names.map((n,i)=>`<button data-person="${i}" aria-pressed="${selected===i}">${n}</button>`).join('')}</div>
      <div class="ws-caption">Front of cabin ↑</div><div class="ws-seats ${cols===3?'aisle':''}" style="--cols:${cols}">${names.map((_,i)=>{
        const p=assigned.indexOf(i);
        return `<button data-seat="${i}"><small>${1+Math.floor(i/cols)}${'ABC'[i%cols]}</small><b>${names[p]||'Empty'}</b></button>`;
      }).join('')}</div><button class="ag-action" data-check>Check seating</button>`;
  }
  board.onclick=e=>{
    const btn=e.target.closest('button');if(!btn)return;
    if(btn.hasAttribute('data-check')){
      if(assigned.every((seat,i)=>seat===seats[i])){board.onclick=null;finish('Everyone is seated and every clue fits.');}
      else say(assigned.includes(-1)?'Seat every passenger first.':'Review the clues and swap any two passengers.');
      return;
    }
    if(btn.hasAttribute('data-person'))selected=Number(btn.dataset.person);
    else{
      const seat=Number(btn.dataset.seat),other=assigned.indexOf(seat);
      if(other!==-1)assigned[other]=assigned[selected];
      assigned[selected]=seat;
      const free=assigned.indexOf(-1);if(free!==-1)selected=free;
    }
    draw();say('Choosing a seat for '+names[selected]+'.');
  };
  draw();return ()=>board.onclick=null;
}
