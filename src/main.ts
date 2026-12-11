import { FileSystemAdapter, Notice, Platform, Plugin } from 'obsidian';
import { DEFAULT_SETTINGS, appLabel, desktopLaunch, iosUrl, type Launch, type OpenWithAppSettings } from './opener';
import { currentPlatform } from './platform';
import { OpenWithAppSettingTab } from './settings';

/** One command that opens the active file in another app. */
export default class OpenWithAppPlugin extends Plugin {
	settings: OpenWithAppSettings = { ...DEFAULT_SETTINGS };

	async onload(): Promise<void> {
		await this.loadSettings();
		this.addSettingTab(new OpenWithAppSettingTab(this.app, this));

		// The name is fixed when the plugin loads, so a renamed app shows up after a restart.
		const name = `Open current file in ${appLabel(currentPlatform(), this.settings)}`;
		this.addCommand({
			id: 'open-current-file',
			name,
			callback: () => void this.openCurrentFile(),
		});
		// A ribbon icon is what lists the action under the mobile ribbon menu configuration
		// (Settings → Appearance), so it can go in the mobile quick-access menu.
		this.addRibbonIcon('external-link', name, () => void this.openCurrentFile());
	}

	async loadSettings(): Promise<void> {
		this.settings = { ...DEFAULT_SETTINGS, ...((await this.loadData()) as Partial<OpenWithAppSettings> | null) };
	}

	async saveSettings(): Promise<void> {
		await this.saveData(this.settings);
	}

	private async openCurrentFile(): Promise<void> {
		const file = this.app.workspace.getActiveFile();
		if (!file) {
			new Notice('No file is open.');
			return;
		}

		const platform = currentPlatform();
		if (platform === 'ios') {
			// The iOS adapter has getFullPath too, but FileSystemAdapter is desktop-only, so check for the method.
			const adapter = this.app.vault.adapter as { getFullPath?: (path: string) => string };
			const url = iosUrl(this.settings, {
				path: file.path,
				fullPath: adapter.getFullPath?.(file.path) ?? '',
				vault: this.app.vault.getName(),
			});
			if (!url) {
				new Notice("Choose an app and finish setting it up in this plugin's settings first.");
				return;
			}
			window.open(url);
			return;
		}

		const adapter = this.app.vault.adapter;
		if (platform === 'other' || !(adapter instanceof FileSystemAdapter)) {
			new Notice("This plugin can't open other apps on this device.");
			return;
		}

		const launch = desktopLaunch(platform, this.settings, adapter.getFullPath(file.path));
		if (!launch) {
			new Notice("Choose an app in this plugin's settings first.");
			return;
		}

		const child = await spawnDetached(launch);
		if (!child) return;
		child.on('error', (err) => new Notice(`Couldn't open ${appLabel(platform, this.settings)}: ${err.message}`));
		if (platform === 'mac') {
			// `open -a` returns straight away, with 1 when macOS can't find an app by that name.
			// On Windows and Linux the editor itself is the child, so its exit code means nothing here.
			child.on('exit', (code) => {
				if (code) new Notice(`Couldn't open ${appLabel(platform, this.settings)}. Check the app name in this plugin's settings.`);
			});
		}
		child.unref();
	}
}

/** The parts of Node's ChildProcess this plugin uses. */
interface DetachedChild {
	/** Listens for the app failing to start. */
	on(event: 'error', listener: (err: Error) => void): this;
	/** Listens for the process ending, with its exit code. */
	on(event: 'exit', listener: (code: number | null) => void): this;
	/** Lets Obsidian carry on without waiting for the process. */
	unref(): void;
}

/** The part of Node's child_process module this plugin uses. */
interface ChildProcessModule {
	/** Starts a program with its arguments, without a shell. */
	spawn: (command: string, args: string[], options: { detached: boolean; stdio: 'ignore' }) => DetachedChild;
}

// child_process is loaded here rather than imported at the top, because it doesn't exist on iOS.
// It's typed with the interfaces above rather than @types/node, which Obsidian's plugin review doesn't install:
// without them, everything from child_process is `any` there.
// The lint rule wants the desktop check as the function's first statement.
async function spawnDetached(launch: Launch): Promise<DetachedChild | null> {
	if (!Platform.isDesktop) {
		return null;
	}
	const { spawn } = (await import('child_process')) as ChildProcessModule;
	return spawn(launch.command, launch.args, { detached: true, stdio: 'ignore' });
}
