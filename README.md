# Open With App

Open With App lets you keep Obsidian as your default Markdown app, and open the note you're looking at in any other app with a keyboard shortcut.

- **[Install in Obsidian](https://obsidian.md/plugins?id=open-with-app)**
- **[Documentation](https://i-am-fran.github.io/obsidian-open-with-app/)**
- **[Report a bug](https://github.com/i-am-fran/obsidian-open-with-app/issues)**

<a href="https://www.buymeacoffee.com/iamfran" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="41" width="148"></a>

I use it to write in [iA Writer](https://ia.net/writer). Obsidian is where my notes live, but when I want to focus on one of them, I press a shortcut and it opens in iA Writer, away from the sidebars, links and plugins. Both apps edit the same file, so whatever I write there is in Obsidian straight away.

It's tested on macOS and iOS. Windows and Linux should work too, and feedback and contributions are welcome.

## How it works

Choose your app under **Settings** → **Open With App**, give the command **Open current file in…** a shortcut under **Settings** → **Hotkeys**, and press it with a note open. There's also a ribbon button, which on iPhone and iPad you can add to the quick-access menu.

Each kind of device keeps its own app, so one synced vault works everywhere:

| Device  | What you enter                          | Example                              |
| ------- | --------------------------------------- | ------------------------------------ |
| Mac     | The app's name                          | `Typora`                             |
| Windows | The full path to the program            | `C:\Program Files\Typora\Typora.exe` |
| Linux   | The command                             | `ghostwriter`                        |
| iOS     | iA Writer, Textastic, or any app's link | Textastic                            |

On iOS, Obsidian can only open other apps through their links, so the settings walk you through setting up the app you choose. Android isn't supported.

## Installation

You need Obsidian 1.13.0 or newer. Open With App works on Mac, Windows, Linux, iPhone and iPad.

To install Open With App:

1. Open **Settings** → **Community plugins** → **Browse**.
2. Search for **Open With App**.
3. Click **Install**, and then **Enable**.

Then [choose your app](https://i-am-fran.github.io/obsidian-open-with-app/docs.html#your-app).

Other ways to install:

- **BRAT:** add `i-am-fran/obsidian-open-with-app` in the BRAT plugin to follow every release as soon as it's published.
- **By hand:** download `main.js` and `manifest.json` from the [latest release](https://github.com/i-am-fran/obsidian-open-with-app/releases/latest), put them in `<vault>/.obsidian/plugins/open-with-app/`, and then turn on Open With App in **Settings** → **Community plugins**. To check the files were built from this repository, run `gh attestation verify main.js --repo i-am-fran/obsidian-open-with-app`.

## Settings

In **Settings** → **Open With App** you choose the app for the device you're on, and on iOS how to reach it. The documentation explains [what to enter on each device](https://i-am-fran.github.io/obsidian-open-with-app/docs.html#your-app).

## Security

On Mac, Windows and Linux, Open With App opens the other app by starting it as a program, using Node's `child_process`. That's why Obsidian's review flags it as running shell commands. It only ever runs the app you chose in settings, with the current file's path as its argument, and only when you run the command. No shell is involved, so file names can't be read as commands. On iOS it opens apps through their links instead.

## Support

Found a bug, or tried it on Windows or Linux? [Open an issue](https://github.com/i-am-fran/obsidian-open-with-app/issues). Pull requests are welcome too.

Open With App is free. If it helps you, you can buy me a coffee:

<a href="https://www.buymeacoffee.com/iamfran" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="60" width="217"></a>

## Development

```
npm install
npm run dev     # watch build to main.js
npm run build   # type-check and production build
npm test        # vitest
npm run lint    # eslint
npm run format  # prettier
```

Changes are listed in the [changelog](CHANGELOG.md).

## License

MIT. See [LICENSE](LICENSE).

## Made with AI

Part of this project has been developed with the help of AI. I'm improving my development skills and it's helping me to learn new skills and review my code. If you don't like it, I understand your stance.
