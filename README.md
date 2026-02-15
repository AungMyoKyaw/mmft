# Myanmar Font Tools

A Chrome extension to make Myanmar language appear correctly for both standardized Myanmar Unicode and the widely used Zawgyi font encoding.

## Features

- Automatic detection and proper rendering of Myanmar Unicode and Zawgyi fonts
- On-screen Myanmar keyboard input via context menu
- Support for multiple Myanmar font families (Padauk, Zawgyi, YoeYar, MM3)

## Installation

1. Clone or download this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" in the top right corner
4. Click "Load unpacked" and select the extension directory
5. The extension will be active on all web pages

## Usage

1. **Font Detection**: The extension automatically detects Myanmar text and applies the appropriate font for correct rendering
2. **Myanmar Keyboard**: Right-click on any text input field and select "Use Myanmar keyboard" to enable Myanmar keyboard input
3. Type using the keyboard mapping to input Myanmar characters

## Keyboard Mapping

The keyboard maps English keys to Myanmar characters. For example:
- `a` -> tha way hto
- `k` -> ta chanung kin
- `u` -> ka gyi

See `mm.kb.0.0.2.js` for the complete mapping.

## Credits

- **Font Busters** - Myanmar font detection logic
- **MM Font Tagger** - MutationObserver implementation for dynamic content
- **Yoe-Yar-Font** - [Facebook](https://www.facebook.com/mgmgsan)

## Font Files

| Font | Description |
|------|-------------|
| Padauk.ttf | Standard Myanmar Unicode font |
| ZawgyiOne.ttf | Zawgyi encoding font |
| YoeYar-One.ttf | YoeYar font for Unicode |
| mm3.ttf | MM3 font variant |

## Known Issues

- Uses Manifest V2 (deprecated) - upgrade to V3 recommended
- Broad host permissions for content script injection

## License

This project is provided as-is for the Myanmar language community.

## Contributing

Contributions are welcome! Please feel free to submit pull requests.