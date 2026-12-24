# SONORA

SONORA is a Windows-focused desktop music companion with a Vitrine-inspired dark Liquid Glass interface. It is an independent companion interface, not a Spotify client replacement.

## Current experience

- Desktop workspace with glass sidebar, contextual player rail and persistent playback dock
- Responsive layout, search, local liked-tracks library and queue management
- Accent color, glass material and visualizer preferences
- Keyboard shortcuts: Space (play/pause), Alt + Arrow keys (track navigation), Ctrl + K (search)
- Electron desktop shell with context isolation, sandboxing and external-link restrictions
- Windows packaging targets for an NSIS installer and a portable executable

## Run in a browser

Open `index.html` in a modern browser, or serve this folder with a static web server.

## Run as a desktop app

Requires Node.js 20 or newer and npm.

```bash
npm install
npm start
```

## Build for Windows

```bash
npm install
npm run dist:win
```

Build output is written to `release/`. The installer and portable executable can also be built separately with `npm run dist:win:installer` and `npm run dist:win:portable`.

Run JavaScript syntax checks with `npm test`.

## Current limitations

The interface still runs in demo mode. Spotify OAuth, live playback, a personal Spotify library and synchronized lyrics are not connected. Playback controls demonstrate the intended UI and do not start audio. A licensed lyrics provider is required before displaying commercial song lyrics. The Windows packaging configuration is in place, but a release build must complete on a Windows runner before a distributable is verified.

## Next engineering milestones

1. Complete and verify the Windows installer and portable build.
2. Add Spotify Authorization Code with PKCE and use only currently supported Spotify APIs / playback capabilities.
3. Connect current-track metadata and playback state.
4. Integrate a properly licensed lyrics provider.
5. Add automated UI and accessibility checks.

Never place a Spotify client secret in frontend code. Review Spotify's current developer terms and API requirements before implementing playback or lyrics features.

## Project structure

- `index.html` — desktop app structure
- `styles.css` — responsive Liquid Glass-inspired styling
- `app.js` — demo interactions, queue, local preferences and library
- `electron/main.cjs` — secure Electron main process
- `electron/preload.cjs` — minimal isolated desktop bridge
