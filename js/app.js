/* ==========================================================================
   Enginedle: game logic (same structure as Determindle / ReZerodle).
   ========================================================================== */
(() => {
    'use strict';

    const EPOCH = new Date(2026, 11, 3);   // puzzle #1 = 3 Dec 2026, local midnight
    const todayLocal = () => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); };
    const PUZZLE = Math.round((todayLocal() - EPOCH) / 864e5) + 1;

    function mulberry32(a) {
        return () => {
            a |= 0; a = (a + 0x6D2B79F5) | 0;
            let t = Math.imul(a ^ (a >>> 15), 1 | a);
            t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
    }
    function answerFor(puzzle) {
        const names = GAMES.map((g) => g.name).sort();
        const idx = Math.max(0, puzzle - 1);
        const rnd = mulberry32(0xE461 + Math.floor(idx / names.length) * 7919);
        for (let i = names.length - 1; i > 0; i--) {
            const j = Math.floor(rnd() * (i + 1));
            [names[i], names[j]] = [names[j], names[i]];
        }
        return names[idx % names.length];
    }
    const ANSWER = answerFor(PUZZLE);
    const byName = (n) => GAMES.find((g) => g.name === n);

    const STORE_KEY = 'enginedle:v1';
    const COLUMNS = ['engine', 'year', 'genre', 'view', 'country', 'team', 'price'];
    const FLIP_STAGGER = 180, FLIP_TIME = 450;

    const $ = (id) => document.getElementById(id);
    const input = $('search-input');
    const optionsEl = $('options');
    const rowsEl = $('rows');
    $('game-count').textContent = GAMES.length;
    $('chip-day').textContent = String(PUZZLE).padStart(3, '0');

    // ---------- Persistence ----------
    const defaultStore = () => ({
        stats: { played: 0, wins: 0, currentStreak: 0, maxStreak: 0, lastWinDay: null, totalGuesses: 0, bestSolve: null, dist: {} },
        history: {}, today: { day: PUZZLE, guesses: [], gaveUp: false }, seenHelp: false
    });
    function loadStore() {
        let s;
        try { s = JSON.parse(localStorage.getItem(STORE_KEY)); } catch { s = null; }
        const d = defaultStore();
        if (!s || typeof s !== 'object') return d;
        s.stats = Object.assign(d.stats, s.stats || {});
        s.history = s.history || {};
        if (!s.today || s.today.day !== PUZZLE) s.today = d.today;
        if (s.stats.lastWinDay !== null && s.stats.lastWinDay < PUZZLE - 1) s.stats.currentStreak = 0;
        return s;
    }
    function saveStore() {
        const days = Object.keys(store.history).map(Number).sort((a, b) => a - b);
        while (days.length > 120) delete store.history[days.shift()];
        try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch { /* storage off */ }
    }
    const store = loadStore();
    saveStore();
    const isSolved = () => store.today.guesses.includes(ANSWER);
    const isOver = () => isSolved() || store.today.gaveUp;
    const plural = (n, w) => `${n} ${w}${n === 1 ? '' : (w.endsWith('s') ? 'es' : 's')}`;

    function toast(msg) {
        const t = $('toast');
        t.textContent = msg;
        t.classList.add('show');
        clearTimeout(toast._t);
        toast._t = setTimeout(() => t.classList.remove('show'), 2400);
    }
    function pop(el) { el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }

    // ---------- Console (flavour text) ----------
    const consoleEl = $('console');
    function log(msg, kind = '') {
        const li = document.createElement('li');
        if (kind) li.className = kind;
        li.textContent = msg;
        consoleEl.appendChild(li);
        while (consoleEl.children.length > 40) consoleEl.firstChild.remove();
        consoleEl.scrollTop = consoleEl.scrollHeight;
    }
    $('console-clear').addEventListener('click', () => { consoleEl.innerHTML = ''; log('Console cleared. The bugs are still there.'); });

    // ---------- Search ----------
    let matches = [], activeIndex = -1;
    const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    function search(q) {
        q = norm(q.trim());
        if (!q) return [];
        const guessed = new Set(store.today.guesses);
        return GAMES.filter((g) => !guessed.has(g.name)).map((g) => {
            const lower = norm(g.name);
            let idx = lower.startsWith(q) ? 0 : -1;
            if (idx === -1) {
                let pos = 0;
                for (const word of lower.split(' ')) { if (word.startsWith(q)) { idx = pos; break; } pos += word.length + 1; }
            }
            if (idx === -1 && q.length >= 3) idx = lower.indexOf(q);
            return { g, idx };
        }).filter((m) => m.idx !== -1).sort((a, b) => a.idx - b.idx || a.g.name.localeCompare(b.g.name));
    }
    function renderOptions() {
        const q = input.value.trim();
        matches = search(q);
        activeIndex = matches.length ? 0 : -1;
        optionsEl.innerHTML = '';
        if (!q) return closeOptions();
        if (!matches.length) {
            const li = document.createElement('li');
            li.className = 'option-empty';
            li.textContent = `error CS0246: '${q}' could not be found`;
            optionsEl.appendChild(li);
        }
        matches.forEach((m, i) => {
            const li = document.createElement('li');
            li.className = 'option';
            li.id = 'opt-' + i;
            li.setAttribute('role', 'option');
            const label = document.createElement('span');
            const end = m.idx + q.length;
            label.append(m.g.name.slice(0, m.idx));
            const mark = document.createElement('mark');
            mark.textContent = m.g.name.slice(m.idx, end);
            label.append(mark, m.g.name.slice(end));
            li.append(label);
            li.addEventListener('mousedown', (e) => { e.preventDefault(); submitGuess(m.g.name); });
            li.addEventListener('mousemove', () => setActive(i));
            optionsEl.appendChild(li);
        });
        optionsEl.hidden = false;
        input.setAttribute('aria-expanded', 'true');
        setActive(activeIndex);
    }
    function setActive(i) {
        activeIndex = i;
        [...optionsEl.querySelectorAll('.option')].forEach((el, idx) => {
            const on = idx === i;
            el.classList.toggle('active', on);
            el.setAttribute('aria-selected', on);
            if (on) { el.scrollIntoView({ block: 'nearest' }); input.setAttribute('aria-activedescendant', el.id); }
        });
    }
    function closeOptions() { optionsEl.hidden = true; input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant'); }
    input.addEventListener('input', () => { renderOptions(); easterEgg(input.value); });
    input.addEventListener('focus', () => { if (input.value.trim()) renderOptions(); });
    input.addEventListener('blur', closeOptions);
    input.addEventListener('keydown', (e) => {
        const open = !optionsEl.hidden && matches.length;
        if (e.key === 'ArrowDown' && open) { e.preventDefault(); setActive((activeIndex + 1) % matches.length); }
        else if (e.key === 'ArrowUp' && open) { e.preventDefault(); setActive((activeIndex - 1 + matches.length) % matches.length); }
        else if (e.key === 'Enter' || (e.key === 'Tab' && open)) {
            if (open) { e.preventDefault(); submitGuess(matches[Math.max(activeIndex, 0)].g.name); }
            else if (e.key === 'Enter' && input.value.trim()) {
                const s = $('search'); s.classList.remove('shake'); void s.offsetWidth; s.classList.add('shake');
            }
        } else if (e.key === 'Escape') closeOptions();
    });

    // Small, harmless gamedev jokes
    const EGGS = {
        'works on my machine': ['Shipping your machine to every player... done.', 'ok'],
        'runtime fee': ['Charging $0.20 per guess... just kidding. This one is free.', 'warn'],
        'godot': ['Waiting for Godot...', ''],
        'hello world': ['Hello, World!', 'ok'],
        'todo': ['// TODO: finish this game (2019)', 'warn']
    };
    let lastEgg = '';
    function easterEgg(v) {
        const k = v.trim().toLowerCase();
        if (EGGS[k] && k !== lastEgg) { lastEgg = k; log(EGGS[k][0], EGGS[k][1]); }
    }

    // ---------- Compare ----------
    function compareList(a, b) {
        const A = new Set(a), B = new Set(b);
        if (A.size === B.size && [...A].every((x) => B.has(x))) return 'correct';
        return [...A].some((x) => B.has(x)) ? 'partial' : 'incorrect';
    }
    function compare(answerName, guessName) {
        const a = byName(answerName), g = byName(guessName);
        return {
            engine: a.engine === g.engine ? 'correct' : a.family === g.family ? 'partial' : 'incorrect',
            year: a.year === g.year ? 'correct' : 'incorrect',
            yearArrow: a.year > g.year ? 'up' : a.year < g.year ? 'down' : null,
            genre: compareList(a.genre, g.genre),
            view: a.view === g.view ? 'correct' : 'incorrect',
            country: a.country === g.country ? 'correct' : 'incorrect',
            team: a.team === g.team ? 'correct' : 'incorrect',
            price: a.price === g.price ? 'correct' : 'incorrect'
        };
    }
    const display = (g, k) => (Array.isArray(g[k]) ? g[k].join(', ') : String(g[k]));

    // ---------- Guess ----------
    let busy = false;
    function submitGuess(name) {
        if (busy || isOver() || store.today.guesses.includes(name)) return;
        const first = store.today.guesses.length === 0;
        store.today.guesses.push(name);
        const n = store.today.guesses.length;
        const correct = name === ANSWER;
        const s = store.stats;
        if (first) s.played++;
        store.history[PUZZLE] = { guesses: n, won: correct };
        if (correct) {
            s.wins++;
            s.currentStreak = s.lastWinDay === PUZZLE - 1 ? s.currentStreak + 1 : 1;
            s.maxStreak = Math.max(s.maxStreak, s.currentStreak);
            s.lastWinDay = PUZZLE;
            s.totalGuesses += n;
            s.bestSolve = s.bestSolve === null ? n : Math.min(s.bestSolve, n);
            s.dist[n] = (s.dist[n] || 0) + 1;
        }
        saveStore();
        input.value = '';
        closeOptions();
        renderChips(true);
        const delay = addRow(name, true);
        if (correct) {
            busy = true;
            input.disabled = true;
            setTimeout(() => { busy = false; showEnd(true); }, delay + 200);
        } else {
            const r = compare(ANSWER, name);
            const greens = COLUMNS.filter((k) => r[k] === 'correct').length;
            if (greens >= 5) log(`${name}: ${greens}/7 match. So close it hurts.`, 'warn');
            else if (greens === 0) log(`NullReferenceException: ${name} shares nothing with today's game.`, 'err');
            else log(`${name}: ${greens}/7 attributes match.`, greens >= 3 ? 'warn' : '');
            if (n === 10) log('Tip: Year arrows narrow things down fast.', '');
        }
    }

    function addRow(name, animate) {
        $('board').hidden = false;
        $('legend').hidden = false;
        const g = byName(name);
        const r = compare(ANSWER, name);
        const row = document.createElement('div');
        row.className = 'row' + (name === ANSWER ? ' winner' : '');
        const nameCell = document.createElement('div');
        nameCell.className = 'cell-name';
        nameCell.textContent = name;
        row.appendChild(nameCell);
        const cells = COLUMNS.map((k) => {
            const cell = document.createElement('div');
            cell.className = 'cell is-' + r[k];
            if (!animate) cell.classList.add('no-anim', 'flipped');
            if (k === 'year' && r.yearArrow) cell.classList.add(r.yearArrow === 'up' ? 'arrow-up' : 'arrow-down');
            const inner = document.createElement('div');
            inner.className = 'cell-inner';
            const front = document.createElement('div');
            front.className = 'face face-front';
            const back = document.createElement('div');
            back.className = 'face face-back';
            const val = document.createElement('span');
            val.textContent = display(g, k);
            back.appendChild(val);
            inner.append(front, back);
            cell.appendChild(inner);
            row.appendChild(cell);
            return cell;
        });
        rowsEl.prepend(row);
        if (!animate) return 0;
        cells.forEach((c, i) => setTimeout(() => c.classList.add('flipped'), 40 + i * FLIP_STAGGER));
        return 40 + (cells.length - 1) * FLIP_STAGGER + FLIP_TIME;
    }

    function renderChips(animate) {
        $('chip-streak').textContent = store.stats.currentStreak;
        $('chip-best').textContent = store.stats.maxStreak;
        $('chip-guesses').textContent = store.today.guesses.length;
        if (animate) pop($('chip-guesses'));
    }

    function showEnd(fresh) {
        $('play-card').hidden = true;
        const g = byName(ANSWER);
        const n = store.today.guesses.length;
        $('win-name').textContent = `${ANSWER} (${g.engine}, ${g.year})`;
        if (store.today.gaveUp) {
            document.querySelector('#win-card .panel-tab').textContent = 'Process terminated';
            document.querySelector('#win-card .panel-tab').classList.remove('ok');
            $('win-meta').textContent = `Force quit after ${plural(n, 'guess')}. Streak reset.`;
        } else {
            $('win-meta').textContent = `Solved in ${plural(n, 'guess')} · streak ${store.stats.currentStreak}`;
        }
        $('win-card').hidden = false;
        renderChips();
        if (fresh) {
            log(store.today.gaveUp ? `Process exited with code 1. Answer: ${ANSWER}.` : `Build succeeded in ${plural(n, 'guess')}: ${ANSWER}.`, store.today.gaveUp ? 'err' : 'ok');
            setTimeout(openStats, 1200);
        } else {
            log(`Today's build already finished: ${ANSWER}. Come back tomorrow.`, 'ok');
        }
        document.dispatchEvent(new Event('enginedle:end'));
    }

    // ---------- Give up ----------
    $('giveup-btn').addEventListener('click', () => { if (!isOver()) $('giveup-modal').showModal(); });
    $('giveup-no').addEventListener('click', () => $('giveup-modal').close());
    $('giveup-yes').addEventListener('click', () => {
        $('giveup-modal').close();
        if (isOver()) return;
        if (!store.today.guesses.length) store.stats.played++;
        store.today.gaveUp = true;
        store.stats.currentStreak = 0;
        store.history[PUZZLE] = { guesses: store.today.guesses.length, won: false };
        saveStore();
        input.disabled = true;
        showEnd(true);
    });

    // ---------- Stats ----------
    const BUCKETS = [[1, 1], [2, 2], [3, 3], [4, 4], [5, 5], [6, 7], [8, 10], [11, 15], [16, Infinity]];
    const bucketLabel = ([a, b]) => (a === b ? String(a) : b === Infinity ? a + '+' : `${a}-${b}`);
    function renderStats() {
        const s = store.stats;
        $('st-played').textContent = s.played;
        $('st-winpct').textContent = s.played ? Math.round((s.wins / s.played) * 100) : 0;
        $('st-streak').textContent = s.currentStreak;
        $('st-max').textContent = s.maxStreak;
        $('st-avg').textContent = s.wins ? (s.totalGuesses / s.wins).toFixed(1) : '-';
        $('st-bestsolve').textContent = s.bestSolve ? plural(s.bestSolve, 'guess') : '-';
        const cal = $('st-calendar');
        cal.innerHTML = '';
        for (let d = PUZZLE - 13; d <= PUZZLE; d++) {
            const h = store.history[d];
            const el = document.createElement('div');
            el.className = 'cal-day';
            if (h && h.won) { el.classList.add('won'); el.textContent = h.guesses; } else if (h) el.classList.add('started');
            if (d === PUZZLE) el.classList.add('today');
            el.title = `#${d}: ` + (h ? (h.won ? `solved in ${plural(h.guesses, 'guess')}` : 'not solved') : 'not played');
            cal.appendChild(el);
        }
        const counts = BUCKETS.map(([a, b]) => Object.entries(s.dist).reduce((sum, [k, v]) => (k >= a && k <= b ? sum + v : sum), 0));
        const max = Math.max(1, ...counts);
        const todayN = isSolved() ? store.today.guesses.length : null;
        const dist = $('st-dist');
        dist.innerHTML = '';
        BUCKETS.forEach((bk, i) => {
            const row = document.createElement('div');
            row.className = 'dist-row';
            const key = document.createElement('span');
            key.className = 'dist-key';
            key.textContent = bucketLabel(bk);
            const bar = document.createElement('div');
            bar.className = 'dist-bar' + (todayN !== null && todayN >= bk[0] && todayN <= bk[1] ? ' hl' : '');
            bar.style.width = Math.max(8, (counts[i] / max) * 100) + '%';
            bar.textContent = counts[i];
            row.append(key, bar);
            dist.appendChild(row);
        });
    }
    function openStats() { renderStats(); if (!$('stats-modal').open) $('stats-modal').showModal(); }
    document.querySelectorAll('dialog').forEach((d) => d.addEventListener('click', (e) => { if (e.target === d) d.close(); }));
    $('stats-btn').addEventListener('click', openStats);
    $('help-btn').addEventListener('click', () => $('help-modal').showModal());

    // ---------- Share ----------
    function shareText() {
        const emoji = { correct: '🟩', partial: '🟨', incorrect: '🟥' };
        const lines = store.today.guesses.map((name) => {
            const r = compare(ANSWER, name);
            return COLUMNS.map((k) => (k === 'year' && r.yearArrow ? (r.yearArrow === 'up' ? '🔼' : '🔽') : emoji[r[k]])).join('');
        });
        const MAX = 8;
        const shown = lines.length > MAX ? [...lines.slice(0, MAX - 1), `...+${lines.length - (MAX - 1)} more`] : lines;
        const n = store.today.guesses.length;
        const head = store.today.gaveUp
            ? `Enginedle #${PUZZLE}: force quit after ${plural(n, 'guess')} 💀`
            : `Enginedle #${PUZZLE}: build succeeded in ${plural(n, 'guess')} ✅`;
        return [head, '', ...shown, '', location.origin + location.pathname].join('\n');
    }
    $('share-btn').addEventListener('click', async () => {
        if (!isOver()) { toast('Finish today\'s game first.'); return; }
        const text = shareText();
        try {
            if (navigator.share && matchMedia('(pointer: coarse)').matches) { await navigator.share({ text }); return; }
            await navigator.clipboard.writeText(text);
            toast('Result copied to clipboard!');
        } catch { toast('Could not copy. Try again.'); }
    });

    // ---------- Countdown ----------
    function tick() {
        const now = new Date();
        const diff = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1) - now;
        if (diff <= 1000) setTimeout(() => location.reload(), 1500);
        const str = [Math.floor(diff / 3.6e6), Math.floor((diff % 3.6e6) / 6e4), Math.floor((diff % 6e4) / 1000)].map((x) => String(x).padStart(2, '0')).join(':');
        $('countdown').textContent = str;
        $('countdown-modal').textContent = str;
    }
    tick();
    setInterval(tick, 1000);

    // ---------- Boot ----------
    log(`Loaded daily_${String(PUZZLE).padStart(3, '0')}.scene (${GAMES.length} games in the asset database).`);
    store.today.guesses.forEach((g) => addRow(g, false));
    renderChips();
    if (isOver()) { input.disabled = true; showEnd(false); }
    else {
        log(store.today.guesses.length ? `Resuming: ${plural(store.today.guesses.length, 'guess')} so far.` : 'Type a game name to start. Compiles on the first try (it won\'t).');
        if (!store.seenHelp && store.stats.played === 0) {
            store.seenHelp = true;
            saveStore();
            setTimeout(() => { if (!document.querySelector('dialog[open]')) $('help-modal').showModal(); }, 500);
        }
    }
})();
