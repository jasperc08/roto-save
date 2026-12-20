# Roto-Save

Roto-Save creates experimental English Nintendo DS checkpoints for shiny hunts. It runs in the browser. A trainer name, gender and trainer IDs are written to a fresh 512 KiB raw save, with both save copies and their checksums. No personal save, ROM, account or upload is required.

The three Ranger games use experimental 256 KiB donors. In Ranger, select **Ranger Net → Check the Egg → Send message**. In Shadows of Almia and Guardian Signs, select **Ranger Net → Send a Pokémon**. These saves have no playable story. Avoid Continue and New Game. Wireless receipt is unverified.

## Use a local build

1. Open docs/index.html in a current browser with Web Crypto and gzip DecompressionStream support. Keep the templates folder beside it. You can also serve the site locally with `python3 -m http.server 8000 --bind 127.0.0.1 --directory docs` and visit [localhost](http://127.0.0.1:8000/).
2. Select the exact game and preset, then enter a trainer name for main-series games. Review the helper level and party before downloading.
3. Import the raw .sav into an isolated emulator profile. Use the emulator’s raw save import command when needed. On TWiLight Menu++, match the ROM basename and the configured save directory, usually the sibling saves folder. Never overwrite an original.
4. For main-series games, save in game and restart to check persistence. Keep a separate untouched copy of the download for another attempt.

## How downloads work

The browser loads one game pack from `templates/` when you request a main-series save. It decompresses and verifies the selected checkpoint, writes your trainer details, updates checksums and creates the download locally. Event Pokémon are already in the relevant checkpoints. Ranch also loads a resident pool. The original Ranger loads its own settings pack. The two sequels use built-in save writers. Trainer details stay in your browser.

## Replace the logo

Export one square SVG from Figma as [docs/mark.svg](docs/mark.svg). Keep its viewBox, outline any lettering and use a transparent background. The header and favicon share this file. The site adds the Roto-Save name beside the icon. Replace the file and reload to preview it.

## GitHub Pages

Serve the docs folder from the main branch. No build command is needed. See the [change history](CHANGELOG.md).

## License

Copyright © 2026 Roto-Save. The original website code is [MIT licensed](LICENSE). Template data and game assets are excluded. See [third-party notices](THIRD_PARTY_NOTICES.md).

This is an unofficial fan project. Pokémon and related rights belong to their respective owners.
