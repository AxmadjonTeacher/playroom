// A team quiz: pick a topic and a value, answer aloud, and give the points to a team.
function openQuizBoard() {
  const key = 'playroom.quizboard';
  const maxTeams = 6;
  const stored = read(key, {}) || {};
  let board = quizBoards[stored.board] ? stored.board : 0;
  // `used` lists the finished questions of each board, numbered 0 to 24.
  const used = quizBoards.map((_, i) => Array.isArray(stored.used?.[i]) ? stored.used[i].filter(n => Number.isInteger(n) && n >= 0 && n < 25) : []);
  let teams = Array.isArray(stored.teams) ? stored.teams.filter(t => t && typeof t.name === 'string' && Number.isInteger(t.score)).slice(0, maxTeams).map(t => ({name: t.name.slice(0, 20), score: t.score})) : [];
  if (!teams.length) teams = [1, 2].map(n => ({name: 'Team ' + n, score: 0}));
  let confirmReset = false;
  const keep = () => save(key, {board, used, teams});
  const safe = text => text.replace(/[&<>"]/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;'})[c]);
  const signed = n => String(n).replace('-', '−');

  openWordScreen('Quiz Board', `<p class="wm-guide-lead">A quiz for two to six teams on one screen.</p>
    <ul>
      <li>Teams take turns. Choose a topic and a number of points. Bigger numbers are harder.</li>
      <li>Read the question and answer aloud, then press <strong>Show answer</strong>.</li>
      <li>Press <strong>✓</strong> to give a team the points, or <strong>✗</strong> to take them away for a wrong answer.</li>
      <li>After a wrong answer, another team can try.</li>
      <li>Click a team’s name to change it. Use − and + to correct a score.</li>
      <li>Scores stay the same when you change the board. <strong>Reset</strong> clears this board and every score.</li>
    </ul>`, `<div class="qb-game">
      <div class="qb-top"><label>Board <select class="qb-pick">${quizBoards.map((b, i) => `<option value="${i}">${b.name}</option>`).join('')}</select></label><button type="button" class="qb-reset"></button></div>
      <p class="qb-status" role="status"></p>
      <div class="qb-board"></div>
      <div class="qb-teams"></div>
      <dialog class="qb-card" aria-labelledby="qb-question"></dialog>
    </div>`);
  const find = selector => main.querySelector(selector);
  const grid = find('.qb-board');
  const row = find('.qb-teams');
  const card = find('.qb-card');
  const pick = find('.qb-pick');
  const reset = find('.qb-reset');
  pick.value = board;

  function drawBoard() {
    const {topics} = quizBoards[board];
    grid.innerHTML = topics.map(([topic]) => `<h2>${topic}</h2>`).join('') + [0,1,2,3,4].map(level => topics.map(([topic], t) => {
      const id = t * 5 + level;
      const done = used[board].includes(id);
      return `<button type="button" data-question="${id}" class="${done ? 'done' : ''}" aria-label="${topic}, ${(level + 1) * 100} points${done ? ', finished' : ''}">${(level + 1) * 100}</button>`;
    }).join('')).join('');
    reset.textContent = confirmReset ? 'Clear board and scores?' : 'Reset';
    let text = '';
    if (used[board].length === 25) {
      const top = Math.max(...teams.map(t => t.score));
      const winners = teams.filter(t => t.score === top).map(t => t.name);
      text = winners.length === 1 ? `🏆 ${winners[0]} wins with ${signed(top)} points!` : `It’s a draw between ${winners.slice(0, -1).join(', ')} and ${winners.at(-1)}!`;
    }
    find('.qb-status').textContent = text;
  }
  function drawTeams() {
    const top = Math.max(...teams.map(t => t.score));
    row.innerHTML = teams.map((team, i) => `<div class="qb-team${team.score === top && top > 0 ? ' lead' : ''}">
        <input value="${safe(team.name)}" maxlength="20" data-name="${i}" aria-label="Name of team ${i + 1}" autocomplete="off">
        <strong>${signed(team.score)}</strong>
        <div><button type="button" data-change="-100" data-team="${i}" aria-label="Take 100 points from ${safe(team.name)}">−</button><button type="button" data-change="100" data-team="${i}" aria-label="Give 100 points to ${safe(team.name)}">+</button></div>
        ${teams.length > 1 ? `<button type="button" class="qb-remove" data-remove="${i}" aria-label="Remove ${safe(team.name)}" title="Remove team">×</button>` : ''}
      </div>`).join('') + (teams.length < maxTeams ? '<button type="button" class="qb-add">+ Add team</button>' : '');
  }
  function openQuestion(id) {
    const [topic, questions] = quizBoards[board].topics[Math.floor(id / 5)];
    const [question, answer] = questions[id % 5];
    const points = (id % 5 + 1) * 100;
    card.innerHTML = `<div class="qb-head"><span>${topic}</span><strong>${points}</strong></div>
      <p id="qb-question" class="qb-question">${question}</p>
      <p class="qb-answer" role="status"></p>
      <button type="button" class="primary" data-show>Show answer</button>
      <!-- Scores can be marked before the answer is shown, so another team can still try. -->
      <div class="qb-award">${teams.map((team, i) => `<div><span>${safe(team.name)}</span><button type="button" data-right="${i}" aria-label="${safe(team.name)} was right, plus ${points}">✓ +${points}</button><button type="button" data-wrong="${i}" aria-label="${safe(team.name)} was wrong, minus ${points}">✗ −${points}</button></div>`).join('')}</div>
      <div class="qb-foot"><button type="button" data-back>← Back to board</button><button type="button" data-none>Finish without a winner</button></div>`;
    const finish = () => {
      if (!used[board].includes(id)) used[board].push(id);
      keep();
      card.close();
      drawBoard();
      drawTeams();
      grid.querySelector(`[data-question="${id}"]`).focus({preventScroll: true});
    };
    card.onclick = event => {
      const button = event.target.closest('button');
      if (!button) return;
      if (button.hasAttribute('data-show')) { card.querySelector('.qb-answer').textContent = answer; button.hidden = true; }
      if (button.hasAttribute('data-back')) card.close();
      if (button.hasAttribute('data-none')) finish();
      if (button.dataset.right) { teams[button.dataset.right].score += points; finish(); }
      if (button.dataset.wrong) {
        teams[button.dataset.wrong].score -= points;
        button.closest('div').classList.add('out');
        for (const b of button.closest('div').querySelectorAll('button')) b.disabled = true;
        keep();
        drawTeams();
      }
    };
    card.showModal();
    card.querySelector('[data-show]').focus();
  }
  grid.onclick = event => {
    const id = event.target.closest('[data-question]')?.dataset.question;
    if (id === undefined) return;
    confirmReset = false;
    drawBoard();
    openQuestion(Number(id));
  };
  row.onclick = event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.change) teams[button.dataset.team].score += Number(button.dataset.change);
    else if (button.dataset.remove) teams.splice(Number(button.dataset.remove), 1);
    else if (button.classList.contains('qb-add')) {
      let n = 1;
      while (teams.some(t => t.name === 'Team ' + n)) n++;
      teams.push({name: 'Team ' + n, score: 0});
    }
    const {change, team} = button.dataset;
    keep();
    drawTeams();
    drawBoard();
    if (change) row.querySelector(`[data-team="${team}"][data-change="${change}"]`).focus({preventScroll: true});
  };
  row.onchange = event => {
    const i = event.target.dataset.name;
    if (i === undefined) return;
    teams[i].name = event.target.value.trim() || 'Team ' + (Number(i) + 1);
    event.target.value = teams[i].name;
    keep();
    drawBoard();
  };
  row.onkeydown = event => { if (event.key === 'Enter' && event.target.dataset.name) event.target.blur(); };
  pick.onchange = () => { board = Number(pick.value); confirmReset = false; keep(); drawBoard(); };
  reset.onclick = () => {
    if (confirmReset) {
      used[board] = [];
      teams.forEach(team => team.score = 0);
      keep();
      drawTeams();
    }
    confirmReset = !confirmReset;
    drawBoard();
  };
  drawBoard();
  drawTeams();
}
