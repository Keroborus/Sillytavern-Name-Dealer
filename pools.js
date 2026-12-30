// Name Dealer's engine and its built-in name lists. No SillyTavern imports, so it can be tested on its own.
//
// The lists below are only the defaults. Your own lists live in data/<user>/user/files/name-dealer-lists.json,
// which the Name Dealer window edits; "Restore built-in lists" copies a category back from here.
const w = (s) => s.trim().split(/\s+/);

// Modern America: each group pairs first names with surnames of the same background. n = weight.
export const MODERN = [
    { n: 40,
      f: w(`Darlene Colleen Paige Bridget Tess Marcy Noreen Joanna Lindsay Gretchen Kendra Bonnie Trudy Shelby Corinne Dana Heidi Peggy Robin Janine Marlene Tamsin Wendy Courtney Jolene Meredith Allison Patrice Candace Glenda Holly Kirsten Leigh Maureen Nadine Opal Rhonda Stacy Trina Valerie Whitney Annette Beth Carla Dolores Faye Gwen Hattie Imogene Jill Kay Lorna Monica Nell Paula Roberta Suzanne Tina Ursula Vicky Wilma Adele Brooke Connie`),
      m: w(`Dale Wade Curtis Glenn Barry Russ Todd Clifford Neil Roger Duane Kirk Stuart Vernon Lyle Craig Randy Wayne Ross Trent Gordon Howard Dwight Keith Brent Garrett Terrence Doug Lowell Perry Warren Chet Denny Errol Floyd Gil Hank Irwin Jeff Kurt Lance Mitch Norm Otis Phil Quentin Rex Stan Ted Upton Vic Walt Alvin Bert Cal Dirk Earl Ferris Grady Hugh Kip Leland Murray Ned`),
      l: w(`Bakke Crenshaw Dunleavy Fitch Gaffney Hobbs Ingersoll Jessup Kittredge Loomis Mayhew Nettles Oglesby Pruitt Rusk Schaefer Tuttle Upshaw Wendt Yancey Ackerman Boggs Cudahy Dreyer Ebersole Farris Gentry Hatch Isley Jarvis Krebs Lindqvist Mott Nye Odom Pickett Quigley Ratliff Stoltz Teague Utley Vogel Wick Zeller Applegate Beasley Coombs Doyle Eads Flagg Goss Huff Jeffers Kemp Ludlow McNabb Nance Orr Plummer Rudd Sipes Trask Weems Barlow Cobb Dills`) },
    { n: 12,
      f: w(`Yolanda Graciela Maribel Xiomara Lourdes Nereida Paloma Dalia Ximena Rocio Itzel Maritza Noemi Belen Araceli Fabiola Yesenia Leticia Migdalia Soledad`),
      m: w(`Hector Ramiro Efrain Octavio Chuy Ismael Gerardo Wilfredo Nestor Rogelio Anibal Joaquin Osvaldo Leandro Ernesto Fermin Adan Moises Ulises Saul`),
      l: w(`Zamora Quintanilla Barrera Olvera Peralta Cisneros Arroyo Villalobos Maldonado Escamilla Tirado Pagan Urbina Cordero Figueroa Madrigal Nieves Saldana Bustamante Trevino Robledo Collazo`) },
    { n: 12,
      f: w(`Latrice Ebony Denise Shanice Monique Keisha Tamika Yvette Charisse Bernadette Nia Renita Jasmine Octavia Lavonne Tanisha Deja Simone Raquel Angelique`),
      m: w(`Darnell Terrell Jerome Reggie Lamont Cedric Deshawn Tyrone Marquis Rashad Antoine Cleveland Desmond Kareem Roosevelt Andre Percy Clarence Maurice Tavon`),
      l: w(`Gaines Pettway Broussard Mosley Dupree Tolliver Batiste Hightower Boykin Rollins Merriweather Goodwin Gadson Fontenot Ruffin Bolden Pinkney Singletary Leggett Spivey`) },
    { n: 6,
      f: w(`Ngozi Temilade Adaeze Yewande Folake Efua Akosua Abena Wanjiru Nyambura Hawa Tigist Selam Mariama`),
      m: w(`Chidi Babatunde Femi Kwabena Yaw Kofi Tunde Uche Mwangi Otieno Dawit Yonas Ousmane Segun`),
      l: w(`Adeyemi Ogunleye Nwosu Boateng Asante Owusu Balogun Eze Kamau Odhiambo Tessema Haile Diallo Bankole`) },
    { n: 6,
      f: w(`Sunita Meenakshi Lakshmi Rukmini Gauri Deepa Jyoti Hema Vandana Nasreen Farzana Shabnam Tahira Padma`),
      m: w(`Suresh Vikram Harish Anand Girish Mohan Balaji Imran Tariq Naveed Jagdish Dinesh Ashok Farhan`),
      l: w(`Iyer Bhattacharya Deshpande Kulkarni Nair Chaudhry Siddiqui Menon Thakur Qureshi Banerjee Venkatesh Gill Mirza`) },
    { n: 8,
      f: w(`Mei-Ling Hui-Min Jing Xiaolan Soo-Jin Hye-Won Eun-Ji Thuy Huong Linh Noriko Ayumi Kazue Tomoko Malia Ligaya Dalisay`),
      m: w(`Wei-Han Guang Jianyu Dong-Hyun Sang-Woo Min-Ho Duc Quang Tuan Hiep Kenji Takeshi Noboru Shigeru Rizal Benigno Keoni`),
      l: w(`Fong Hsu Tsai Lau Gong Bae Seo Noh Truong Dang Vo Ngo Hayashida Morikawa Uyeda Nishimura Bautista Pangilinan Macaraeg Kealoha`) },
    { n: 9,
      f: w(`Grazia Concetta Loredana Danuta Bozena Agnieszka Oksana Lesya Ludmila Yelena Despina Fotini Marjeta Ilona Zsuzsa Branka Teodora`),
      m: w(`Carmine Rocco Salvatore Gaetano Zbigniew Leszek Wojtek Taras Bohdan Gennady Arkady Stavros Kostas Laszlo Zoltan Goran Mihai`),
      l: w(`Bellofatto Scarpa Tedesco Pellegrino Zielinski Wrobel Gorski Hrynko Melnyk Lebedev Karras Papadakis Halasz Szabo Petrovic Ionescu Lisowski`) },
    { n: 7,
      f: w(`Shira Rivka Dvora Tova Malka Yael Hadas Rana Samar Hanan Lubna Golnaz Shirin Parisa Anahit Nour`),
      m: w(`Avi Mordechai Shmuel Eitan Yossi Bassam Khalil Nabil Wael Ramzi Kaveh Behrouz Farid Hagop Vartan`),
      l: w(`Feldstein Lipschitz Zucker Mandelbaum Teitelbaum Haddad Khoury Najjar Sayegh Farahani Tehrani Manoukian Sarkisian Azoulay Pinsker`) },
];

const BRIT = {
    f: w(`Maureen Philippa Bernice Glenys Hilary Jocasta Nerys Bronwen Morag Fenella Iona Eilidh Siobhan Grainne Doreen Pauline Sheila Beryl Hazel Dilys Rosalind Prudence Verity Lorraine Mavis Janet Davina Kirsty Shazia Parveen Yewande Tamsin Demelza Petra Winifred Cressida Heather Moira Una Sian Jacinta Barbara Deirdre Gillian Tracey Sandra Coral Elspeth Catriona Nuala`),
    m: w(`Clive Nigel Barnaby Alistair Desmond Gareth Rhys Emlyn Hamish Fergus Ruaridh Declan Cormac Trevor Malcolm Derek Roland Cecil Terence Keith Basil Rupert Giles Humphrey Dougal Callum Imran Winston Leroy Piers Jocelyn Angus Ewan Bernard Cyril Norman Ivor Lloyd Dermot Padraig Colin Graham Neville Lionel Crispin Tobias Quentin Stewart Lachlan Kelvin`),
    l: w(`Ackroyd Birtwhistle Cholmeley Dalrymple Entwistle Fothergill Grimshaw Heathcote Illingworth Jessop Kitto Lumsden Micklethwaite Nuttall Oddie Penhaligon Quayle Satterthwaite Tregear Uttley Vickery Wigglesworth Yardley Abernethy Bickerstaff Crabtree Drinkwater Eastwick Furnival Goodbody Hepplewhite Inchbald Kinnear Longbottom Murgatroyd Oakeshott Postlethwaite Rowbotham Trelawny Wetherby Pugh Llewellyn Gwynne McGillivray Strachan Cattermole Pargeter Sowerby Hussain Begum Campbell Onslow`),
};
const VICT = {
    f: w(`Adelina Albertine Araminta Augusta Beatrix Clementina Cordelia Dorcas Drusilla Edith Ernestine Euphemia Frederica Georgiana Hephzibah Hester Honoria Isolde Jemima Keziah Lavinia Leonora Letitia Louisa Mehitabel Millicent Minerva Myrtilla Octavia Ottoline Parthenia Philomena Rowena Sophronia Theodosia Tryphena Ursula Wilhelmina Winifred Zenobia Susannah Harriet Martha Agnes`),
    m: w(`Algernon Ambrose Archibald Aubrey Augustus Barnabas Bartholomew Cornelius Cuthbert Ebenezer Enoch Erasmus Eustace Ezekiel Ferdinand Fitzwilliam Gideon Hezekiah Horatio Hosea Ignatius Isambard Jabez Josiah Lemuel Leopold Mortimer Nathaniel Obadiah Octavius Orlando Osbert Percival Phineas Reginald Septimus Solomon Sylvester Theophilus Tobias Uriah Wilfred Zachariah Alfred Herbert`),
};

// Asgard and the Realms: Old Norse two-part names. Attested elements, a few thousand combinations.
const NORSE = {
    f: [w(`Ás Arn Berg Dag Eir Ey Finn Gunn Hall Hall Herd Hild Ing Jór Ragn Rand Sal Sig Sól Stein Svan Thor Ulf Val Vig Yng Alf Bryn Grím Odd Geir Ketil Frey Heid Ísl Ljót`),
        w(`dís björg hild gerd ný rún vör frid laug unn eid veig vé thrud lind heid`)],
    m: [w(`Ás Arn Berg Dag Ey Finn Gunn Hall Herj Hróð Ing Jór Ketil Odd Orm Ragn Rand Sig Stein Svein Thor Úlf Val Vé Vig Yng Alf Auð Bödv Grím Geir Hjálm Holm Íl Frey Kol`),
        w(`ar brand geir grím kell leif mar mund steinn ulf vald vard vind bjorn finn hedin rik leik`)],
    fx: w(`Thjóðhild Groa Asa Yrsa Svala Dalla Thyra Ragna Hlin Signy Bera Oddny Aud Jorunn Saldis Vigdis Ulfrun Steinvor Hallgerd Thorkatla Hervor Alof Bothild Gyda Ingirid Jofrid Nidbjorg Tola Ålfdis`),
    mx: w(`Kari Grettir Hoskuld Skarp Snorri Mord Flosi Egil Bersi Kormak Glum Hrapp Ospak Ref Bolli Kjartan Uni Ottar Vermund Thrain Gizur Hogni Ivar Hrafnkel Sam Tind Ubbi Vestein Yngvar Skuli`),
    by: w(`the_Quiet the_Red Half-hand Long-stride Salt-beard Ash-hair the_Elder Stone-ear Iron-oar the_Lame Gold-tooth Crow-foot the_Glad Bent-nose Frost-hand the_Unlucky Loud-voice Whale-back`),
};
const CHINA = {
    l: w(`Bai Cao Deng Fan Guo Hao Jiang Kong Lei Meng Ouyang Pan Qiu Ruan Shangguan Tao Wen Xie Yan Zhuge Dou Geng Hua Ji Kuang Luo Nie Shen Tong Yu Zong Murong`),
    f: w(`Ruolan Yunxi Qiaozhen Suyin Biyu Caiwei Hongyan Jinfeng Lanying Minzhu Ningshuang Peizhi Qingyi Rongrong Shuchun Wanyu Xiuhua Yalan Zhenzhen Muqing Dieyi Xuemei Fangru Guizhi`),
    m: w(`Zhenghao Boqin Chengye Dawei Fusheng Guoliang Haoran Jiankang Kaifeng Lishan Mingyuan Pengfei Qigang Rongji Shouren Tianyou Wuyang Xuefeng Yichen Zhaoming Songtao Baoshan Gongming Huaijin`),
};
const ANGEL = [w(`Har Zoph Jeh Sab Cass Oph Bar Raz Uz Phan Sach Teph Yah Zad Adn Dum Ham Kush Lah Mum Pur Sid Tad Vret`), w(`iel uel ael oel riel niel thiel maziel`)];
const DEMON = w(`Murmux Skell Furcas Gorsh Vepar Orobel Nybbas Ukobach Druj Haborym Malphet Ronwe Sitriv Valac Zepar Botis Glasya Ipos Amduc Crocell Shax Verrin Gusoyn Halphax Buer`);

// Names language models reach for. The starting "Never use" list; edit it in the Name Dealer window.
export const OVERUSED = new Set(w(`elara lyra kael aria seraphina marcus elena maya sarah chen elias lily emily thaddeus isabella priya amara zara thorne voss blackwood whitmore ashford hargrove vance sterling mercer okafor vasquez reyes patel kowalski castellano hale luna nova orion jaxon silas ezra kai leo finn aiden liam ethan sophia olivia emma amelia clara eleanor evelyn margaret rosa marisol mira isolde sage ravenna cassius lucian dmitri rodriguez martinez nakamura tanaka delgado osei mbeki astrid freya bjorn erik ingrid sigrid`));

// ------------------------------------------------------------------ categories
//
// A category (a "kind of names") is plain data, so it can be edited in SillyTavern and saved as JSON:
//   label, description          what the settings show; what a model is told when it writes names for it
//   auto                        Auto keywords: words or places matched against the tracker's Location,
//                               year ranges ("1800-1909") matched against its Time, and "!phrase" to ignore a phrase
//   women, men, either          given names; "either" are used for anyone
//   surnames, order             family names, and whether they go after ("given") or before ("surname") the given name
//   surnameChance               % of names that get a surname (when there are surnames)
//   patronymicChance            % that get a father's name + sonSuffix / daughterSuffix instead (Norse style)
//   epithets, epithetChance     % that get a byname ("the Quiet") instead
//   pattern, patternChance      % that are a pattern instead, like "Hunter {L}-{NN}" ({L} letter, {N} digit)
//   mix                         [{key, weight}]: a mix draws from other categories instead of its own lists

export const DATA_VERSION = 1;
export const EMPTY = () => ({
    label: 'New kind', description: '', auto: '',
    women: [], men: [], either: [], surnames: [], order: 'given', surnameChance: 100,
    patronymicChance: 0, sonSuffix: 'sson', daughterSuffix: 'sdottir',
    epithets: [], epithetChance: 0, pattern: '', patternChance: 0, mix: [],
});
const cat = (o) => Object.assign(EMPTY(), o);
const uniq = (a) => [...new Map(a.map((x) => [String(x).toLowerCase(), String(x)])).values()];
const combos = (a, b) => uniq(a.flatMap((x) => b.map((y) => (x + y).replace(/(.)\1\1/g, '$1$1'))));

const MODERN_PARTS = [
    ['us-anglo', 'American · Anglo', 'General American names of British, Irish, German and Scandinavian descent.'],
    ['us-latino', 'American · Latino', 'Mexican, Puerto Rican, Cuban and Central American families in the US.'],
    ['us-black', 'American · Black', 'Black American families, Southern and urban.'],
    ['us-african', 'American · African', 'West and East African immigrant families (Nigerian, Ghanaian, Kenyan, Ethiopian, Senegalese).'],
    ['us-southasian', 'American · South Asian', 'Indian, Pakistani and Bangladeshi families.'],
    ['us-asian', 'American · East and Southeast Asian', 'Chinese, Taiwanese, Korean, Vietnamese, Japanese, Filipino and Hawaiian families.'],
    ['us-european', 'American · Southern and Eastern European', 'Italian, Polish, Ukrainian, Russian, Greek, Hungarian, Balkan and Romanian families.'],
    ['us-mideast', 'American · Jewish and Middle Eastern', 'Jewish, Arab, Persian and Armenian families.'],
];

/** The built-in categories, built from the lists above. */
export function defaultData() {
    const cats = {};
    MODERN.forEach((g, i) => {
        const [key, label, description] = MODERN_PARTS[i];
        cats[key] = cat({ label, description, women: g.f, men: g.m, surnames: g.l });
    });
    cats.modern = cat({
        label: 'Modern American', description: 'Present-day United States, mixed backgrounds.',
        mix: MODERN.map((g, i) => ({ key: MODERN_PARTS[i][0], weight: g.n })),
    });
    cats.british = cat({
        label: 'British', description: 'Present-day Britain and Ireland: English, Scottish, Welsh and Irish names, old regional surnames.',
        auto: 'London, Soho, Mayfair, Tadfield, England, Scotland, Wales, Edinburgh, Oxford, UK, United Kingdom',
        women: BRIT.f, men: BRIT.m, surnames: BRIT.l,
    });
    cats.victorian = cat({
        label: 'Victorian', description: '19th-century Britain: old-fashioned given names with British surnames.',
        auto: '1800-1909', women: VICT.f, men: VICT.m, surnames: BRIT.l,
    });
    cats.norse = cat({
        label: 'Asgard and the Realms', description: 'Old Norse names for Asgardians and the other Realms, with patronymics and bynames.',
        auto: 'Asgard, New Asgard, Tønsberg, Tonsberg, Vanaheim, Alfheim, Nidavellir, Jotunheim, Jötunheim, Muspelheim, Niflheim, Nornheim, Svartalfheim, Valhalla',
        women: uniq([...combos(NORSE.f[0], NORSE.f[1]), ...NORSE.fx]),
        men: uniq([...combos(NORSE.m[0], NORSE.m[1]), ...NORSE.mx]),
        surnameChance: 0, patronymicChance: 35, epithetChance: 20,
        epithets: NORSE.by.map((x) => x.replace(/_/g, ' ')),
    });
    cats.chinese = cat({
        label: 'Chinese / Ta Lo', description: 'Chinese names, surname first, with two-syllable given names.',
        auto: 'Ta Lo, Ta-Lo, TaLo, China, Beijing, Shanghai',
        women: CHINA.f, men: CHINA.m, surnames: CHINA.l, order: 'surname',
    });
    cats.angels = cat({ label: 'Angels', description: 'Angelic names ending in -iel, -uel and similar.', either: combos(ANGEL[0], ANGEL[1]) });
    cats.demons = cat({ label: 'Demons', description: 'Demon names: harsh, old, grimoire-like.', either: DEMON });
    cats.celestial = cat({
        label: 'Angels and demons', description: 'Heaven and Hell, half angels and half demons.',
        auto: "Heaven, Hell, !Hell's Kitchen", mix: [{ key: 'angels', weight: 50 }, { key: 'demons', weight: 50 }],
    });
    cats.tva = cat({
        label: 'TVA', description: 'Time Variance Authority staff: Hunter designations and plain surnames.',
        auto: 'TVA, Time Variance', surnames: MODERN[0].l, pattern: 'Hunter {L}-{NN}', patternChance: 60,
    });
    const order = ['modern', 'british', 'victorian', 'norse', 'chinese', 'celestial', 'tva', 'angels', 'demons', ...MODERN_PARTS.map((p) => p[0])];
    return { version: DATA_VERSION, order, categories: cats, never: [...OVERUSED] };
}
export const BUILT_IN = Object.keys(defaultData().categories);

/** Makes saved data safe to use: missing fields filled, unknown keys in `order` dropped, new categories listed. */
export function normalize(d) {
    const out = { version: DATA_VERSION, order: [], categories: {}, never: [] };
    if (!d || typeof d !== 'object') return defaultData();
    for (const [k, c] of Object.entries(d.categories || {})) {
        if (!c || typeof c !== 'object') continue;
        const x = cat(c);
        for (const f of ['women', 'men', 'either', 'surnames', 'epithets']) x[f] = Array.isArray(x[f]) ? uniq(x[f].map((n) => String(n).trim()).filter(Boolean)) : [];
        for (const f of ['surnameChance', 'patronymicChance', 'epithetChance', 'patternChance']) x[f] = Math.max(0, Math.min(100, Number(x[f]) || 0));
        x.order = x.order === 'surname' ? 'surname' : 'given';
        x.mix = Array.isArray(x.mix) ? x.mix.filter((m) => m && m.key && m.key !== k).map((m) => ({ key: String(m.key), weight: Math.max(0, Number(m.weight) || 0) })) : [];
        out.categories[k] = x;
    }
    out.order = uniq([...(d.order || []), ...Object.keys(out.categories)]).filter((k) => out.categories[k]);
    out.never = Array.isArray(d.never) ? uniq(d.never.map((n) => String(n).trim().toLowerCase()).filter(Boolean)) : [];
    return out;
}

/** Splits what was typed in a list box (commas or new lines) into names. */
export const parseList = (text) => uniq(String(text || '').split(/[,\n;]+/).map((x) => x.trim().replace(/\s+/g, ' ')).filter(Boolean));

/** A key for a new category, from its label. */
export function newKey(label, taken) {
    const base = String(label || 'kind').toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '').slice(0, 30) || 'kind';
    let k = base, i = 2;
    while (taken.includes(k)) k = `${base}-${i++}`;
    return k;
}

// ------------------------------------------------------------------ the draw
const pick = (a, rnd) => a[Math.floor(rnd() * a.length)];
const chance = (pct, rnd) => pct > 0 && rnd() * 100 < pct;
const LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
const fillPattern = (p, rnd) => p.replace(/\{L\}/g, () => LETTERS[Math.floor(rnd() * LETTERS.length)])
    .replace(/\{(N+)\}/g, (_m, ns) => String(10 ** (ns.length - 1) + Math.floor(rnd() * (9 * 10 ** (ns.length - 1)))));

/** Given names a category has for gender g ('f' or 'm'). */
export const givenFor = (c, g) => [...(g === 'f' ? c.women : c.men), ...c.either];

/** Whether a category (or a mix, through its parts) can produce anything. */
export function hasNames(data, key, seen = new Set()) {
    const c = data.categories[key];
    if (!c || seen.has(key)) return false;
    seen.add(key);
    if (c.mix.length) return c.mix.some((m) => m.weight > 0 && hasNames(data, m.key, seen));
    return !!(c.women.length || c.men.length || c.either.length || c.surnames.length || (c.pattern && c.patternChance > 0));
}

function person(data, key, g, rnd, depth = 0) {
    const c = data.categories[key];
    if (!c || depth > 6) return '';
    if (c.mix.length) {
        const parts = c.mix.filter((m) => m.weight > 0 && hasNames(data, m.key));
        if (!parts.length) return '';
        let r = rnd() * parts.reduce((s, m) => s + m.weight, 0);
        const m = parts.find((x) => (r -= x.weight) < 0) || parts[0];
        return person(data, m.key, g, rnd, depth + 1);
    }
    if (c.pattern && chance(c.patternChance, rnd)) return fillPattern(c.pattern, rnd);
    const given = givenFor(c, g);
    const first = given.length ? pick(given, rnd) : '';
    if (!first) return c.surnames.length ? pick(c.surnames, rnd) : '';
    const r = rnd() * 100;
    const pat = c.patronymicChance, epi = c.epithetChance;
    if (pat > 0 && r < pat && c.men.length) {
        const dad = pick(c.men, rnd).split(' ')[0].replace(/s+$/, '');
        return `${first} ${dad}${g === 'f' ? c.daughterSuffix : c.sonSuffix}`;
    }
    if (epi > 0 && r < pat + epi && c.epithets.length) return `${first} ${pick(c.epithets, rnd)}`;
    if (c.surnames.length && chance(c.surnameChance, rnd)) {
        const last = pick(c.surnames, rnd);
        return c.order === 'surname' ? `${last} ${first}` : `${first} ${last}`;
    }
    return first;
}

const IGNORE = new Set(['the', 'hunter', 'of', 'van', 'von', 'de', 'la', 'le', 'del', 'da', 'di']);
const words = (n) => n.toLowerCase().split(/[\s]+/).filter((x) => x.length > 1 && !IGNORE.has(x));

/**
 * Draws `count` women's and `count` men's names from a category.
 * @param {object} data   normalized lists (normalize / defaultData)
 * @param {Set<string>} taken  lower-case words that may not appear in a name (the chat, the name lorebook)
 * @returns {{f: string[], m: string[]}}
 */
export function deal(data, key, count, taken = new Set(), rnd = Math.random) {
    const out = { f: [], m: [] };
    if (!data.categories[key]) return out;
    const never = new Set(data.never);
    const used = new Set();
    const initials = new Set();
    for (const g of ['f', 'm']) {
        for (let tries = 0; out[g].length < count && tries < 400; tries++) {
            const n = person(data, key, g, rnd);
            if (!n) continue;
            const p = words(n);
            if (p.some((x) => taken.has(x) || never.has(x))) continue;
            // no word twice in one set; once that gets hard (short lists), only the given name must differ
            if (tries < 200 ? p.some((x) => used.has(x)) : used.has(p[0])) continue;
            // different first letters while that's possible, so the set doesn't sound alike
            if (tries < 200 && !/\d/.test(n) && initials.has(n[0])) continue;
            initials.add(n[0]);
            p.forEach((x) => used.add(x));
            out[g].push(n);
        }
    }
    return out;
}

/** How many different names a category can produce for each gender (before anything is skipped). */
export function countNames(data, key, seen = new Set()) {
    const c = data.categories[key];
    if (!c || seen.has(key)) return { f: 0, m: 0 };
    seen.add(key);
    if (c.mix.length) return c.mix.filter((m) => m.weight > 0).reduce((s, m) => { const x = countNames(data, m.key, new Set(seen)); return { f: s.f + x.f, m: s.m + x.m }; }, { f: 0, m: 0 });
    const pat = c.pattern && c.patternChance > 0 ? (c.pattern.match(/\{L\}/g) || []).reduce((s) => s * LETTERS.length, 1) * (c.pattern.match(/\{N+\}/g) || []).reduce((s, t) => s * 9 * 10 ** (t.length - 3), 1) : 0;
    const one = (g) => {
        const given = givenFor(c, g).length;
        if (!given) return c.surnames.length + pat;
        let n = given;
        if (c.surnames.length && c.surnameChance > 0) n += (c.surnameChance < 100 ? given : 0) + given * c.surnames.length - (c.surnameChance >= 100 ? given : 0);
        if (c.patronymicChance > 0) n += given * c.men.length;
        if (c.epithetChance > 0) n += given * c.epithets.length;
        return n + pat;
    };
    return { f: one('f'), m: one('m') };
}

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// no lookbehind (older Safari can't parse it): "start of text or a non-letter" is matched instead
const hasWord = (text, w) => new RegExp(`(?:^|[^\\p{L}\\p{N}])${esc(w)}(?![\\p{L}\\p{N}])`, 'iu').test(text);

/** Which category Auto picks for the scene: the first, from the top of the list, whose keywords match. Null when none do. */
export function poolForScene(data, location = '', time = '') {
    const years = (String(time).match(/\b\d{4}\b/g) || []).map(Number);
    for (const key of data.order) {
        const c = data.categories[key];
        if (!c?.auto?.trim()) continue;
        const kws = c.auto.split(/[,\n]+/).map((x) => x.trim()).filter(Boolean);
        let loc = String(location);
        for (const k of kws) if (k.startsWith('!')) loc = loc.replace(new RegExp(esc(k.slice(1).trim()), 'giu'), ' ');
        const hit = kws.some((k) => {
            if (k.startsWith('!')) return false;
            const y = k.match(/^(\d{3,4})\s*-\s*(\d{3,4})$/);
            if (y) return years.some((n) => n >= Number(y[1]) && n <= Number(y[2]));
            return hasWord(loc, k);
        });
        if (hit) return key;
    }
    return null;
}

/**
 * Kinds whose place keywords appear in a piece of text (recent messages), in list order.
 * Matches whole words, plus endings like -ian, -ish and -s, so "Asgard" also finds "Asgardian" (but "Hell" not "Hello").
 * Year ranges and "!" phrases are ignored.
 */
export function poolsMentioned(data, text = '') {
    const t = String(text);
    const out = [];
    for (const key of data.order) {
        const c = data.categories[key];
        if (!c?.auto?.trim()) continue;
        let x = t;
        const kws = c.auto.split(/[,\n]+/).map((k) => k.trim()).filter(Boolean);
        for (const k of kws) if (k.startsWith('!')) x = x.replace(new RegExp(esc(k.slice(1).trim()), 'giu'), ' ');
        const hit = kws.some((k) => !k.startsWith('!') && !/^\d{3,4}\s*-\s*\d{3,4}$/.test(k) && k.length > 2
            && new RegExp(`(?:^|[^\\p{L}\\p{N}])${esc(k)}(?:ians?|ans?|ish|ic|ese|s)?(?![\\p{L}\\p{N}])`, 'iu').test(x));
        if (hit) out.push(key);
    }
    return out;
}

// ------------------------------------------------------------------ asking a model for names
export function nameRequest(c, { count = 40, avoid = [], never = [] } = {}) {
    const want = ['women', 'men'];
    if (c.surnames.length || c.surnameChance > 0 && !c.patronymicChance) want.push('surnames');
    if (c.epithets.length || c.epithetChance > 0) want.push('epithets');
    const system = `You compile name lists for a roleplay setting. Reply with JSON only, in this shape:
{${want.map((k) => `"${k}": ["..."]`).join(', ')}}
- ${count} entries in each list.${want.includes('epithets') ? ' Epithets are bynames like "the Quiet" or "Iron-hand".' : ''}
- Names must fit the description: its cultures, period and sound. Use authentic spellings where the names come from real cultures, and mix common and less common names. Invented names are fine only when the description asks for them.
- Vary first letters and sounds. No famous people, no characters from books, films or games.
- Each entry is one name, without titles or explanations.`;
    const user = [
        `Kind of names: ${c.label}`,
        `Description: ${c.description || '(none; go by the name of the kind)'}`,
        avoid.length ? `Already in the list, so don't repeat them: ${avoid.slice(0, 120).join(', ')}` : '',
        never.length ? `Never use: ${never.slice(0, 120).join(', ')}` : '',
    ].filter(Boolean).join('\n\n');
    return [{ role: 'system', content: system }, { role: 'user', content: user }];
}
export function parseNames(text) {
    const t = String(text || '').replace(/<think>[\s\S]*?<\/think>/gi, '');
    const a = t.indexOf('{'), b = t.lastIndexOf('}');
    if (a < 0 || b <= a) throw new Error('The model did not return a list of names. Try again.');
    const o = JSON.parse(t.slice(a, b + 1));
    const list = (v) => (Array.isArray(v) ? uniq(v.map((x) => String(x).trim().replace(/^["']|["']$/g, '')).filter((x) => x && x.length < 40)) : []);
    const r = { women: list(o.women), men: list(o.men), surnames: list(o.surnames), epithets: list(o.epithets) };
    if (!r.women.length && !r.men.length && !r.surnames.length) throw new Error('The model returned no names. Try again.');
    return r;
}
