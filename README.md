# SONORA

SONORA is a desktop-first music companion prototype for Windows, inspired by the dark Liquid Glass visual language of Vitrine. It is an independent companion interface, not a Spotify client replacement.

## Current experience

- Desktop workspace with glass sidebar, contextual player rail and persistent playback dock
- Responsive layout for smaller screens
- Always-visible lyrics preview area (provider integration still pending)
- Search with genre filters
- Local liked-tracks library
- Queue management and track selection
- Accent color, glass material and visualizer preferences
- Keyboard shortcuts: Space (play/pause), Alt + Arrow keys (track navigation), Ctrl + K (search)

## Current limitations

The interface currently runs in demo mode. Spotify OAuth, live playback, personal Spotify library and synchronized lyrics are not connected. Playback controls demonstrate the intended UI and do not start audio. A licensed lyrics provider is required before displaying commercial song lyrics.

## Run locally

Open `index.html` in a modern browser, or serve this folder with a static web server.

## Next engineering milestones

1. Package the web interface as a Windows desktop app (Electron or Tauri).
2. Add Spotify Authorization Code with PKCE and use only supported Spotify APIs / playback capabilities.
3. Connect current-track metadata and playback state.
4. Integrate a properly licensed lyrics provider.
5. Add automated UI and accessibility checks.

Never place a Spotify client secret in frontend code. Review Spotify's current developer terms and API requirements before implementing playback or lyrics features.

## Project structure

- `index.html` — desktop app structure
- `styles.css` — responsive Liquid Glass-inspired styling
- `app.js` — demo interactions, queue, local preferences and library
