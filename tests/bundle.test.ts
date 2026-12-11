import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import process from 'node:process';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

// Obsidian can't resolve Node modules through a native import(), only through require().
// A plain `await import("child_process")` left in main.js fails at runtime with
// "Failed to resolve module specifier 'child_process'".
/** A production build of the plugin, made in a temporary folder so the main.js you're working with stays. */
function productionBundle(): string {
	const dir = mkdtempSync(join(tmpdir(), 'open-with-app-'));
	const outfile = join(dir, 'main.js');
	try {
		execFileSync('node', ['esbuild.config.mjs', 'production'], { stdio: 'ignore', env: { ...process.env, BUNDLE_TEST_OUTFILE: outfile } });
		return readFileSync(outfile, 'utf8');
	} finally {
		rmSync(dir, { recursive: true, force: true });
	}
}

describe('built main.js', () => {
	it('loads child_process with require, not a native import()', () => {
		const bundle = productionBundle();
		expect(bundle).not.toMatch(/import\(\s*["']child_process["']\s*\)/);
		expect(bundle).toMatch(/require\(\s*["']child_process["']\s*\)/);
	});
});
