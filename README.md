# Name Dealer

Language models reach for the same names again and again (Elara, Marcus, Chen, Thorne). Name Dealer takes the choice away from them: before every reply or swipe, code draws a few random names and tells the story model to use one if it names someone new.

It makes **no model calls** of its own and adds about 100 tokens to each prompt.

## How it works

Before each generation it adds a short note to the prompt:

> [New names: if this reply names someone new, take the name from this list (first name alone is fine); don't invent one. Women: … Men: … Anyone else: either list. This isn't a cue to add people, and established characters keep their names.]

Every reply and every swipe gets a fresh draw. The note is skipped for quiet generations (other extensions' background calls) and Impersonate.

Names are never dealt if they:

- already appear anywhere in the chat (any capitalized word counts),
- are in the name lorebook (`~ Tracker Names` by default),
- are on the built-in list of names models overuse,
- or are on your own ban list.

A drawn set also avoids repeating a first letter, so the names don't sound alike.

## Kinds of names

| Kind | How names are built | From | Possible names |
| --- | --- | --- | --- |
| Modern American | First name + surname from the same background, with a 15% chance of an Anglo surname instead | 8 backgrounds: 182 women's names, 181 men's, 188 surnames | about 28,000 |
| British | First name + surname | 50 women's, 50 men's, 52 surnames | about 5,200 |
| Victorian | 19th-century first name + a British surname | 44 women's, 45 men's, the British surnames | about 4,600 |
| Asgard and the Realms | A two-part Old Norse name (or a whole one), alone, with a patronymic (-sdottir / -sson) or with a byname (the Quiet) | Women: 35 openings × 16 endings + 29 whole names; men: 36 × 18 + 30; 18 bynames | tens of thousands |
| Chinese / Ta Lo | Surname first, then a two-syllable given name | 32 surnames, 24 women's, 24 men's | about 1,500 |
| Angels and demons | Half angelic (an opening + -iel, -uel…), half demon names | 24 openings × 8 endings, 25 demon names | about 220 |
| TVA | 60% Hunter designations (Hunter K-47), otherwise an Anglo surname | 24 letters × 89 numbers, 66 surnames | about 2,200 |

The modern backgrounds and how often each is drawn (the weights add to 100):

| Background | Weight | Women | Men | Surnames |
| --- | --- | --- | --- | --- |
| Anglo / general American | 40 | 64 | 64 | 66 |
| Latino | 12 | 20 | 20 | 22 |
| Black American | 12 | 20 | 20 | 20 |
| West and East African | 6 | 14 | 14 | 14 |
| South Asian | 6 | 14 | 14 | 14 |
| East and Southeast Asian, Filipino, Hawaiian | 8 | 17 | 17 | 20 |
| Southern and Eastern European | 9 | 17 | 17 | 17 |
| Jewish, Arab, Persian, Armenian | 7 | 16 | 15 | 15 |

These are counts before skipping. Names already in the chat, the name lorebook, the overused list (76 names) or your ban list are never dealt, so the real choice shrinks a little as a story goes on.

**Auto** picks the kind from the latest tracker's `Location` (and `Time`, for Victorian), falling back to the kind you choose when it can't tell. You can also set a kind for one chat only.

| Kind | Picked when the location mentions |
| --- | --- |
| TVA | TVA, Time Variance |
| Chinese / Ta Lo | Ta Lo, China, Beijing, Shanghai |
| Asgard and the Realms | Asgard, New Asgard, Tønsberg, Vanaheim, Alfheim, Nidavellir, Jotunheim, Muspelheim, Niflheim, Nornheim, Svartalfheim, Valhalla |
| Angels and demons | Heaven, Hell (not "Hell's Kitchen") |
| Victorian | the Time is in the 1800s or 1900–1909 |
| British | London, Soho, Mayfair, Tadfield, England, Scotland, Wales, Edinburgh, Oxford, UK |

## Where the names live

Every list is in **`pools.js`**, in this extension's folder (`public/scripts/extensions/third-party/SillyTavern-Name-Dealer/pools.js`). Nothing is stored in your settings or a lorebook, so editing that file is the only way to change the lists.

| In `pools.js` | Holds |
| --- | --- |
| `MODERN` | The modern backgrounds: each has a weight `n`, women's names `f`, men's names `m` and surnames `l` |
| `BRIT`, `VICT` | British and Victorian first names (Victorian uses `BRIT`'s surnames) |
| `NORSE` | Name openings and endings, whole names (`fx`, `mx`) and bynames (`by`) |
| `CHINA` | Surnames `l` and given names `f`, `m` |
| `ANGEL`, `DEMON` | Angelic openings and endings, demon names |
| `OVERUSED` | Names models overuse, which are never dealt |
| `POOLS` | The kinds shown in the settings and accepted by `/names` |
| `person()` | How each kind puts a name together |
| `poolForScene()` | Which kind Auto picks for a location |

Each list is written as one block of text between backticks, with names separated by spaces or line breaks.

## Adding names

Open `pools.js` in a text editor, find the list, and type the new names into it, separated by spaces. Save the file and refresh SillyTavern.

- A name with a space in it needs a hyphen (`Mei-Ling`). In Norse bynames, use an underscore where the space goes (`the_Quiet`); it's shown as a space.
- Duplicates do no harm, but they make that name come up more often.
- To stop a name ever being dealt, add it (in lower case) to `OVERUSED`, or to **Never use these names** in the settings if it's only for you.

## Adding a new kind

Three short edits in `pools.js`, plus an optional fourth. For example, Japanese names:

1. **Add the lists**, next to the others:
   ```js
   const JAPAN = {
       f: w(`Akiko Chiyo Haruka Kaede Mitsuko Noriko Sachiko Tomoe Yuriko`),
       m: w(`Daisuke Goro Hiroshi Isamu Kenta Masaru Shinji Tadashi Yoshio`),
       l: w(`Aoki Fujita Hasegawa Ishikawa Kobayashi Matsuda Nakagawa Okada Yamamoto`),
   };
   ```
2. **Name the kind** in `POOLS`. The key is what you type after `/names`; the label is what the settings show:
   ```js
   japanese: 'Japanese',
   ```
3. **Say how a name is built**, as a new `case` in `person()`, before `default:`:
   ```js
   case 'japanese': return `${pick(JAPAN.l, rnd)} ${pick(JAPAN[g], rnd)}`;
   ```
   `g` is `'f'` or `'m'`; `pick(list, rnd)` takes one name at random. This puts the surname first; swap the two for given name first.
4. **Optional: let Auto pick it** with a line in `poolForScene()`, above the British line:
   ```js
   if (/\b(Japan|Tokyo|Kyoto|Osaka)\b/i.test(l)) return 'japanese';
   ```

Save, refresh SillyTavern, and check it with `/names japanese`. The new kind appears in the settings' dropdowns on its own.

If you update Name Dealer from its repository, your edits to `pools.js` can be overwritten or cause a merge conflict, so keep a copy of anything you add.

## Install

Extensions → Install extension → paste this repository's URL. Or clone it into `public/scripts/extensions/third-party/`.

## Settings

Extensions → **Name Dealer**:

- Turn it on or off.
- Kind of names, the fallback for Auto, and a per-chat override.
- Names per reply (1–8 of each gender; default 3).
- Names to never use.
- **Show me some names** to preview a draw.

## Checking it works

There's no pop-up. Type `/names` (or `/names norse`, `/names british`…) to see a draw, or look for `NAME_DEALER` in Prompt Inspector. The real sign is new characters getting names you haven't seen before.

## Works with

- **Tracker Enhanced**, for Auto's location and time (optional).
- A name lorebook such as `~ Tracker Names`, so names already given to characters aren't dealt again (optional).
