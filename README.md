# SONORA

An iPad-first music companion interface with a dark silver glass aesthetic.

## Current milestone

This repository currently contains the visual prototype:
- Landscape-friendly iPad layout
- Compact vinyl and track information at the top
- Lyrics area in the center
- Artist information side panel
- Playback control mockup and animated stereo-style visualizer
- Responsive mobile layout

**Important:** The current player, lyrics, track details and visualizer are demo UI. Spotify authentication, playback, live metadata and a licensed lyrics provider are not connected yet.

## Run locally

Open `index.html` in a browser, or serve this folder with any static web server.

## Publish with GitHub Pages

1. Open repository **Settings**.
2. Select **Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch **main** and folder **/(root)**.
5. Save, then open the published URL shown on the Pages screen.

## Next milestones

1. Verify the layout on iPad Safari in landscape.
2. Add Spotify OAuth using Authorization Code with PKCE. Never put a client secret in frontend code.
3. Connect Spotify Web API and Web Playback SDK.
4. Evaluate a properly licensed lyrics provider.

Spotify's Web Playback SDK supports iOS browsers but has autoplay and playback-transfer limitations. See the [official getting started guide](https://developer.spotify.com/documentation/web-playback-sdk/tutorials/getting-started).

## Project structure

- `index.html` page structure
- `styles.css` visual design and responsive layout
- `app.js` prototype interactions