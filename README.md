# Inkwell Themes for Daena Archive

Six palettes for [Daena Archive](https://github.com/daena-archive/daena). Each has a light and dark version. The extension supplies colors only, runs no code and requests no permissions.

![The six Inkwell palettes on Daena Home, with light above dark](screenshots/overview.png)

## Choose a palette

The palettes adapt familiar color schemes for Daena’s reading surfaces, sidebar and controls. They are independent interpretations. Open a screenshot below to inspect the full-size view or [compare all twelve Writing Studio views](screenshots/writing-overview.png).

| Theme | Colors | Inspiration | Home | Writing Studio |
| --- | --- | --- | --- | --- |
| **Wisteria** | Lavender, plum and mauve | Catppuccin | [Light](screenshots/wisteria-light.png) · [Dark](screenshots/wisteria-dark.png) | [Light](screenshots/wisteria-light-writing.png) · [Dark](screenshots/wisteria-dark-writing.png) |
| **Fjord** | Slate, ice blue and cyan | Nord | [Light](screenshots/fjord-light.png) · [Dark](screenshots/fjord-dark.png) | [Light](screenshots/fjord-light-writing.png) · [Dark](screenshots/fjord-dark-writing.png) |
| **Hearth** | Parchment, walnut and amber | Gruvbox | [Light](screenshots/hearth-light.png) · [Dark](screenshots/hearth-dark.png) | [Light](screenshots/hearth-light-writing.png) · [Dark](screenshots/hearth-dark-writing.png) |
| **Wild Rose** | Blush, aubergine and rose | Rosé Pine | [Light](screenshots/wild-rose-light.png) · [Dark](screenshots/wild-rose-dark.png) | [Light](screenshots/wild-rose-light-writing.png) · [Dark](screenshots/wild-rose-dark-writing.png) |
| **Canopy** | Sage, olive gray and muted lime | Everforest | [Light](screenshots/canopy-light.png) · [Dark](screenshots/canopy-dark.png) | [Light](screenshots/canopy-light-writing.png) · [Dark](screenshots/canopy-dark-writing.png) |
| **Electric Dusk** | Indigo, cobalt and violet | Tokyo Night | [Light](screenshots/electric-dusk-light.png) · [Dark](screenshots/electric-dusk-dark.png) | [Light](screenshots/electric-dusk-light-writing.png) · [Dark](screenshots/electric-dusk-dark-writing.png) |

These screenshots show Daena’s Home and Writing Studio components rendered in WebKit with fictional project data from *The Saltwind Isles*.

## Install and switch

1. Open **Project → Extensions → Discover** in Daena Archive, refresh the catalog and search for **Inkwell Themes**. For offline installation, [download the signed package](https://github.com/daena-archive/daena-themes/releases/download/v1.0.1/inkwell-1.0.1.daenaplugin) and choose **Install from file**.
2. Review the publisher and the empty permission list, then install the extension. Version 1.0.1 also works as an update to the unsigned 1.0.0 preview.
3. Go to **Settings → General → Appearance → Theme pack** and select a palette. All six are available without enabling the extension for a project.
4. Choose **Light**, **Dark** or **System** under **Color theme**. A project with its own theme pack overrides the application choice. Select **Default** to return to Daena’s built-in colors.

### Package identity

- Publisher `com.github.daena-archive`
- Extension `com.github.daena-archive.inkwell`
- Signing key `continuity-2026-12`
- Ed25519 public key `U60S0xmyD7O7AmBzKyD4Qo/gcseBXVI2v85DNf1/hX8=`

## Build and check

The [manifest](extension/manifest.json) contains the entire extension. It targets host API 1.1 through 1.x because it uses the `accent-text` token. To test and build an unsigned development package from the repository root, use Node.js 22 or newer and npm.

```sh
node --test contrast.test.mjs
npx --package=@daena-archive/plugin-cli@0.3.0 daena-plugin validate extension
mkdir -p dist
npx --package=@daena-archive/plugin-cli@0.3.0 daena-plugin package extension --output dist/inkwell-1.0.1.daenaplugin
npx --package=@daena-archive/plugin-cli@0.3.0 daena-plugin validate dist/inkwell-1.0.1.daenaplugin
```

The tests check text, action labels, sidebar controls and status messages against their backgrounds. When editing a palette, also check the selected row, keyboard focus and an open manuscript in both modes. Keep the theme IDs stable so saved choices still resolve.
