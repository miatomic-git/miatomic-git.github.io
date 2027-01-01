# Michelle Vuckovich’s website

Everything you’ll want to change is in the [`content`](content) folder. To edit a file on GitHub, open it, click the pencil icon, make your change, then click **Commit changes**. The site updates by itself a few minutes later.

Everything here is public, so leave out anything private.

## Where things live

| To change | Open |
| --- | --- |
| The home page sentence | `content/pages/home.md` |
| A section’s story and its two home page projects | its file in `content/sections` |
| Your bio | `content/pages/about.md` |
| The Emu Misery blurb and excerpt | `content/pages/emu-misery.md` |
| A project | its file in `content/projects` |
| Photos | `content/photos` |
| Videos | `content/videos` |
| Museum and company logos | `content/logos` |

## Choose the featured projects

Open the section’s file in `content/sections` and edit the list under `featured`. Use two project file names, without `.md`.

## Add a project

1. Upload its pictures to `content/photos` (**Add file > Upload files**).
2. In `content/projects`, choose **Add file > Create new file** and name it something like `my-new-game.md`.
3. Paste this in and change the words:

```
---
title: "My New Game"
role: "Senior Producer"
company: "Studio name"
client: "Client name"
date: "2026"
category: "Console games"
type: "Video game"
link: "https://example.com"
linkText: "Play the game"
photos:
  - ../photos/my-new-game-1.jpg
  - ../photos/my-new-game-2.jpg
---

A few sentences about the project.
```

- `category` must be exactly one of these, and it decides which section the project appears in:
  - Video Games: `Console games`, `Mobile and web`, `Branded games`
  - Audio Tours: `Audio tours`
  - Editorial and Writing: `Editorials and articles`, `Game books`
- The first photo is the main one. The project page shows them in the order you list them, and visitors can click one to enlarge it. Photo names must match the uploaded files exactly, including capital letters.
- Only `title` and `category` are required. Delete any other line you don’t need.
- `company` is who Michelle worked for, and `client` is who it was made for. Use either or both.
- `link` adds a link, and `linkText` is what it says.
- To show a logo, upload it to `content/logos` and add `logo: ../logos/file-name.png`.
- To add a video, upload an `.mp4` smaller than 25 MB to `content/videos` and add `video: ../videos/file-name.mp4`. For a YouTube video, skip the upload and paste its link instead: `video: https://www.youtube.com/watch?v=...`. It comes first, before the photos. To choose the still shown before it plays, add `videoPicture: ../photos/file-name.jpg`; otherwise the first photo is used.
- If a photo needs a credit, add `photoCredit: "Photo: Name, license"`.

If a change doesn’t show up, open the **Actions** tab. A red cross means there’s a typo in the file, and the old version of the site stays up until it’s fixed.

## Run it on your own computer

With Node.js 24 installed: `npm install`, then `npm run dev`.
