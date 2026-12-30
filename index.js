/**
 * Name Dealer. Before each reply, code (not the model) draws a few random names and hands them over:
 * "if someone new needs a name, use one of these". A fresh draw every reply and every swipe.
 * Names already in the chat or the name lorebook, and names on the "Never use" list, are skipped.
 *
 * The kinds of names and their lists are edited in the Name Dealer window and saved to
 * data/<user>/user/files/name-dealer-lists.json (pools.js only holds the built-in defaults).
 * A model is called only when you ask it to write names for a kind.
 */
import * as P from './pools.js';

const ID = 'nameDealer';
const PROMPT = 'NAME_DEALER';
const FILE = 'name-dealer-lists.json';
const DEFAULTS = { enabled: true, pool: 'auto', fallback: 'modern', count: 3, depth: 1, banned: '', also: [], mentions: true, mentionDepth: 4, book: '~ Tracker Names', profile: '', ui: { mode: 'float', x: null, y: null, w: 560, h: 760 } };
const ctx = () => SillyTavern.getContext();
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const LOG = '[Name Dealer]';

function cfg() {
    const es = ctx().extensionSettings;
    es[ID] = Object.assign({}, DEFAULTS, es[ID]);
    es[ID].ui = Object.assign({}, DEFAULTS.ui, es[ID].ui);
    return es[ID];
}
const saveCfg = () => ctx().saveSettingsDebounced();

// ------------------------------------------------------------- the lists file
let data = P.defaultData();
let loaded = false;
let saveTimer = null, saving = false, dirty = false;

async function loadData() {
    try {
        const r = await fetch(`/user/files/${FILE}?t=${Date.now()}`, { cache: 'no-store' });
        if (r.ok) {
            data = P.normalize(await r.json());
            loaded = true;
            return;
        }
        if (r.status !== 404) throw new Error(`HTTP ${r.status}`);
    } catch (e) {
        console.warn(LOG, 'lists not read, using the built-in ones for now', e);
        data = P.defaultData();
        loaded = false; // don't overwrite a file we couldn't read
        return;
    }
    // first run: start from the built-in lists, plus the old "Never use these names" setting
    data = P.defaultData();
    const old = P.parseList(cfg().banned).map((x) => x.toLowerCase());
    data.never = [...new Set([...data.never, ...old])];
    loaded = true;
    await writeData();
}

function toBase64(text) {
    const bytes = new TextEncoder().encode(text);
    let s = '';
    for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    return btoa(s);
}
async function writeData() {
    if (!loaded) { toastr.error("Name Dealer couldn't read its lists file, so it won't overwrite it. Refresh the page and try again.", 'Name Dealer'); return; }
    saving = true; dirty = false; showSave();
    try {
        const res = await fetch('/api/files/upload', {
            method: 'POST', headers: ctx().getRequestHeaders(),
            body: JSON.stringify({ name: FILE, data: toBase64(JSON.stringify(data, null, 1)) }),
        });
        if (!res.ok) throw new Error(`SillyTavern wouldn't save the file (${res.status}).`);
    } catch (e) {
        dirty = true;
        console.error(LOG, e);
        toastr.error(esc(e.message), 'Name Dealer: lists not saved');
    } finally { saving = false; showSave(); }
}
function changed() {
    dirty = true; showSave();
    clearTimeout(saveTimer);
    saveTimer = setTimeout(writeData, 700);
}
function showSave() {
    const el = ui.root?.querySelector('.nd-save');
    if (el) el.innerHTML = saving ? '<i class="fa-solid fa-spinner fa-spin"></i> Saving' : dirty ? '<i class="fa-solid fa-pen"></i> Unsaved' : '<i class="fa-solid fa-check"></i> Saved';
}

// ------------------------------------------------------------- picking the kind
const label = (k) => data.categories[k]?.label || k;
const usable = (k) => !!data.categories[k] && P.hasNames(data, k);
function lastTracker() {
    const chat = ctx().chat || [];
    // 2026-12-24: through Scribe when it's there (same shape), else Tracker Enhanced's message.tracker
    for (let i = chat.length - 1; i >= 0; i--) { const t = globalThis.Scribe?.trackerOf ? globalThis.Scribe.trackerOf(chat[i]) : chat[i]?.tracker; if (t && typeof t === 'object' && t.Location) return t; }
    return null;
}
/** The kind this chat uses now, and why. */
function chosenPool() {
    const c = ctx(), s = cfg();
    const own = c.chatMetadata?.[ID]?.pool;
    let p = own && own !== 'default' ? own : s.pool;
    let why = own && own !== 'default' ? 'set for this chat' : 'chosen';
    if (p === 'auto' || !usable(p)) {
        const t = lastTracker();
        const hit = t ? P.poolForScene(data, t.Location, t.Time) : null;
        if (p === 'auto' && hit && usable(hit)) return { key: hit, why: `Auto: ${t.Location}` };
        why = p === 'auto' ? 'Auto had no match' : `"${p}" is missing or empty`;
        p = usable(s.fallback) ? s.fallback : data.order.find(usable);
    }
    return { key: p, why };
}

const MAX_EXTRA = 2;
const chatMeta = () => ctx().chatMetadata?.[ID] || {};
/** Kinds offered alongside the main one: pinned for this chat, pinned for every chat, then ones the recent messages mention. */
function extraPools(main) {
    const out = [], s = cfg();
    const add = (k, why) => { if (k && k !== main && usable(k) && !out.some((x) => x.key === k) && out.length < MAX_EXTRA) out.push({ key: k, why }); };
    for (const k of chatMeta().also || []) add(k, 'pinned for this chat');
    for (const k of s.also || []) add(k, 'pinned for every chat');
    if (s.mentions) {
        const chat = ctx().chat || [];
        const text = chat.filter((m) => !m.is_system).slice(-Math.max(1, Number(s.mentionDepth) || 4)).map((m) => m.mes || '').join('\n');
        for (const k of P.poolsMentioned(data, text)) add(k, 'mentioned in recent messages');
    }
    return out;
}

let bookWords = new Set();
async function readBook() {
    const c = ctx(), name = cfg().book;
    const out = new Set();
    try {
        if (name && c.getWorldInfoNames().includes(name)) {
            for (const e of Object.values((await c.loadWorldInfo(name))?.entries || {})) {
                for (const k of [e.comment, ...(e.key || [])]) for (const x of String(k || '').toLowerCase().split(/\s+/)) if (x.length > 1) out.add(x);
            }
        }
    } catch (e) { console.warn(LOG, 'name lorebook not read', e); }
    bookWords = out;
}
/** Every capitalized word in the chat, plus the lorebook's names. */
function taken() {
    const out = new Set(bookWords);
    for (const m of ctx().chat || []) for (const x of String(m.mes || '').match(/\p{Lu}[\p{L}'-]+/gu) || []) out.add(x.toLowerCase());
    return out;
}
const perReply = () => Math.min(8, Math.max(1, Number(cfg().count) || 3));
const draw = (key) => (key ? P.deal(data, key, perReply(), taken()) : { f: [], m: [] });

/** @param {{key:string, f:string[], m:string[]}[]} sets  the main kind first */
function promptText(sets) {
    sets = sets.filter((d) => d.f.length || d.m.length);
    if (!sets.length) return '';
    const tail = "This isn't a cue to add people, and established characters keep their names.";
    if (sets.length === 1) {
        const d = sets[0];
        return `[New names: if this reply names someone new, take the name from this list (first name alone is fine); don't invent one. Women: ${d.f.join(', ')}. Men: ${d.m.join(', ')}. Anyone else: either list. ${tail}]`;
    }
    const lines = sets.map((d) => `${label(d.key)}: women ${d.f.join(', ') || '(none)'}; men ${d.m.join(', ') || '(none)'}.`);
    return `[New names: if this reply names someone new, take the name from the list that fits where that person is from (first name alone is fine); don't invent one, whatever their origin.\n${lines.join('\n')}\nAnyone else: any list. ${tail}]`;
}
/** Draws the main kind and the extras, without dealing the same name twice. */
function drawAll() {
    const main = chosenPool().key;
    const keys = [main, ...extraPools(main).map((x) => x.key)].filter(Boolean);
    const t = taken(), sets = [];
    for (const k of keys) {
        const d = P.deal(data, k, perReply(), t);
        for (const n of [...d.f, ...d.m]) for (const w of n.toLowerCase().split(/\s+/)) t.add(w);
        sets.push({ key: k, ...d });
    }
    return sets;
}
const setPrompt = (text) => ctx().setExtensionPrompt(PROMPT, text, 1, Number(cfg().depth) || 0, false, 0);

async function onStart(type, _opts, dryRun) {
    if (dryRun) return;
    if (!cfg().enabled || type === 'quiet' || type === 'impersonate') return setPrompt('');
    await readBook();
    setPrompt(promptText(drawAll()));
}

// ------------------------------------------------------------- window
const icon = (n, extra = '') => `<i class="fa-solid ${n} ${extra}" aria-hidden="true"></i>`;
const btn = (act, ic, text, cls = '', attrs = '') => `<button type="button" class="nd-btn ${cls}" data-act="${act}" ${attrs}>${icon(ic)}<span>${text}</span></button>`;
const isPhone = () => window.matchMedia?.('(max-width: 760px)').matches;
const ui = { root: null, page: 'kind', key: '', tryOut: null, gen: null, busy: false, genCount: 30 };
const kindOptions = (sel, first) => first + data.order.map((k) => `<option value="${esc(k)}" ${k === sel ? 'selected' : ''}>${esc(label(k))}${usable(k) ? '' : ' (empty)'}</option>`).join('');
const fmt = (n) => (n >= 10000 ? `${Math.round(n / 1000).toLocaleString()}k` : n.toLocaleString());

async function openWindow(key = '') {
    if (!ui.root) build();
    if (key && data.categories[key]) { ui.key = key; ui.page = 'kind'; }
    if (!data.categories[ui.key]) ui.key = chosenPool().key || data.order[0];
    ui.root.hidden = false;
    applyMode();
    render();
}
const closeWindow = () => { if (ui.root) ui.root.hidden = true; };
const isOpen = () => !!ui.root && !ui.root.hidden;

function build() {
    const r = document.createElement('div');
    r.className = 'nd-ws';
    r.hidden = true;
    r.setAttribute('role', 'dialog');
    r.setAttribute('aria-label', 'Name Dealer');
    document.body.append(r);
    ui.root = r;
    const guard = (fn) => (e) => Promise.resolve(fn(e)).catch((err) => { console.error(LOG, err); toastr.error(esc(err?.cause?.message || err?.message || err), 'Name Dealer'); });
    r.addEventListener('click', guard(onClick));
    r.addEventListener('change', guard(onChange));
    r.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); closeWindow(); } });
    r.addEventListener('pointerdown', (e) => {
        if (cfg().ui.mode !== 'float' || isPhone()) return;
        const bar = e.target.closest('.nd-top');
        if (!bar || e.target.closest('button, input, select, a, label')) return;
        const start = { x: e.clientX, y: e.clientY, left: r.offsetLeft, top: r.offsetTop };
        bar.setPointerCapture(e.pointerId);
        const move = (ev) => {
            r.style.left = `${Math.max(0, Math.min(window.innerWidth - 120, start.left + ev.clientX - start.x))}px`;
            r.style.top = `${Math.max(0, Math.min(window.innerHeight - 60, start.top + ev.clientY - start.y))}px`;
        };
        const up = () => { bar.removeEventListener('pointermove', move); bar.removeEventListener('pointerup', up); cfg().ui.x = r.offsetLeft; cfg().ui.y = r.offsetTop; saveCfg(); };
        bar.addEventListener('pointermove', move); bar.addEventListener('pointerup', up);
    });
    let t = null;
    new ResizeObserver(() => {
        if (cfg().ui.mode !== 'float' || isPhone() || r.hidden) return;
        clearTimeout(t);
        t = setTimeout(() => { cfg().ui.w = r.offsetWidth; cfg().ui.h = r.offsetHeight; saveCfg(); }, 300);
    }).observe(r);
    let wasPhone = isPhone();
    window.addEventListener('resize', () => {
        if (!isOpen()) return;
        applyMode();
        if (isPhone() !== wasPhone) { wasPhone = isPhone(); render(); }
    });
}

function applyMode() {
    const r = ui.root, u = cfg().ui, float = u.mode === 'float';
    r.classList.toggle('is-float', float);
    r.classList.toggle('is-full', !float);
    if (float && !isPhone()) {
        const w = Math.max(380, Math.min(window.innerWidth - 20, Number(u.w) || 560));
        const h = Math.max(380, Math.min(window.innerHeight - 20, Number(u.h) || 760));
        const x = Number.isFinite(u.x) ? u.x : window.innerWidth - w - 24;
        const y = Number.isFinite(u.y) ? u.y : 50;
        Object.assign(r.style, { width: `${w}px`, height: `${h}px`, left: `${Math.max(0, Math.min(window.innerWidth - 120, x))}px`, top: `${Math.max(0, Math.min(window.innerHeight - 60, y))}px` });
    } else Object.assign(r.style, { width: '', height: '', left: '', top: '' });
}

function render() {
    const r = ui.root;
    if (!r || r.hidden) return;
    const float = cfg().ui.mode === 'float';
    const compact = float || isPhone();
    r.classList.toggle('is-compact', compact);
    const scroll = r.querySelector('.nd-main')?.scrollTop ?? 0;
    const now = chosenPool();
    const c = data.categories[ui.key];
    const row = (k) => {
        const x = data.categories[k], n = P.countNames(data, k);
        return `<button type="button" class="nd-row ${ui.page === 'kind' && k === ui.key ? 'is-current' : ''}" data-act="pick" data-key="${esc(k)}" title="${esc(x.label)}">${icon(x.mix.length ? 'fa-layer-group' : 'fa-tag')}<span class="nd-grow nd-row-label">${esc(x.label)}</span>${k === now.key ? `<span class="nd-dot" title="In use now">${icon('fa-circle')}</span>` : ''}<small>${usable(k) ? fmt(Math.max(n.f, n.m)) : 'empty'}</small></button>`;
    };
    const s = cfg(), chatPool = ctx().chatMetadata?.[ID]?.pool || 'default';
    const navOpt = (k) => { const n = P.countNames(data, k); return `<option value="${esc(k)}" ${ui.page === 'kind' && k === ui.key ? 'selected' : ''}>${esc(label(k))}${k === now.key ? '  ●' : ''}  (${usable(k) ? fmt(Math.max(n.f, n.m)) : 'empty'})</option>`; };
    const side = compact ? `
        <nav class="nd-navbar" aria-label="Kinds of names">
            <select class="nd-input nd-grow" data-nav="1" aria-label="Kind of names">
                ${ui.page === 'kind' ? '' : `<option value="" selected>${ui.page === 'never' ? 'Never use' : 'Settings'}</option>`}
                ${data.order.map(navOpt).join('')}
            </select>
            <button type="button" class="nd-icon-btn" data-act="new" title="New kind">${icon('fa-plus')}</button>
            <button type="button" class="nd-icon-btn ${ui.page === 'never' ? 'is-on' : ''}" data-act="page-never" title="Never use">${icon('fa-ban')}</button>
            <button type="button" class="nd-icon-btn ${ui.page === 'settings' ? 'is-on' : ''}" data-act="page-settings" title="Settings">${icon('fa-sliders')}</button>
        </nav>` : `
        <nav class="nd-side" aria-label="Kinds of names">
            ${float ? '' : `<div class="nd-side-card">
                <label class="nd-field"><span>New names come from</span><select class="nd-input" data-set="pool">${kindOptions(s.pool, `<option value="auto" ${s.pool === 'auto' ? 'selected' : ''}>Auto (from the tracker's location)</option>`)}</select></label>
                <label class="nd-field"><span>This chat</span><select class="nd-input" data-set="chat" ${ctx().getCurrentChatId() ? '' : 'disabled'}>${kindOptions(chatPool, `<option value="default" ${chatPool === 'default' ? 'selected' : ''}>Same as above</option><option value="auto" ${chatPool === 'auto' ? 'selected' : ''}>Auto</option>`)}</select></label>
                ${alsoBox('chat')}
                ${nowLine(now)}
            </div>`}
            <h4 class="nd-section">Kinds of names</h4>
            ${data.order.map(row).join('')}
            <button type="button" class="nd-row" data-act="new" title="New kind">${icon('fa-plus')}<span class="nd-grow nd-row-label">New kind</span></button>
            ${float ? '' : '<div class="nd-divider"></div>'}
            <button type="button" class="nd-row ${ui.page === 'never' ? 'is-current' : ''}" data-act="page-never" title="Never use">${icon('fa-ban')}<span class="nd-grow nd-row-label">Never use</span><small>${data.never.length}</small></button>
            <button type="button" class="nd-row ${ui.page === 'settings' ? 'is-current' : ''}" data-act="page-settings" title="Settings">${icon('fa-sliders')}<span class="nd-grow nd-row-label">Settings</span></button>
        </nav>`;
    const title = ui.page === 'never' ? 'Never use' : ui.page === 'settings' ? 'Settings' : (c?.label || '');
    const pane = ui.page === 'never' ? paneNever() : ui.page === 'settings' ? paneSettings() : c ? paneKind(ui.key, c) : '';
    r.innerHTML = `
        <header class="nd-top" ${float ? 'title="Drag to move"' : ''}>
            ${float ? `<span class="nd-grip">${icon('fa-grip-vertical')}</span>` : `<button type="button" class="nd-icon-btn" data-act="close" aria-label="Back" title="Back">${icon('fa-arrow-left')}</button>`}
            <div class="nd-brand"><span class="nd-kicker">${icon('fa-dice')} Name Dealer</span><span class="nd-brand-title">Kinds of names</span></div>
            <span class="nd-pill nd-save"></span>
            <span class="nd-grow"></span>
            ${float ? `<button type="button" class="nd-icon-btn nd-small" data-act="mode-full" title="Expand to full screen">${icon('fa-maximize')}</button>
                <button type="button" class="nd-icon-btn nd-small" data-act="close" title="Close">${icon('fa-xmark')}</button>`
        : `<button type="button" class="nd-btn" data-act="mode-float" title="Pull it out into a window beside the chat">${icon('fa-up-right-from-square')}<span>Pull out</span></button>`}
        </header>
        <div class="nd-body">${side}
            <main class="nd-main">
                ${compact ? `<div class="nd-float-pick">
                    <label class="nd-field"><span>New names come from</span><select class="nd-input" data-set="pool">${kindOptions(s.pool, `<option value="auto" ${s.pool === 'auto' ? 'selected' : ''}>Auto (from the tracker)</option>`)}</select></label>
                    <label class="nd-field"><span>This chat</span><select class="nd-input" data-set="chat" ${ctx().getCurrentChatId() ? '' : 'disabled'}>${kindOptions(chatPool, `<option value="default" ${chatPool === 'default' ? 'selected' : ''}>Same</option><option value="auto" ${chatPool === 'auto' ? 'selected' : ''}>Auto</option>`)}</select></label>
                    <div class="nd-span">${alsoBox('chat')}${nowLine(now)}</div>
                </div>` : ''}
                <div class="nd-head">
                    <span class="nd-crumb">Name Dealer ${icon('fa-chevron-right')} ${ui.page === 'kind' ? (c?.mix.length ? 'Mix' : 'Kind') : 'Lists'}</span>
                    <h2 class="nd-title">${esc(title)}</h2>
                </div>
                <div class="nd-pane">${pane}</div>
            </main>
        </div>`;
    showSave();
    const main = r.querySelector('.nd-main');
    if (main) main.scrollTop = scroll;
}

/** "Also offer" chips with a picker; scope 'chat' (this chat) or 'all' (every chat). */
function alsoBox(scope) {
    const list = scope === 'chat' ? (chatMeta().also || []) : (cfg().also || []);
    const off = scope === 'chat' && !ctx().getCurrentChatId();
    return `<div class="nd-field nd-also"><span>Also offer${scope === 'chat' ? ' in this chat' : ' in every chat'}</span>
        <div class="nd-chip-row">${list.filter((k) => data.categories[k]).map((k) => `<span class="nd-chip">${esc(label(k))}<button type="button" class="nd-chip-x" data-act="also-del" data-scope="${scope}" data-key="${esc(k)}" title="Stop offering" aria-label="Stop offering">×</button></span>`).join('')}
        <select class="nd-input nd-also-add" data-also-add="${scope}" ${off ? 'disabled' : ''}><option value="">+ Add a kind</option>${data.order.filter((k) => !list.includes(k) && usable(k)).map((k) => `<option value="${esc(k)}">${esc(label(k))}</option>`).join('')}</select></div></div>`;
}
function nowLine(now) {
    const extra = extraPools(now.key);
    return `<div class="nd-now">${icon('fa-circle-play')} Now: <b>${esc(label(now.key))}</b> <small>${esc(now.why)}</small>${extra.map((x) => `<br>${icon('fa-plus')} <b>${esc(label(x.key))}</b> <small>${esc(x.why)}</small>`).join('')}</div>`;
}

const listBox = (k, f, title, hint, rows = 4) => {
    const list = data.categories[k][f];
    return `<label class="nd-field"><span>${title} <small class="nd-count" data-count="${f}">${list.length}</small></span>
        <textarea class="nd-input nd-list" rows="${rows}" data-list="${f}" placeholder="${esc(hint)}">${esc(list.join(', '))}</textarea></label>`;
};
const pct = (f, v, text) => `<label class="nd-field nd-num"><span>${text}</span><span class="nd-inline"><input class="nd-input" type="number" min="0" max="100" data-num="${f}" value="${esc(v)}"><small>%</small></span></label>`;

function paneKind(k, c) {
    const n = P.countNames(data, k), builtIn = P.BUILT_IN.includes(k);
    const mix = c.mix.length > 0;
    const inMixes = data.order.filter((o) => data.categories[o].mix.some((m) => m.key === k)).map(label);
    const tryBox = `<section class="nd-box">
        <h4>${icon('fa-dice')} Try it</h4>
        <div class="nd-card-actions">${btn('try', 'fa-dice', 'Deal some names', 'nd-primary')}${btn('use', 'fa-check', 'Use for new names', cfg().pool === k ? 'is-on' : '')}</div>
        ${ui.tryOut && ui.tryOut.key === k ? `<div class="nd-out"><div><b>Women</b> ${esc(ui.tryOut.f.join(', ') || '(none)')}</div><div><b>Men</b> ${esc(ui.tryOut.m.join(', ') || '(none)')}</div></div>` : ''}
        <p class="nd-hint">${usable(k) ? `About ${fmt(n.f)} possible women's names and ${fmt(n.m)} men's, before skipping names already in the chat.` : 'This kind has no names yet.'}</p>
    </section>`;
    const about = `<section class="nd-box">
        <h4>${icon('fa-pen')} About this kind</h4>
        <label class="nd-field"><span>Name</span><input class="nd-input" data-cat="label" value="${esc(c.label)}"></label>
        <label class="nd-field"><span>Description <small>what a model is told when it writes names for this kind</small></span><textarea class="nd-input" rows="3" data-cat="description" placeholder="E.g. Vanir: Norse at the root, leaning Irish and druidic. Soft, nature-bound names; old Gaelic sounds alongside Norse.">${esc(c.description)}</textarea></label>
        <label class="nd-field"><span>Auto picks it for <small>places, or a year range like 1800-1909; !phrase to ignore a phrase</small></span><input class="nd-input" data-cat="auto" value="${esc(c.auto)}" placeholder="Vanaheim, Vanir"></label>
        <div class="nd-card-actions">${btn('up', 'fa-arrow-up', 'Move up', 'nd-sm', data.order[0] === k ? 'disabled' : '')}${btn('down', 'fa-arrow-down', 'Move down', 'nd-sm', data.order[data.order.length - 1] === k ? 'disabled' : '')}<small>Auto checks kinds from the top of the list and takes the first match.</small></div>
        <div class="nd-card-actions"><small>${mix ? 'A mix draws from other kinds.' : 'Has its own name lists.'}</small>${btn('toggle-mix', mix ? 'fa-tag' : 'fa-layer-group', mix ? 'Give it its own lists' : 'Make it a mix of other kinds', 'nd-sm')}</div>
    </section>`;
    const mixBox = `<section class="nd-box">
        <h4>${icon('fa-layer-group')} Mix of</h4>
        <p class="nd-hint">Each new name comes from one of these, picked by weight. A weight of 40 next to 10 comes up four times as often.</p>
        ${c.mix.map((m, i) => `<div class="nd-mixrow">
            <select class="nd-input" data-mix-key="${i}">${data.order.filter((o) => o !== k).map((o) => `<option value="${esc(o)}" ${o === m.key ? 'selected' : ''}>${esc(label(o))}</option>`).join('')}</select>
            <input class="nd-input" type="number" min="0" max="1000" data-mix-weight="${i}" value="${esc(m.weight)}" title="Weight">
            <button type="button" class="nd-icon-btn nd-small" data-act="mix-del" data-i="${i}" title="Remove">${icon('fa-xmark')}</button></div>`).join('')}
        <div class="nd-card-actions">${btn('mix-add', 'fa-plus', 'Add a kind', 'nd-sm')}</div>
    </section>`;
    const g = ui.gen && ui.gen.key === k ? ui.gen : null;
    const genBox = `<section class="nd-box">
        <h4>${icon('fa-wand-magic-sparkles')} Write names with a model</h4>
        <p class="nd-hint">A model reads the description above and writes new names for this kind. You see them before they're added. This is the only time Name Dealer calls a model.</p>
        <div class="nd-inline">
            <label class="nd-field nd-num"><span>Names per list</span><input class="nd-input" type="number" min="5" max="100" data-gen-count="1" value="${esc(ui.genCount)}"></label>
            <label class="nd-field nd-grow"><span>Model</span><select class="nd-input" data-set="profile"><option value="">The one selected now</option>${(ctx().extensionSettings.connectionManager?.profiles || []).map((p) => `<option value="${esc(p.id)}" ${p.id === cfg().profile ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}</select></label>
        </div>
        <div class="nd-card-actions">${ui.busy ? `<button type="button" class="nd-btn nd-primary" disabled>${icon('fa-spinner', 'fa-spin')}<span>Writing names…</span></button>` : btn('gen', 'fa-wand-magic-sparkles', 'Write names', 'nd-primary')}</div>
        ${g ? `<div class="nd-gen">
            ${['women', 'men', 'surnames', 'epithets'].filter((f) => g.names[f].length).map((f) => `<div><b>${{ women: "Women's names", men: "Men's names", surnames: 'Surnames', epithets: 'Bynames' }[f]}</b> <small>${g.names[f].length} new</small><p>${esc(g.names[f].join(', '))}</p></div>`).join('')}
            ${g.skipped ? `<small>${g.skipped} left out: already in the lists or on the Never use list.</small>` : ''}
            <div class="nd-card-actions">${btn('gen-add', 'fa-plus', 'Add to the lists', 'nd-primary')}${btn('gen-replace', 'fa-arrows-rotate', 'Replace the lists')}${btn('gen-drop', 'fa-xmark', 'Discard')}</div>
        </div>` : ''}
    </section>`;
    const lists = `<section class="nd-box">
        <h4>${icon('fa-list')} Names</h4>
        <p class="nd-hint">Separate names with commas or new lines. Changes save when you click outside the box.</p>
        ${listBox(k, 'women', "Women's names", 'Astrid, Brenna, …', 4)}
        ${listBox(k, 'men', "Men's names", 'Cormac, Eirik, …', 4)}
        ${listBox(k, 'either', 'Names for anyone', 'Used for both women and men', 2)}
        ${listBox(k, 'surnames', 'Surnames', 'Leave empty for given names only', 3)}
    </section>
    <details class="nd-box nd-more" ${c.patronymicChance || c.epithetChance || c.patternChance || c.order === 'surname' || c.surnameChance < 100 ? 'open' : ''}>
        <summary><h4>${icon('fa-gears')} How names are put together</h4></summary>
        <div class="nd-grid">
            <label class="nd-field"><span>Surname goes</span><select class="nd-input" data-cat="order"><option value="given" ${c.order === 'given' ? 'selected' : ''}>After the given name</option><option value="surname" ${c.order === 'surname' ? 'selected' : ''}>Before it (Chinese, Hungarian…)</option></select></label>
            ${pct('surnameChance', c.surnameChance, 'Names with a surname')}
            ${pct('patronymicChance', c.patronymicChance, "Father's name instead")}
            <label class="nd-field"><span>Son / daughter ending</span><span class="nd-inline"><input class="nd-input" data-cat="sonSuffix" value="${esc(c.sonSuffix)}"><input class="nd-input" data-cat="daughterSuffix" value="${esc(c.daughterSuffix)}"></span></label>
            ${pct('epithetChance', c.epithetChance, 'Byname instead')}
            ${pct('patternChance', c.patternChance, 'Pattern instead')}
            <label class="nd-field"><span>Pattern <small>{L} a letter, {N} a digit</small></span><input class="nd-input" data-cat="pattern" value="${esc(c.pattern)}" placeholder="Hunter {L}-{NN}"></label>
        </div>
        ${listBox(k, 'epithets', 'Bynames', 'the Quiet, Iron-hand, …', 2)}
        <p class="nd-hint">Father's names come from the men's list ("Sigrun" + "Bjorn" → "Sigrun Bjornsdottir"). Chances are checked in order: pattern, father's name, byname, then surname.</p>
    </details>`;
    const danger = `<section class="nd-box nd-quiet">
        <div class="nd-card-actions">
            ${builtIn ? btn('restore', 'fa-rotate-left', 'Restore built-in lists', 'nd-sm') : ''}
            ${btn('delete', 'fa-trash-can', 'Delete this kind', 'nd-sm')}
        </div>
        ${inMixes.length ? `<p class="nd-hint">Part of: ${esc(inMixes.join(', '))}.</p>` : ''}
    </section>`;
    return tryBox + about + (mix ? mixBox : genBox + lists) + danger;
}

function paneNever() {
    return `<section class="nd-box">
        <p class="nd-hint">Names and name parts that are never dealt, whatever the kind: the names models overuse, plus any you're tired of. Matching ignores capitals, and a word matches anywhere in a name ("chen" blocks "Chen Wei").</p>
        <label class="nd-field"><span>Never use <small class="nd-count" data-count="never">${data.never.length}</small></span><textarea class="nd-input nd-list" rows="10" data-never="1">${esc(data.never.join(', '))}</textarea></label>
        <div class="nd-card-actions">${btn('never-restore', 'fa-rotate-left', 'Add back the built-in list', 'nd-sm')}</div>
    </section>`;
}

function paneSettings() {
    const s = cfg();
    const books = ctx().getWorldInfoNames();
    return `<section class="nd-box">
        <label class="nd-toggle ${s.enabled ? 'is-on' : ''}"><input type="checkbox" data-set="enabled" ${s.enabled ? 'checked' : ''}>${icon('fa-power-off')} Deal names before each reply</label>
        <label class="nd-field nd-num"><span>Names per reply, of each gender</span><input class="nd-input" type="number" min="1" max="8" data-set="count" value="${esc(s.count)}"></label>
        <label class="nd-field nd-num"><span>Distance from the end of the prompt</span><input class="nd-input" type="number" min="0" max="50" data-set="depth" value="${esc(s.depth)}"></label>
        <p class="nd-hint">How many messages from the end the name list goes in. 0 is the very last thing the model reads; 1 sits just above the latest message; a bigger number puts it further back, so it's there when a stranger needs a name but doesn't press the model to bring one in.</p>
        <label class="nd-toggle ${s.mentions ? 'is-on' : ''}"><input type="checkbox" data-set="mentions" ${s.mentions ? 'checked' : ''}>${icon('fa-comment-dots')} Also offer kinds the recent messages mention</label>
        <p class="nd-hint">When the last few messages name a place from a kind's Auto keywords (Asgard, Vanaheim, London…), that kind's names are offered alongside the scene's, so someone from Asgard gets an Asgardian name even in a Brooklyn kitchen. Up to ${MAX_EXTRA} extra kinds; pinned ones come first.</p>
        <label class="nd-field nd-num"><span>Messages to read</span><input class="nd-input" type="number" min="1" max="20" data-set="mentionDepth" value="${esc(s.mentionDepth)}"></label>
        ${alsoBox('all')}
        <label class="nd-field"><span>When Auto can't tell</span><select class="nd-input" data-set="fallback">${kindOptions(s.fallback, '')}</select></label>
        <label class="nd-field"><span>Name lorebook <small>names in it are never dealt</small></span><select class="nd-input" data-set="book"><option value="">None</option>${books.map((b) => `<option value="${esc(b)}" ${b === s.book ? 'selected' : ''}>${esc(b)}</option>`).join('')}</select></label>
    </section>
    <section class="nd-box">
        <h4>${icon('fa-folder-open')} Where the lists are kept</h4>
        <p class="nd-hint"><code>data/&lt;your user&gt;/user/files/${FILE}</code>, a JSON file you can back up or copy to another SillyTavern. Updating Name Dealer doesn't touch it. The built-in lists in <code>pools.js</code> are only used for "Restore built-in lists".</p>
        <div class="nd-card-actions">${btn('export', 'fa-download', 'Download a copy', 'nd-sm')}${btn('import', 'fa-upload', 'Load a copy', 'nd-sm')}${btn('reset-all', 'fa-rotate-left', 'Start over from the built-in lists', 'nd-sm')}</div>
    </section>`;
}

function updateCount(el, n) {
    const span = el.closest('.nd-field')?.querySelector('.nd-count');
    if (span) span.textContent = n;
}

async function onChange(e) {
    const t = e.target, s = cfg();
    const c = data.categories[ui.key];
    if (t.dataset.set) {
        const k = t.dataset.set;
        if (k === 'chat') {
            const x = ctx();
            if (!x.getCurrentChatId()) return;
            x.chatMetadata[ID] = { ...chatMeta(), pool: t.value };
            x.saveMetadataDebounced();
        } else if (k === 'enabled') { s.enabled = t.checked; if (!t.checked) setPrompt(''); }
        else if (k === 'mentions') s.mentions = t.checked;
        else if (k === 'mentionDepth') s.mentionDepth = Math.min(20, Math.max(1, Number(t.value) || 4));
        else if (k === 'count') s.count = Math.min(8, Math.max(1, Number(t.value) || 3));
        else if (k === 'depth') s.depth = Math.min(50, Math.max(0, Math.round(Number(t.value)) || 0));
        else s[k] = t.value;
        saveCfg(); syncDrawer();
        if (k !== 'profile') render();
        return;
    }
    if (t.dataset.alsoAdd !== undefined && t.dataset.alsoAdd !== '') {
        if (!t.value) return;
        if (t.dataset.alsoAdd === 'chat') {
            const x = ctx();
            if (!x.getCurrentChatId()) return;
            x.chatMetadata[ID] = { ...chatMeta(), also: [...new Set([...(chatMeta().also || []), t.value])] };
            x.saveMetadataDebounced();
        } else { cfg().also = [...new Set([...(cfg().also || []), t.value])]; saveCfg(); }
        return render();
    }
    if (t.dataset.nav) { if (t.value) { ui.key = t.value; ui.page = 'kind'; ui.tryOut = null; render(); } return; }
    if (t.dataset.genCount) { ui.genCount = Math.min(100, Math.max(5, Number(t.value) || 30)); return; }
    if (t.dataset.never) { data.never = P.parseList(t.value).map((x) => x.toLowerCase()); t.value = data.never.join(', '); updateCount(t, data.never.length); changed(); return; }
    if (!c) return;
    if (t.dataset.list) {
        c[t.dataset.list] = P.parseList(t.value);
        t.value = c[t.dataset.list].join(', ');
        updateCount(t, c[t.dataset.list].length);
        changed(); refreshSide();
        return;
    }
    if (t.dataset.cat) {
        const f = t.dataset.cat;
        c[f] = f === 'label' ? (t.value.trim() || 'Untitled') : t.value;
        changed();
        if (f === 'label' || f === 'order') render();
        return;
    }
    if (t.dataset.num) { c[t.dataset.num] = Math.max(0, Math.min(100, Number(t.value) || 0)); changed(); refreshSide(); return; }
    if (t.dataset.mixKey) { c.mix[Number(t.dataset.mixKey)].key = t.value; changed(); render(); return; }
    if (t.dataset.mixWeight) { c.mix[Number(t.dataset.mixWeight)].weight = Math.max(0, Number(t.value) || 0); changed(); refreshSide(); }
}
/** Re-renders the sidebar counts without touching the editor (so focus isn't lost). */
function refreshSide() {
    const r = ui.root;
    for (const b of r.querySelectorAll('.nd-row[data-key]')) {
        const k = b.dataset.key, n = P.countNames(data, k);
        const sm = b.querySelector('small');
        if (sm) sm.textContent = usable(k) ? fmt(Math.max(n.f, n.m)) : 'empty';
    }
}

async function onClick(e) {
    const b = e.target.closest('[data-act]');
    if (!b || b.disabled) return;
    const act = b.dataset.act;
    const k = ui.key, c = data.categories[k];
    const confirm = (msg) => ctx().callGenericPopup(msg, ctx().POPUP_TYPE.CONFIRM);
    switch (act) {
        case 'close': return closeWindow();
        case 'mode-full': cfg().ui.mode = 'full'; saveCfg(); applyMode(); return render();
        case 'mode-float': cfg().ui.mode = 'float'; saveCfg(); applyMode(); return render();
        case 'pick': ui.key = b.dataset.key; ui.page = 'kind'; ui.tryOut = null; return render();
        case 'page-never': ui.page = 'never'; return render();
        case 'page-settings': ui.page = 'settings'; return render();
        case 'new': {
            const key = P.newKey('new kind', Object.keys(data.categories));
            data.categories[key] = P.EMPTY();
            data.order.unshift(key); // at the top, so Auto checks it before the broader built-in kinds
            ui.key = key; ui.page = 'kind'; changed(); render();
            ui.root.querySelector('[data-cat="label"]')?.select();
            return;
        }
        case 'up': case 'down': {
            const i = data.order.indexOf(k), j = act === 'up' ? i - 1 : i + 1;
            if (i < 0 || j < 0 || j >= data.order.length) return;
            [data.order[i], data.order[j]] = [data.order[j], data.order[i]];
            changed(); return render();
        }
        case 'also-del': {
            const key = b.dataset.key;
            if (b.dataset.scope === 'chat') {
                const x = ctx();
                x.chatMetadata[ID] = { ...chatMeta(), also: (chatMeta().also || []).filter((y) => y !== key) };
                x.saveMetadataDebounced();
            } else { cfg().also = (cfg().also || []).filter((y) => y !== key); saveCfg(); }
            return render();
        }
        case 'try': await readBook(); ui.tryOut = { key: k, ...draw(k) }; return render();
        case 'use': cfg().pool = k; saveCfg(); syncDrawer(); toastr.success(`New names now come from ${esc(c.label)}.`, 'Name Dealer'); return render();
        case 'toggle-mix':
            if (c.mix.length) c.mix = [];
            else c.mix = [{ key: data.order.find((o) => o !== k && usable(o)) || data.order[0], weight: 50 }];
            changed(); return render();
        case 'mix-add': c.mix.push({ key: data.order.find((o) => o !== k && !c.mix.some((m) => m.key === o)) || data.order[0], weight: 10 }); changed(); return render();
        case 'mix-del': c.mix.splice(Number(b.dataset.i), 1); changed(); return render();
        case 'restore': {
            if (!(await confirm(`Put the built-in lists and settings back for "${esc(c.label)}"? Names you added to it are removed.`))) return;
            data.categories[k] = P.defaultData().categories[k];
            changed(); return render();
        }
        case 'delete': {
            if (!(await confirm(`Delete "${esc(c.label)}" and its ${c.women.length + c.men.length + c.either.length + c.surnames.length} names?`))) return;
            delete data.categories[k];
            data.order = data.order.filter((o) => o !== k);
            for (const o of Object.values(data.categories)) o.mix = o.mix.filter((m) => m.key !== k);
            const s = cfg();
            if (s.pool === k) s.pool = 'auto';
            s.also = (s.also || []).filter((y) => y !== k);
            if (s.fallback === k) s.fallback = data.order.find(usable) || '';
            saveCfg(); syncDrawer();
            ui.key = data.order[0]; changed(); return render();
        }
        case 'gen': return generate(k);
        case 'gen-add': case 'gen-replace': {
            const g = ui.gen;
            if (!g || g.key !== k) return;
            for (const f of ['women', 'men', 'surnames', 'epithets']) {
                if (!g.names[f].length) continue;
                c[f] = act === 'gen-replace' ? g.names[f] : P.parseList([...c[f], ...g.names[f]].join('\n'));
            }
            ui.gen = null; changed(); return render();
        }
        case 'gen-drop': ui.gen = null; return render();
        case 'never-restore': data.never = [...new Set([...data.never, ...P.OVERUSED])]; changed(); return render();
        case 'export': {
            const a = document.createElement('a');
            a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' }));
            a.download = FILE; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
            return;
        }
        case 'import': {
            const inp = Object.assign(document.createElement('input'), { type: 'file', accept: '.json,application/json' });
            inp.onchange = async () => {
                try {
                    const d = P.normalize(JSON.parse(await inp.files[0].text()));
                    if (!d.order.length) throw new Error('That file has no kinds of names in it.');
                    if (!(await confirm(`Replace all your lists with the ${d.order.length} kinds in "${esc(inp.files[0].name)}"?`))) return;
                    data = d; ui.key = data.order[0]; changed(); render();
                } catch (err) { toastr.error(esc(err.message), 'Name Dealer'); }
            };
            inp.click();
            return;
        }
        case 'reset-all': {
            if (!(await confirm('Throw away all your changes and kinds and start from the built-in lists? Download a copy first if you might want them back.'))) return;
            data = P.defaultData(); ui.key = data.order[0]; changed(); return render();
        }
    }
}

async function generate(k) {
    const c = data.categories[k], x = ctx();
    if (!c.description.trim() && !(await x.callGenericPopup('This kind has no description, so the model only has its name to go on. Write names anyway?', x.POPUP_TYPE.CONFIRM))) return;
    const profiles = x.extensionSettings.connectionManager?.profiles || [];
    const p = profiles.find((y) => y.id === cfg().profile) || profiles.find((y) => y.id === x.extensionSettings.connectionManager?.selectedProfile);
    if (!p) throw new Error('Pick a model under "Write names with a model". It needs a Connection Manager profile.');
    ui.busy = true; render();
    try {
        const have = [...c.women, ...c.men, ...c.either, ...c.surnames];
        const msgs = P.nameRequest(c, { count: ui.genCount, avoid: have, never: data.never });
        const res = await x.ConnectionManagerRequestService.sendRequest(p.id, msgs, 4000, { extractData: true, includePreset: true });
        const got = P.parseNames(typeof res === 'string' ? res : res?.content);
        const known = new Set([...have, ...c.epithets].map((n) => n.toLowerCase()));
        const never = new Set(data.never);
        let skipped = 0;
        for (const f of Object.keys(got)) {
            got[f] = got[f].filter((n) => {
                const ok = !known.has(n.toLowerCase()) && !n.toLowerCase().split(/\s+/).some((w) => never.has(w));
                if (!ok) skipped++;
                return ok;
            });
        }
        ui.gen = { key: k, names: got, skipped };
    } finally { ui.busy = false; render(); }
}

// ------------------------------------------------------------- the settings drawer (also a Yggdrasil rail target)
function syncDrawer() {
    const s = cfg();
    $('#nd_enabled').prop('checked', s.enabled);
    $('#nd_count').val(s.count);
    $('#nd_depth').val(s.depth);
    $('#nd_pool').html(kindOptions(s.pool, `<option value="auto" ${s.pool === 'auto' ? 'selected' : ''}>Auto (from the tracker's location)</option>`));
    const chatPool = ctx().chatMetadata?.[ID]?.pool || 'default';
    $('#nd_chat').html(kindOptions(chatPool, `<option value="default" ${chatPool === 'default' ? 'selected' : ''}>Same as above</option><option value="auto" ${chatPool === 'auto' ? 'selected' : ''}>Auto</option>`)).prop('disabled', !ctx().getCurrentChatId());
}

function drawerHtml() {
    return `<div class="name_dealer_settings"><div class="inline-drawer">
      <div class="inline-drawer-toggle inline-drawer-header"><b>Name Dealer</b><div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div></div>
      <div class="inline-drawer-content">
        <label class="checkbox_label"><input id="nd_enabled" type="checkbox"><span>Deal random names for new characters</span></label>
        <label for="nd_pool">New names come from</label><select id="nd_pool" class="text_pole"></select>
        <label for="nd_chat">This chat</label><select id="nd_chat" class="text_pole"></select>
        <div class="flex-container">
          <label class="flex1" for="nd_count">Names per reply<input id="nd_count" class="text_pole" type="number" min="1" max="8"></label>
          <label class="flex1" for="nd_depth" title="How many messages from the end the name list goes in. 0 = the last thing the model reads.">Distance from the end<input id="nd_depth" class="text_pole" type="number" min="0" max="50"></label>
        </div>
        <div class="flex-container">
          <div class="menu_button menu_button_icon" id="nd_open"><i class="fa-solid fa-list"></i><span>Edit kinds and names</span></div>
          <div class="menu_button menu_button_icon" id="nd_try"><i class="fa-solid fa-dice"></i><span>Show me some names</span></div>
        </div>
        <div id="nd_out"></div>
      </div></div></div>`;
}

jQuery(async () => {
    const c = ctx();
    cfg();
    $('#extensions_settings2').append(drawerHtml());
    $('#nd_enabled').on('change', function () { cfg().enabled = this.checked; if (!this.checked) setPrompt(''); saveCfg(); });
    $('#nd_pool').on('change', function () { cfg().pool = this.value; saveCfg(); if (isOpen()) render(); });
    $('#nd_chat').on('change', function () {
        const x = ctx();
        if (!x.getCurrentChatId()) return;
        x.chatMetadata[ID] = { ...chatMeta(), pool: this.value };
        x.saveMetadataDebounced();
        if (isOpen()) render();
    });
    // 2026-12-25: through window.NameDealer.open, so Docker (which wraps it to show a docked Name Dealer) sees it
    $('#nd_count').on('change', function () { cfg().count = Math.min(8, Math.max(1, Number(this.value) || 3)); this.value = cfg().count; saveCfg(); if (isOpen()) render(); });
    $('#nd_depth').on('change', function () { cfg().depth = Math.min(50, Math.max(0, Math.round(Number(this.value)) || 0)); this.value = cfg().depth; saveCfg(); if (isOpen()) render(); });
    $('#nd_open').on('click', () => (window.NameDealer?.open || openWindow)());
    $('#nd_try').on('click', async () => {
        await readBook();
        $('#nd_out').html(drawAll().map((d) => `<small><b>${esc(label(d.key))}</b><br>Women: ${esc(d.f.join(', '))}<br>Men: ${esc(d.m.join(', '))}</small>`).join('<br>'));
    });
    const $b = $('<div id="name_dealer_open" class="list-group-item flex-container flexGap5 interactable" tabindex="0"><div class="fa-solid fa-dice extensionsMenuExtensionButton"></div><span>Name Dealer</span></div>');
    $b.on('click', () => openWindow());
    $('#extensionsMenu').append($b);

    c.eventSource.on(c.eventTypes.GENERATION_STARTED, onStart);
    // 1.1.2: GENERATION_STARTED comes before your new message is added. SillyTavern calls this one (manifest
    // generate_interceptor) after it, so names, places and kinds you just mentioned count.
    globalThis.nameDealerInterceptor = async (_chat, _size, _abort, type) => {
        try { await onStart(type); } catch (e) { console.warn(LOG, 'names not drawn', e); }
    };
    c.eventSource.on(c.eventTypes.CHAT_CHANGED, () => { setPrompt(''); syncDrawer(); if (isOpen()) render(); });
    c.SlashCommandParser.addCommandObject(c.SlashCommand.fromProps({
        name: 'names',
        callback: async (_a, value) => {
            await readBook();
            const v = String(value || '').trim().toLowerCase();
            const key = data.categories[v] ? v : data.order.find((k) => label(k).toLowerCase() === v || label(k).toLowerCase().startsWith(v)) || chosenPool().key;
            const d = draw(v ? key : chosenPool().key);
            const text = `${label(key)}\nWomen: ${d.f.join(', ')}\nMen: ${d.m.join(', ')}`;
            toastr.info(esc(text).replace(/\n/g, '<br>'), 'Names', { escapeHtml: false, timeOut: 12000 });
            return text;
        },
        unnamedArgumentList: [c.SlashCommandArgument.fromProps({ description: 'a kind of names, by key or name (e.g. norse, british)', typeList: [c.ARGUMENT_TYPE.STRING], isRequired: false })],
        helpString: 'Draws random names. Example: /names norse',
        returns: 'the names',
    }));
    c.SlashCommandParser.addCommandObject(c.SlashCommand.fromProps({
        name: 'namedealer',
        callback: async () => { (window.NameDealer?.open || openWindow)(); return ''; },
        helpString: 'Opens the Name Dealer window, where kinds of names and their lists are edited.',
    }));
    // published before the lists load, so extensions that wrap open (Docker) find it in time
    window.NameDealer = { open: openWindow, draw: (key) => (key ? draw(key) : drawAll()) };
    await loadData();
    syncDrawer();
});
