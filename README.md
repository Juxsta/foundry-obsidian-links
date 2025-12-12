# Obsidian Links for Foundry VTT

Opens `data-obsidian` links as Obsidian URIs in journal entries. This module enables you to link your Foundry VTT journals directly to notes in your Obsidian vault.

## Why This Module?

Foundry VTT sanitizes non-HTTP/HTTPS links for security, which prevents `obsidian://` URIs from working directly. This module intercepts clicks on specially-marked links and opens them as Obsidian URIs.

## Installation

### Via Manifest URL (Recommended)

1. In Foundry VTT, go to **Add-on Modules**
2. Click **Install Module**
3. Paste this manifest URL:
   ```
   https://github.com/juxsta/foundry-obsidian-links/releases/latest/download/module.json
   ```
4. Click **Install**

### Manual Installation

1. Download the latest release zip from [Releases](https://github.com/juxsta/foundry-obsidian-links/releases)
2. Extract to `{userData}/Data/modules/obsidian-links/`
3. Enable in Module Management

## Usage

In your journal HTML content, use the `data-obsidian` attribute:

```html
<a href="#" data-obsidian="path/to/note">Open in Obsidian</a>
```

### With Custom Vault

By default, links open in a vault named "DND". To specify a different vault:

```html
<a href="#" data-obsidian="path/to/note" data-vault="MyVault">Open in Obsidian</a>
```

### Examples

```html
<!-- Open a location note -->
<a href="#" data-obsidian="Campaigns/Curse of Strahd/Locations/Village of Barovia">Village Notes</a>

<!-- Open an NPC note in a different vault -->
<a href="#" data-obsidian="NPCs/Strahd" data-vault="Campaign Notes">Strahd Details</a>
```

## Compatibility

- **Foundry VTT:** v13+
- **Game Systems:** All (system-agnostic)

This module uses vanilla JavaScript (no jQuery dependency) for maximum compatibility with Foundry v13's updated architecture.

## How It Works

1. The module registers hooks for journal sheet rendering
2. When a journal opens, it finds all `<a>` elements with `data-obsidian` attributes
3. Click handlers are attached that construct and open `obsidian://` URIs
4. The default vault is "DND" but can be overridden with `data-vault`

## License

MIT License - see [LICENSE](LICENSE) for details.

## Author

Eric Reyes ([@juxsta](https://github.com/juxsta))
