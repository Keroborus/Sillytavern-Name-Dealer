/**
 * Name Dealer. Before each reply, code (not the model) draws a few random names and hands them over:
 * "if someone new needs a name, use one of these". A fresh draw every reply and every swipe.
 * Names already in the chat or the name lorebook are skipped. No model calls of its own.
 */
import { POOLS, deal, poolForScene } from './pools.js';

const ID = 'nameDealer';
const PROMPT = 'NAME_DEALER';
const DEFAULTS = { enabled: true, pool: 'auto', fallback: 'modern', count: 3, depth: 1, banned: '', book: '~ Tracker Names' };
const ctx = () => SillyTavern.getContext();
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function cfg() {
    const es = ctx().extensionSettings;
    es[ID] = Object.assign({}, DEFAULTS, es[ID]);
    return es[ID];
}

function chosenPool() {
    const c = ctx(), s = cfg();
    const own = c.chatMetadata?.[ID]?.pool;
    const p = own && own !== 'default' ? own : s.pool;
    if (p !== 'auto') return p;
    for (let i = (c.chat?.length ?? 0) - 1; i >= 0; i--) {
        const t = c.chat[i]?.tracker;
        if (t && typeof t === 'object' && t.Location) return poolForScene(t.Location, t.Time) || s.fallback;
    }
    return s.fallback;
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
    } catch (e) { console.warn('[Name Dealer] name lorebook not read', e); }
    bookWords = out;
}

/** Every capitalized word in the chat, plus the lorebook's names and the banned list. */
function taken() {
    const out = new Set(bookWords);
    for (const m of ctx().chat || []) for (const x of String(m.mes || '').match(/\p{Lu}[\p{L}-]+/gu) || []) out.add(x.toLowerCase());
    for (const x of cfg().banned.toLowerCase().split(/[\s,;]+/)) if (x) out.add(x);
    return out;
}

function draw(pool = chosenPool()) {
    const n = Math.min(8, Math.max(1, Number(cfg().count) || 3));
    return deal(pool, n, taken());
}

function promptText(d) {
    if (!d.f.length && !d.m.length) return '';
    return `[New names: if this reply names someone new, take the name from this list (first name alone is fine); don't invent one. Women: ${d.f.join(', ')}. Men: ${d.m.join(', ')}. Anyone else: either list. This isn't a cue to add people, and established characters keep their names.]`;
}

let last = null;
function setPrompt(text) {
    const s = cfg();
    ctx().setExtensionPrompt(PROMPT, text, 1, Number(s.depth) || 0, false, 0);
}

async function onStart(type, _opts, dryRun) {
    if (dryRun) return;
    if (!cfg().enabled || type === 'quiet' || type === 'impersonate') return setPrompt('');
    await readBook();
    last = { pool: chosenPool(), ...draw() };
    setPrompt(promptText(last));
}

function settingsHtml() {
    const s = cfg();
    const opts = (sel, auto) => (auto ? `<option value="auto"${sel === 'auto' ? ' selected' : ''}>Auto (from the tracker's location)</option>` : '')
        + Object.entries(POOLS).map(([k, v]) => `<option value="${k}"${sel === k ? ' selected' : ''}>${v}</option>`).join('');
    return `<div class="name_dealer_settings"><div class="inline-drawer">
      <div class="inline-drawer-toggle inline-drawer-header"><b>Name Dealer</b><div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div></div>
      <div class="inline-drawer-content">
        <label class="checkbox_label"><input id="nd_enabled" type="checkbox"${s.enabled ? ' checked' : ''}><span>Deal random names for new characters</span></label>
        <label for="nd_pool">Kind of names</label><select id="nd_pool" class="text_pole">${opts(s.pool, true)}</select>
        <label for="nd_fallback">When Auto can't tell</label><select id="nd_fallback" class="text_pole">${opts(s.fallback, false)}</select>
        <label for="nd_chat">This chat only</label><select id="nd_chat" class="text_pole"><option value="default">Same as above</option>${opts('', false)}</select>
        <label for="nd_count">Names per reply (of each gender)</label><input id="nd_count" class="text_pole" type="number" min="1" max="8" value="${esc(s.count)}">
        <label for="nd_banned">Never use these names</label><textarea id="nd_banned" class="text_pole" rows="2" placeholder="Names you're tired of, separated by commas">${esc(s.banned)}</textarea>
        <div class="menu_button menu_button_icon" id="nd_try"><i class="fa-solid fa-dice"></i><span>Show me some names</span></div>
        <div id="nd_out"></div>
      </div></div></div>`;
}

function syncChat() { $('#nd_chat').val(ctx().chatMetadata?.[ID]?.pool || 'default'); }

async function showNames() {
    await readBook();
    const pool = chosenPool(), d = draw(pool);
    $('#nd_out').html(`<small><b>${esc(POOLS[pool])}</b><br>Women: ${esc(d.f.join(', '))}<br>Men: ${esc(d.m.join(', '))}</small>`);
}

jQuery(() => {
    const c = ctx();
    cfg();
    $('#extensions_settings2').append(settingsHtml());
    const save = (k, get) => function () { cfg()[k] = get(this); ctx().saveSettingsDebounced(); };
    $('#nd_enabled').on('change', function () { cfg().enabled = this.checked; if (!this.checked) setPrompt(''); ctx().saveSettingsDebounced(); });
    $('#nd_pool').on('change', save('pool', (e) => e.value));
    $('#nd_fallback').on('change', save('fallback', (e) => e.value));
    $('#nd_count').on('input', save('count', (e) => Number(e.value) || 3));
    $('#nd_banned').on('input', save('banned', (e) => e.value));
    $('#nd_chat').on('change', function () {
        const x = ctx();
        if (!x.getCurrentChatId()) return;
        x.chatMetadata[ID] = { pool: this.value };
        x.saveMetadataDebounced();
    });
    $('#nd_try').on('click', showNames);
    c.eventSource.on(c.eventTypes.GENERATION_STARTED, onStart);
    c.eventSource.on(c.eventTypes.CHAT_CHANGED, () => { setPrompt(''); syncChat(); });
    syncChat();
    c.SlashCommandParser.addCommandObject(c.SlashCommand.fromProps({
        name: 'names',
        callback: async (_a, value) => {
            await readBook();
            const v = String(value || '').trim().toLowerCase();
            const d = draw(POOLS[v] ? v : chosenPool());
            const text = `Women: ${d.f.join(', ')}\nMen: ${d.m.join(', ')}`;
            toastr.info(esc(text).replace('\n', '<br>'), 'Names', { escapeHtml: false, timeOut: 12000 });
            return text;
        },
        unnamedArgumentList: [c.SlashCommandArgument.fromProps({ description: `kind: ${Object.keys(POOLS).join(', ')}`, typeList: [c.ARGUMENT_TYPE.STRING], isRequired: false })],
        helpString: 'Draws random names. Example: /names norse',
        returns: 'the names',
    }));
});
