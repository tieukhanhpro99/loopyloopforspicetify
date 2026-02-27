# Loopy Loop — Spicetify Extension

A Spicetify extension that lets you set a loop region on Spotify's progress bar — useful for practicing music, transcribing, or repeating a specific section of a track.

Originally created by [khanhas](https://github.com/khanhas). Updated to v0.3 for compatibility with modern Spicetify (2.x) and current Spotify UI with the help of [Claude](https://claude.ai) (Anthropic).

## Usage

1. Play any track
2. **Right-click** anywhere on the playback progress bar
3. A context menu appears with three options:
   - **Set start** — marks the loop start point at the position you right-clicked
   - **Set end** — marks the loop end point at the position you right-clicked
   - **Reset** — clears the loop region
4. The loop region is shown with `[` and `]` markers on the progress bar
5. Playback will automatically loop back to the start point whenever it reaches the end point
6. The loop resets automatically when the track changes

## Installation

### Prerequisites
- [Spicetify](https://spicetify.app/) v2.x installed

### Steps

1. Download `loopyLoop.js` and place it in your Spicetify extensions folder:
   ```
   %LOCALAPPDATA%\spicetify\Extensions\       (Windows)
   ~/.config/spicetify/Extensions/            (Linux/macOS)
   ```

2. Enable the extension:
   ```bash
   spicetify config extensions loopyLoop.js
   spicetify apply
   ```

3. Right-click the progress bar in Spotify to use it.

### Uninstall

```bash
spicetify config extensions loopyLoop.js-
spicetify apply
```

## Changelog

### v0.3 (current)
- Fixed: replaced deprecated `Spicetify.ReactComponent.MenuItem` with plain HTML — resolves crash on modern Spicetify
- Fixed: `Player.seek()` now correctly receives milliseconds instead of percentage
- Fixed: markers now append to the inner progress bar element for correct positioning
- Fixed: right-click coordinate calculation now uses the correct inner bar element
- Fixed: removed `await webpackLoaded` which caused the extension to hang indefinitely
- Added: selector fallbacks for Spotify UI compatibility

### v0.1 (original by khanhas)
- Initial release

## Credits

- Original extension: [khanhas](https://github.com/khanhas)
- Debugging & fixes: assisted by [Claude](https://claude.ai) (Anthropic)

## License

MIT
