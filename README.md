# Name Dealer

Language models reach for the same names again and again (Elara, Marcus, Chen, Thorne). Name Dealer takes the choice away from them: before every reply or swipe, code draws a few random names and tells the story model to use one if it names someone new.

It adds about 100 tokens to each prompt, plus about 40 for each extra kind on offer. It only calls a model when you ask it to write names for a kind.

## How it works

Before each generation it adds a short note to the prompt:

> [New names: if this reply names someone new, take the name from this list (first name alone is fine); don't invent one. Women: … Men: … Anyone else: either list. This isn't a cue to add people, and established characters keep their names.]

Every reply and every swipe gets a fresh draw. The note is skipped for quiet generations (other extensions' background calls) and Impersonate.

Names are never dealt if they:

- already appear anywhere in the chat (any capitalized word counts),
- are in the name lorebook (`~ Tracker Names` by default),
- or are on the **Never use** list (the names models overuse, plus any you add).

A drawn set also avoids repeating a first letter or a surname, so the names don't sound alike. When several kinds are on offer, no name appears in two lists.

## Where the names go in the prompt

Two settings, in the Name Dealer window under **Settings** and in its Extensions panel:

- **Names per reply:** how many women's and men's names each list holds (1–8, default 3).
- **Distance from the end of the prompt:** how many messages from the end the name list is placed (0–50, default 1). At 0 it's the very last thing the model reads; at 1 it sits just above the latest message. A bigger number, like 4, keeps the names available when the story needs a stranger without making them the last thing the model sees, which can tempt some models to bring new people in.

## Choosing the kind of names

Pick where new names come from in the Name Dealer window, or under Extensions → Name Dealer:

- **New names come from:** one kind for every chat, or **Auto**, which picks a kind from the latest tracker's location and time.
- **This chat:** a different kind, or Auto, for the open chat only.

The window shows which kind is in use right now, and why ("Auto: Market, Vanaheim").

**Auto** checks the kinds from the top of the list down and takes the first one whose *Auto picks it for* keywords match. When nothing matches, it uses the kind set under Settings → *When Auto can't tell*. Keywords can be:

- places or words, matched against the tracker's `Location` (`Vanaheim, Vanir`);
- a year range, matched against the tracker's `Time` (`1800-1909`);
- `!` and a phrase to ignore (`Hell, !Hell's Kitchen`).

Use **Move up** and **Move down** to decide which kind wins when two match. New kinds start at the top.

### Offering more than one kind

The scene's location doesn't always say where people come from: in a Brooklyn kitchen, Loki may be talking about his mother's household in Asgard. So Name Dealer can offer up to two more kinds next to the main one, each as its own labelled list, and tells the model to take the name from the list that fits where that person is from:

- **Kinds the recent messages mention** (on by default): when the last 4 messages name a place from a kind's Auto keywords, that kind is offered too. "Asgard" also matches "Asgardian" and "Asgard's", but "Hell" doesn't match "Hello". Turn it off, or change how many messages are read, under Settings.
- **Also offer in this chat:** kinds you pin for the open chat, such as *Asgard and the Realms* for a Loki chat.
- **Also offer in every chat:** the same, under Settings.

Pinned kinds come first. The window shows each kind on offer and why ("mentioned in recent messages"). Each extra kind adds about 40 tokens to the prompt.

## The Name Dealer window

Open it from the wand menu (**Name Dealer**), with `/namedealer`, from **Edit kinds and names** in its Extensions panel, or from a Yggdrasil rail button. It opens pulled out beside the chat and can be dragged, resized or expanded to full screen.

The sidebar lists every kind with how many names it can make. For each kind you can:

- **Try it:** deal a set of names, or make it the kind used for new names.
- **About this kind:** its name, a description, and the Auto keywords.
- **Names:** women's names, men's names, names for anyone, and surnames. Type or paste names separated by commas or new lines; they save when you click outside the box.
- **How names are put together:** whether the surname goes first or last, how often names get a surname, a father's name ("Bjornsdottir"), a byname ("the Quiet") or a pattern ("Hunter {L}-{NN}"), and the son and daughter endings.
- **Restore built-in lists** (built-in kinds only) or **Delete this kind**.

**New kind** adds an empty kind. **Never use** holds the names that are never dealt, whatever the kind.

### Mixes

A kind can be a **mix of other kinds** instead of having its own lists. Each name comes from one of its parts, picked by weight: a weight of 40 next to 10 comes up four times as often. *Modern American* is a mix of eight backgrounds, and *Angels and demons* is a 50/50 mix of *Angels* and *Demons*.

### Writing names with a model

Describe a kind, and a model writes names to match. For example, a *Vanir* kind described as "Norse at the root, leaning Irish and druidic; soft, nature-bound names":

1. Make a new kind, name it, and write the description.
2. Under **Write names with a model**, choose how many names per list and which model (any Connection Manager profile).
3. Click **Write names**. The new names appear for you to check. Names already in the kind or on the Never use list are left out.
4. Click **Add to the lists** or **Replace the lists**, or **Discard**.

The names are saved in your lists file, so the model is called only when you click the button.

## Built-in kinds

| Kind | How names are built | Possible names |
| --- | --- | --- |
| Modern American | A mix of 8 backgrounds: Anglo (weight 40), Latino (12), Black (12), Southern and Eastern European (9), East and Southeast Asian (8), Jewish and Middle Eastern (7), African (6), South Asian (6). Each pairs given names with its own surnames. | about 6,300 per gender |
| British | English, Scottish, Welsh and Irish given names with old regional surnames | about 2,600 per gender |
| Victorian | 19th-century given names with British surnames | about 2,300 per gender |
| Asgard and the Realms | Old Norse names, alone, with a father's name (-sson, -sdottir) or with a byname | hundreds of thousands |
| Chinese / Ta Lo | Surname first, then a two-syllable given name | about 770 per gender |
| Angels and demons | A mix of *Angels* (192 -iel and -uel names) and *Demons* (25) | about 220 |
| TVA | 60% Hunter designations (Hunter K-47), otherwise an American surname | about 2,200 |

The eight backgrounds, *Angels* and *Demons* are kinds of their own too, so you can use or edit them separately. Counts are before skipping names already in the chat.

## Where the names are kept

Your kinds and lists are saved in **`data/<your user>/user/files/name-dealer-lists.json`**, next to other extensions' data files. Updating Name Dealer doesn't touch it. Under Settings you can **Download a copy**, **Load a copy** (to move your lists to another SillyTavern), or **Start over from the built-in lists**.

`pools.js` in the extension's folder holds only the built-in lists. They're copied into the file the first time Name Dealer runs, and used again only by **Restore built-in lists** and **Start over**. Edits to `pools.js` don't change the lists you already have.

If you used the old *Never use these names* setting, those names were moved to the Never use list.

## Install

Extensions → Install extension → paste this repository's URL. Or clone it into `public/scripts/extensions/third-party/`.

## Commands

- `/names` deals names from the kind in use; `/names norse` or `/names vanir` from a kind, by its key or name.
- `/namedealer` opens the window.

## Checking it works

There's no pop-up. Type `/names` to see a draw, or look for `NAME_DEALER` in Prompt Inspector. The real sign is new characters getting names you haven't seen before.

## Works with

- **Tracker Enhanced**, for Auto's location and time (optional).
- A name lorebook such as `~ Tracker Names`, so names already given to characters aren't dealt again (optional).
- A Connection Manager profile, for writing names with a model (optional).
