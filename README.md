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

| Kind | What you get |
| --- | --- |
| Modern American | Mixed backgrounds (Anglo, Latino, Black American, African, South Asian, East and Southeast Asian, Eastern European, Middle Eastern), first and last names kept from the same background, weighted toward Anglo names |
| British | English, Scottish, Welsh and Irish first names; old regional surnames |
| Victorian | 19th-century first names with British surnames |
| Asgard and the Realms | Old Norse two-part names, patronymics (Sigrunsdottir) and bynames (the Quiet) |
| Chinese / Ta Lo | Surname first, then a two-syllable given name |
| Angels and demons | Angelic -iel names and demon names |
| TVA | Hunter designations (Hunter K-47) and plain surnames |

**Auto** picks the kind from the latest tracker's `Location` (and `Time`, for Victorian), falling back to the kind you choose when it can't tell. You can also set a kind for one chat only.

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
