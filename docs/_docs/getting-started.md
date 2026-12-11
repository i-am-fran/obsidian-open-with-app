---
title: Get Started
slug: getting-started
order: 1
headings:
  - id: install
    label: Install Open With App
  - id: first-steps
    label: Open your first note
---

Open With App adds one command to Obsidian: open the note you're looking at in any other app. Both apps edit the same file.

### Install Open With App {#install}

You need Obsidian 1.13.0 or newer. Open With App works on Mac, Windows, Linux, iPhone and iPad, and is tested on macOS and iOS. Android isn't supported.

To install Open With App:

1. Open **Settings** → **Community plugins** → **Browse**.
2. Search for **Open With App**.
3. Click **Install**, and then **Enable**.

<div class="actions not-prose">
  <a class="button button--primary" href="https://obsidian.md/plugins?id=open-with-app">Install in Obsidian{% include arrow-icon.html %}</a>
</div>

Other ways to install:

- **BRAT:** add `i-am-fran/obsidian-open-with-app` in the BRAT plugin to get every release as soon as it's out.
- **By hand:** download `main.js` and `manifest.json` from the [latest release](https://github.com/i-am-fran/obsidian-open-with-app/releases/latest) into `<vault>/.obsidian/plugins/open-with-app/`, and then turn on Open With App under **Settings** → **Community plugins**. To check the files were built from this repository, run `gh attestation verify main.js --repo i-am-fran/obsidian-open-with-app`.

### Open your first note {#first-steps}

To open a note in your app:

1. Choose [your app](#your-app) under **Settings** → **Open With App**.
2. Give **Open current file in…** a shortcut under **Settings** → **Hotkeys**.
3. Open a note and press the shortcut.
