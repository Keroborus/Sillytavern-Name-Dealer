// Name pools and the draw. No SillyTavern imports, so it can be tested on its own.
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

// Names language models reach for. Never dealt; your own list adds to these.
export const OVERUSED = new Set(w(`elara lyra kael aria seraphina marcus elena maya sarah chen elias lily emily thaddeus isabella priya amara zara thorne voss blackwood whitmore ashford hargrove vance sterling mercer okafor vasquez reyes patel kowalski castellano hale luna nova orion jaxon silas ezra kai leo finn aiden liam ethan sophia olivia emma amelia clara eleanor evelyn margaret rosa marisol mira isolde sage ravenna cassius lucian dmitri rodriguez martinez nakamura tanaka delgado osei mbeki astrid freya bjorn erik ingrid sigrid`));

export const POOLS = {
    modern: 'Modern American', british: 'British', victorian: 'Victorian', norse: 'Asgard and the Realms',
    chinese: 'Chinese / Ta Lo', celestial: 'Angels and demons', tva: 'TVA',
};

const pick = (a, rnd) => a[Math.floor(rnd() * a.length)];

function person(pool, g, rnd) {
    switch (pool) {
        case 'british': return `${pick(BRIT[g], rnd)} ${pick(BRIT.l, rnd)}`;
        case 'victorian': return `${pick(VICT[g], rnd)} ${pick(BRIT.l, rnd)}`;
        case 'chinese': return `${pick(CHINA.l, rnd)} ${pick(CHINA[g], rnd)}`;
        case 'celestial': return rnd() < 0.5 ? pick(ANGEL[0], rnd) + pick(ANGEL[1], rnd) : pick(DEMON, rnd);
        case 'tva': {
            if (rnd() < 0.6) return `Hunter ${'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.floor(rnd() * 24)]}-${10 + Math.floor(rnd() * 89)}`;
            return pick(MODERN[0].l, rnd);
        }
        case 'norse': {
            const one = (s) => (rnd() < 0.3 ? pick(NORSE[`${s}x`], rnd) : pick(NORSE[s][0], rnd) + pick(NORSE[s][1], rnd)).replace(/(.)\1\1/g, '$1$1');
            const first = one(g);
            const r = rnd();
            if (r < 0.45) return first;
            if (r < 0.8) { let dad = one('m').replace(/s+$/, ''); return `${first} ${dad}${g === 'f' ? 'sdottir' : 'sson'}`; }
            return `${first} ${pick(NORSE.by, rnd).replace('_', ' ')}`;
        }
        default: {
            let r = rnd() * MODERN.reduce((s, x) => s + x.n, 0);
            const grp = MODERN.find((x) => (r -= x.n) < 0) || MODERN[0];
            return `${pick(grp[g], rnd)} ${pick(rnd() < 0.85 ? grp.l : MODERN[0].l, rnd)}`;
        }
    }
}

const IGNORE = new Set(w('the hunter'));
const parts = (n) => n.toLowerCase().split(/[\s]+/).filter((x) => x.length > 1 && !IGNORE.has(x));

/**
 * @param {string} pool - a key of POOLS
 * @param {number} count - how many of each gender
 * @param {Set<string>} taken - lower-case words that may not appear in a name
 * @returns {{f: string[], m: string[]}}
 */
export function deal(pool, count, taken = new Set(), rnd = Math.random) {
    const out = { f: [], m: [] };
    const words = new Set();
    const initials = new Set();
    for (const g of ['f', 'm']) {
        for (let tries = 0; out[g].length < count && tries < 400; tries++) {
            const n = person(pool, g, rnd);
            const p = parts(n);
            if (p.some((x) => taken.has(x) || OVERUSED.has(x) || words.has(x))) continue;
            // different first letters while that's possible, so the set doesn't sound alike
            if (pool !== 'tva' && tries < 200 && initials.has(n[0])) continue;
            initials.add(n[0]);
            p.forEach((x) => words.add(x));
            out[g].push(n);
        }
    }
    return out;
}

/** Which pool fits the scene, from the tracker's Location and Time; null when nothing says. */
export function poolForScene(location = '', time = '') {
    const l = String(location);
    if (/\bTVA\b|Time Variance/i.test(l)) return 'tva';
    if (/\bTa[\s-]?Lo\b|\bChina\b|Beijing|Shanghai/i.test(l)) return 'chinese';
    if (/\b(New Asgard|T[øo]nsberg|Asgard|Vanaheim|Alfheim|Nidavellir|J[oö]tunheim|Muspelheim|Niflheim|Nornheim|Svartalfheim|Valhalla)/i.test(l)) return 'norse';
    if (/\b(Heaven|Hell)\b(?!['’]s)/.test(l)) return 'celestial';
    if (/\b1[89]0\d\b|\b18\d\d\b/.test(String(time))) return 'victorian';
    if (/\b(London|Soho|Mayfair|Tadfield|England|Scotland|Wales|Edinburgh|Oxford|UK|United Kingdom)\b/i.test(l)) return 'british';
    return null;
}
