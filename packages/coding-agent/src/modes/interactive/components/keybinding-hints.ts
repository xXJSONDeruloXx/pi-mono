/**
 * Utilities for formatting keybinding hints in the UI.
 */

import { getKeybindings, type Keybinding, type KeyId } from "@mariozechner/pi-tui";
import { theme } from "../theme/theme.js";

const isMac = process.platform === "darwin";

/**
 * Translate key identifiers for display on the current platform.
 * On macOS, `alt` is shown as `option` to match the physical key label.
 */
function displayKey(keyId: KeyId): string {
	if (isMac) return keyId.replaceAll("alt", "option");
	return keyId;
}

function formatKeys(keys: KeyId[]): string {
	if (keys.length === 0) return "";
	if (keys.length === 1) return displayKey(keys[0]!);
	return keys.map(displayKey).join("/");
}

/**
 * Translate a raw key string for display (for use in hardcoded hint text).
 * Replaces `alt` with `option` on macOS. Case-insensitive.
 */
export function displayKeyString(text: string): string {
	if (!isMac) return text;
	return text.replaceAll(/\bAlt\b/gi, (match) => (match[0] === "A" ? "Option" : "option"));
}

export function keyText(keybinding: Keybinding): string {
	return formatKeys(getKeybindings().getKeys(keybinding));
}

export function keyHint(keybinding: Keybinding, description: string): string {
	return theme.fg("dim", keyText(keybinding)) + theme.fg("muted", ` ${description}`);
}

export function rawKeyHint(key: string, description: string): string {
	return theme.fg("dim", key) + theme.fg("muted", ` ${description}`);
}
