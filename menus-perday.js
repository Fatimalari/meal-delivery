// Greenbite menu and ordering page (portfolio prototype: everything stays in this browser)
(() => {
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const fat = id => { const [, , k, p, c] = DISHES[id]; return Math.max(0, Math.round((k - 4 * p - 4 * c) / 9)); };
  const menuOf = key => MENUS.find(m => m[0] === key);
  const money = n => '$' + (Number.isInteger(n) ? n : n.toFixed(2));
  const params = new URLSearchParams(location.search);

  const MODE = window.GB_MODE === 'weekly' ? 'weekly' : 'build';
  const KEY = window.GB_KEY || 'gb-week-perday';
  const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
  const state = saved || window.GB_SEED || { days: MODE === 'weekly' ? [1, 1, 1, 1, 1, 1, 1] : [1, 1, 1, 1, 1, 0, 0], meals: MODE === 'weekly' ? ['lunch', 'dinner'] : ['lunch'], slots: {} };
  state.plan = MODE; state.filter = 'all'; state.avoid = []; state.quick = '';
  if (params.get('menu') && menuOf(params.get('menu'))) state.filter = params.get('menu');
  if (MODE === 'weekly') { state.days = [1, 1, 1, 1, 1, 1, 1]; if (state.meals.length !== 2) state.meals = ['lunch', 'dinner']; }
  const BASE = MODE === 'weekly' ? SET_MENU : Object.keys(DISHES);

  state.dayMeals = state.dayMeals || {};
  const save = () => localStorage.setItem(KEY, JSON.stringify({ days: state.days, meals: state.meals, dayMeals: state.dayMeals, slots: state.slots }));
  const mealsFor = i => (state.dayMeals && state.dayMeals[i]) || state.meals;
  const mealOrder = i => MEAL_TYPES.map(m => m[0]).filter(m => mealsFor(i).includes(m));
  const slotKeys = () => WEEK.flatMap((d, i) => state.days[i] ? mealOrder(i).map(m => i + '-' + m) : []);
  const planned = () => slotKeys().length;
  const filled = () => slotKeys().filter(k => state.slots[k]).length;

  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2600);
  }

  function pruneSlots() {
    const keys = new Set(slotKeys());
    Object.keys(state.slots).forEach(k => { if (!keys.has(k)) delete state.slots[k]; });
    const allowed = new Set(BASE);
    Object.keys(state.slots).forEach(k => { if (!allowed.has(state.slots[k])) delete state.slots[k]; });
  }

  function visibleDishes() {
    let ids = state.filter === 'all' ? BASE : BASE.filter(id => menuOf(state.filter)[3].includes(id));
    ids = ids.filter(id => !DISHES[id][5].some(a => state.avoid.includes(a)));
    if (state.quick === 'protein') ids = ids.filter(id => DISHES[id][3] >= 30);
    if (state.quick === 'light') ids = ids.filter(id => DISHES[id][2] < 450);
    if (state.quick === 'lowcarb') ids = ids.filter(id => DISHES[id][4] < 15);
    return ids;
  }

  // ---------- Setup bar ----------
  function renderSetup() {
    if (!$('#days')) return;
    $('#days').innerHTML = WEEK.map(([d, n], i) => `<button type="button" class="chip-day${state.days[i] ? ' on' : ''}" data-i="${i}" ${state.plan === 'weekly' ? 'disabled' : ''} aria-pressed="${!!state.days[i]}"><b>${d}</b><span>${n}</span></button>`).join('');
    $('#meals').innerHTML = MEAL_TYPES.map(([k, l]) => `<button type="button" class="chip${state.meals.includes(k) ? ' on' : ''}" data-m="${k}" aria-pressed="${state.meals.includes(k)}">${l}</button>`).join('');
    $('#setup-note').textContent = state.plan === 'weekly'
      ? 'All 7 days, any 2 meals a day. Pick your 14 meals from this week\u2019s set menu.'
      : 'Any days, 1 to 3 meals a day, from the full menu. Minimum 5 meals a week.';
  }
  $('#days') && $('#days').addEventListener('click', e => {
    const b = e.target.closest('.chip-day'); if (!b || state.plan === 'weekly') return;
    const i = +b.dataset.i; state.days[i] = state.days[i] ? 0 : 1;
    if (!state.days.some(Boolean)) { state.days[i] = 1; toast('Choose at least one day.'); return; }
    pruneSlots(); render();
  });
  $('#meals') && $('#meals').addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    const m = b.dataset.m, on = state.meals.includes(m);
    if (state.plan === 'weekly') {
      if (on) { toast('The Weekly plan includes 2 meals a day. Pick another meal to swap.'); return; }
      state.meals = [state.meals[1], m];
    } else {
      if (on && state.meals.length === 1) { toast('Choose at least one meal a day.'); return; }
      state.meals = on ? state.meals.filter(x => x !== m) : [...state.meals, m];
      state.dayMeals = {};
    }
    pruneSlots(); render();
  });

  // ---------- Filters ----------
  function renderFilters() {
    const weekly = state.plan === 'weekly';
    $('#menu-label').textContent = weekly ? 'Filter by diet' : 'Menus';
    const items = [['all', weekly ? 'Whole set menu' : 'All dishes', weekly ? 'All 10 dishes on this week\u2019s set menu.' : 'Every dish on this week\u2019s menu.', BASE]]
      .concat(MENUS.map(([k, n, d, ids]) => [k, n, d, ids.filter(id => BASE.includes(id))]).filter(m => m[3].length));
    const current = state.filter;
    $('#menu-filter').innerHTML = items.map(([k, n, d, ids]) => `<button type="button" class="mf${k === current ? ' on' : ''}" data-k="${k}" aria-pressed="${k === current}"><span>${n}</span><em>${ids.length}</em></button>`).join('');
    $('#menu-desc').textContent = (items.find(i => i[0] === current) || items[0])[2];
    $('#avoid').innerHTML = ALLERGENS.map(a => `<button type="button" class="chip sm${state.avoid.includes(a) ? ' on' : ''}" data-a="${a}" aria-pressed="${state.avoid.includes(a)}">${a}</button>`).join('');
    $$('#quick .chip').forEach(b => { b.classList.toggle('on', b.dataset.q === state.quick); b.setAttribute('aria-pressed', b.dataset.q === state.quick); });
  }
  $('#menu-filter').addEventListener('click', e => {
    const b = e.target.closest('.mf'); if (!b) return;
    state.filter = b.dataset.k; render();
  });
  $('#avoid').addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    const a = b.dataset.a; state.avoid = state.avoid.includes(a) ? state.avoid.filter(x => x !== a) : [...state.avoid, a];
    render();
  });
  $('#quick').addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    state.quick = state.quick === b.dataset.q ? '' : b.dataset.q; render();
  });

  // ---------- Dishes ----------
  const count = id => slotKeys().filter(k => state.slots[k] === id).length;
  function renderDishes() {
    const ids = visibleDishes();
    $('#dish-count').textContent = `${ids.length} dish${ids.length === 1 ? '' : 'es'}`;
    $('#dishes').innerHTML = ids.length ? ids.map(id => {
      const [n, d, k, p, c, al] = DISHES[id], q = count(id);
      return `<article class="dish" data-id="${id}">
        <button type="button" class="dish-open" data-open="${id}" aria-label="View details for ${n}">
          ${NEW_THIS_WEEK.includes(id) ? '<span class="new-badge">New</span>' : ''}
          <img src="assets/${id}.jpg" alt="" loading="lazy">
        </button>
        <div class="dish-body">
          <h3><button type="button" data-open="${id}">${n}</button></h3>
          <p>${d}</p>
          <div class="macros"><span class="kcal">${k} kcal</span> · ${p}g protein · ${c}g carbs · ${fat(id)}g fat</div>
          ${al.length ? `<p class="contains">Contains ${al.join(', ').toLowerCase()}</p>` : '<p class="contains none">No major allergens</p>'}
          <div class="dish-foot">
            <button type="button" class="btn btn-sm add" data-add="${id}">${q ? 'Add another' : 'Add to week'}</button>
            ${q ? `<span class="in-week">${q} in your week</span>` : ''}
          </div>
        </div>
      </article>`;
    }).join('') : `<div class="empty"><h3>No dishes match these filters</h3><p>Try removing an allergen or a quick filter.</p><button type="button" class="btn btn-sm btn-outline" id="clear-filters">Clear filters</button></div>`;
  }
  function add(id) {
    const k = slotKeys().find(k => !state.slots[k]);
    if (!k) { toast('Your week is full. Remove a meal to make room.'); return; }
    state.slots[k] = id;
    const [i, m] = k.split('-');
    toast(`${DISHES[id][0]} added to ${WEEK[i][0]} ${MEAL_TYPES.find(x => x[0] === m)[1].toLowerCase()}.`);
    render();
  }
  $('#dishes').addEventListener('click', e => {
    const a = e.target.closest('[data-add]'); if (a) return add(a.dataset.add);
    const o = e.target.closest('[data-open]'); if (o) return openDish(o.dataset.open);
    if (e.target.id === 'clear-filters') { state.avoid = []; state.quick = ''; render(); }
  });

  // ---------- Dish details ----------
  const dlg = $('#dish-dialog');
  function openDish(id) {
    const [n, d, k, p, c, al, ing, cold] = DISHES[id];
    const tags = MENUS.filter(m => m[3].includes(id)).map(m => `<span>${m[1]}</span>`).join('');
    $('#dd-body').innerHTML = `
      <img class="dd-img" src="assets/${id}.jpg" alt="${n}">
      <div class="dd-info">
        ${NEW_THIS_WEEK.includes(id) ? '<span class="new-chip">New this week</span>' : ''}
        <h2 id="dd-title">${n}</h2>
        <p class="dd-desc">${d}</p>
        <div class="dd-tags">${tags}</div>
        <div class="dd-macros"><div><b>${k}</b><span>kcal</span></div><div><b>${p}g</b><span>protein</span></div><div><b>${c}g</b><span>carbs</span></div><div><b>${fat(id)}g</b><span>fat</span></div></div>
        <h4>Ingredients</h4><p>${ing}.</p>
        <h4>Allergens</h4><p>${al.length ? al.join(', ') : 'No major allergens'}</p>
        <h4>How to enjoy</h4><p>${cold ? 'Best served chilled, straight from the fridge.' : 'Microwave for 2–3 minutes, or heat in the oven at 180°C for 12 minutes.'} Keeps for up to 4 days in the fridge.</p>
        <button type="button" class="btn btn-block" data-add-dd="${id}">Add to week</button>
      </div>`;
    dlg.showModal();
  }
  dlg.addEventListener('click', e => {
    if (e.target === dlg || e.target.closest('.dd-close')) return dlg.close();
    const a = e.target.closest('[data-add-dd]'); if (a) { dlg.close(); add(a.dataset.addDd); }
  });

  // ---------- Your week ----------
  function renderWeek() {
    const total = planned(), done = filled();
    const base = state.plan === 'weekly' ? PRICES.weekly : total * PRICES.perMeal;
    const off = Math.round(base * PRICES.discount * 100) / 100, pay = Math.round((base - off) * 100) / 100;
    const short = state.plan === 'build' && total < PRICES.minBuild;
    $('#wk-plan').textContent = state.plan === 'weekly' ? 'Weekly plan' : 'Build your own';
    $('#wk-progress').textContent = `${done} of ${total} meals chosen`;
    $('#wk-bar').style.width = (total ? done / total * 100 : 0) + '%';
    $('#wk-days').innerHTML = WEEK.map(([d, n], i) => state.days[i] ? `<div class="wd">
        <div class="wd-h"><span>${d} ${n} Dec</span><span class="dm">${MEAL_TYPES.map(([k, l]) => `<button type="button" class="${mealsFor(i).includes(k) ? 'on' : ''}" data-dm="${i}-${k}" aria-pressed="${mealsFor(i).includes(k)}">${l}</button>`).join('')}</span></div>
        ${mealOrder(i).map(m => { const id = state.slots[i + '-' + m], label = MEAL_TYPES.find(x => x[0] === m)[1];
          return id ? `<div class="slot full"><img src="assets/${id}.jpg" alt=""><div><small>${label}</small><b>${DISHES[id][0]}</b></div><button type="button" class="rm" data-rm="${i}-${m}" aria-label="Remove ${DISHES[id][0]} from ${d} ${label.toLowerCase()}">×</button></div>`
                    : `<div class="slot"><span class="ph"></span><div><small>${label}</small><b>Add a dish</b></div></div>`; }).join('')}
      </div>` : '').join('');
    $('#wk-lines').innerHTML = `
      <div><span>${state.plan === 'weekly' ? '14 meals · Weekly plan' : `${total} meals × ${money(PRICES.perMeal)}`}</span><span>${money(base)}</span></div>
      <div class="disc"><span>First subscription −10%</span><span>−${money(off)}</span></div>
      <div><span>Delivery</span><span>Free</span></div>
      <div class="tot"><span>This week</span><span>${money(pay)}</span></div>`;
    $('#wk-warn').textContent = short ? `Build your own needs at least ${PRICES.minBuild} meals. Add more days or meals.` : '';
    $('#wk-fill').disabled = done === total;
    const ready = done === total && !short;
    $('#wk-go').disabled = !ready;
    $('#wk-go').textContent = ready ? 'Continue to checkout' : `Choose ${total - done} more meal${total - done === 1 ? '' : 's'}`;
    $('#mb-text').innerHTML = `<b>${done} of ${total}</b> meals · ${money(pay)}`;
  }
  $('#wk-days').addEventListener('click', e => {
    const t = e.target.closest('[data-dm]');
    if (t) { const [i, m] = t.dataset.dm.split('-'); let cur = mealsFor(+i).slice(); const on = cur.includes(m);
      if (on && cur.length === 1) { toast('Each day needs at least one meal. Remove the day instead.'); return; }
      cur = on ? cur.filter(x => x !== m) : [...cur, m];
      if (cur.length === state.meals.length && cur.every(x => state.meals.includes(x))) delete state.dayMeals[i]; else state.dayMeals[i] = cur;
      pruneSlots(); render(); return; }
  });
  $('#wk-days').addEventListener('click', e => { const b = e.target.closest('[data-rm]'); if (b) { delete state.slots[b.dataset.rm]; render(); } });
  $('#wk-fill').addEventListener('click', () => {
    let pool = visibleDishes(); if (!pool.length) pool = BASE;
    let n = 0; slotKeys().forEach((k, i) => { if (!state.slots[k]) { state.slots[k] = pool[(i * 7 + n++) % pool.length]; } });
    toast('Chef\u2019s picks added. Swap any you like.'); render();
  });
  $('#wk-clear').addEventListener('click', () => { state.slots = {}; render(); });
  $('#wk-go').addEventListener('click', () => { save(); toast('Your week is saved. Checkout is the next page we\u2019re building.'); });

  // ---------- Mobile sheet ----------
  const panel = $('#week');
  $('#mb-open').addEventListener('click', () => { panel.classList.add('open'); document.body.classList.add('sheet-open'); });
  $('#wk-close').addEventListener('click', () => { panel.classList.remove('open'); document.body.classList.remove('sheet-open'); });

  function render() { renderSetup(); renderFilters(); renderDishes(); renderWeek(); save(); window.GB_AFTER && window.GB_AFTER(); }
  window.GB = { state, render: () => { pruneSlots(); render(); }, toast, mealsFor: i => mealsFor(i) };
  pruneSlots(); render();
})();
