---
title: Questions & Support
slug: more
order: 5
headings:
  - id: faq
    label: Frequent questions
  - id: feedback
    label: Feedback and contributing
  - id: support
    label: Get help
---

### Frequent questions {#faq}

**iA Writer opens an empty document instead of my note.**

The **Location** setting doesn't match the Location's name in iA Writer. Check spelling and capitals.

**The command still shows the old app's name.**

Restart Obsidian after changing the app.

**The plugin review says it runs shell commands. Is that safe?**

On Mac, Windows and Linux, Open With App opens the other app by starting it as a program, using Node's `child_process`, which is what the warning refers to. It only ever runs the app you chose in settings, with the current file's path as its argument, and only when you run the command. No shell is involved, so file names can't be read as commands. On iOS it opens apps through their links instead.

### Feedback and contributing {#feedback}

Open With App is tested on macOS and iOS. If you use it on Windows or Linux, or with an app that needs a custom link, I'd like to hear how it goes. [Open an issue](https://github.com/i-am-fran/obsidian-open-with-app/issues) for bugs and feedback. Pull requests are welcome too.

### Get help {#support}

Open With App is free. If it helps you, you can [buy me a coffee](https://www.buymeacoffee.com/iamfran). Changes are in the [changelog](https://github.com/i-am-fran/obsidian-open-with-app/blob/main/CHANGELOG.md), and it's [MIT licensed](https://github.com/i-am-fran/obsidian-open-with-app/blob/main/LICENSE).
