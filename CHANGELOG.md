# Changelog

## 2026.12.1

- Changed: no change to what the plugin does. The code that opens your app on Mac, Windows and Linux now passes Obsidian's automated plugin review without warnings.
- Changed: the README and documentation explain why the plugin starts another program, which Obsidian's review flags as running shell commands.

## 2026.11.1

- Added a ribbon icon for the command. On mobile you can now add it to the quick-access menu under Settings → Appearance → Ribbon menu configuration. On desktop you can hide the icon by right-clicking the ribbon.
- Added: on iPhone and iPad, choose your app under **App**: iA Writer, Textastic, or **Custom link** for any app with a link that opens files (with `{path}`, `{fullPath}` or `{vault}` where the note goes). The settings show the setup step for the app you choose. If you'd already set an iA Writer Location, it keeps working.
- Changed: no app is chosen by default anymore. On a Mac the app used to start out as iA Writer; if you never changed it, enter it under Settings → Open With App.

## 2026.10.2

- Fixed: on Mac, Windows and Linux the command did nothing in 2026.10.1. It now opens the note in your app again.

## 2026.10.1

- First release: a command that opens the current file in another app. On Mac you name the app, on Windows you give the program's path, on Linux the command, and on iOS the iA Writer Location that holds your vault. Each kind of device keeps its own setting, so a synced vault works everywhere.
