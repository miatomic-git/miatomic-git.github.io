# Michelle Vuckovich’s website

Everything you’ll want to change is in the [`content`](content) folder. To edit a file on GitHub, open it, click the pencil icon, make your change, then click **Commit changes**. The site updates by itself a few minutes later.

Everything here is public, so leave out anything private.

## Where things live

| To change | Open |
| --- | --- |
| The home page sentence and featured projects | `content/pages/home.md` |
| Your bio | `content/pages/about.md` |
| The Emu Misery blurb and excerpt | `content/pages/emu-misery.md` |
| A project | its file in `content/projects` |
| Photos | `content/photos` |

## Choose the featured projects

In `content/pages/home.md`, edit the list under `featured`. Use project file names without `.md`. The first one is shown largest.

## Add a project

1. Upload its pictures to `content/photos` (**Add file > Upload files**).
2. In `content/projects`, choose **Add file > Create new file** and name it something like `my-new-game.md`.
3. Paste this in and change the words:

```
---
title: "My New Game"
role: "Senior Producer"
client: "Studio name"
date: "2026"
category: "Console games"
type: "Video game"
link: "https://example.com"
photos:
  - ../photos/my-new-game-1.jpg
  - ../photos/my-new-game-2.jpg
---

A few sentences about the project.
```

- `category` must be exactly one of: Console games, Mobile and web, Branded games, Museums and tours, Magazines.
- The first photo is the main one. Photo names must match the uploaded files exactly, including capital letters.
- Only `title` and `category` are required. Delete any other line you don’t need.
- `link` adds a “Play the game” button.

If a change doesn’t show up, open the **Actions** tab. A red cross means there’s a typo in the file, and the old version of the site stays up until it’s fixed.

## Run it on your own computer

With Node.js 24 installed: `npm install`, then `npm run dev`.
