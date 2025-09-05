# Animated GIF Wallpaper Extension for GNOME Shell

A native GNOME Shell extension that brings animated GIF wallpapers to your desktop with seamless integration into the Activities overview.

![Extension Demo](https://img.shields.io/badge/GNOME-Shell-blue?logo=gnome)
![Version](https://img.shields.io/badge/version-1.0.0-green)
![License](https://img.shields.io/badge/license-GPL--3.0-orange)

## Features

- **Native Background Integration** - True background replacement, not overlays
- **GIF Animation Support** - Smooth animated GIF backgrounds
- **Multi-monitor Support** - Works across all connected displays
- **Activities Overview Integration** - Animations visible in Activities panel
- **Smart Cleanup** - Automatic temporary file management
- **Easy File Selection** - Intuitive GIF file picker interface

## Installation

### Method 1: Manual Installation (Recommended)

1. **Download the extension:**
   ```bash
   git clone https://github.com/maxime-c16/animated-wallpaper-extension.git
   cd animated-wallpaper-extension
   ```

2. **Install the extension:**
   ```bash
   ./install.sh
   ```

3. **Enable the extension:**
   - Open GNOME Extensions (install with `sudo apt install gnome-shell-extension-manager` if needed)
   - Find "Animated Wallpaper" and enable it
   - Or use command line: `gnome-extensions enable animated-wallpaper@pimpmylock.sh`

### Method 2: Manual Copy

```bash
# Copy extension to user extensions directory
cp -r animated-wallpaper@pimpmylock.sh ~/.local/share/gnome-shell/extensions/

# Restart GNOME Shell (Alt+F2, type 'r', press Enter)
# Or logout/login

# Enable the extension
gnome-extensions enable animated-wallpaper@pimpmylock.sh
```

## Requirements

- **GNOME Shell** 42+ (tested on 42.9)
- **zenity** - For GIF file selection dialog
- **ffmpeg** - For GIF frame extraction (optional but recommended)

### Install Dependencies

**Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install zenity ffmpeg
```

**Fedora:**
```bash
sudo dnf install zenity ffmpeg
```

**Arch Linux:**
```bash
sudo pacman -S zenity ffmpeg
```

## Usage

1. **Start the extension** - Look for the video icon in your top panel
2. **Add your GIF** - Click "Select GIF" to choose your animated GIF file
3. **Stop animation** - Click "Stop Animation" when done

### Supported File Formats

- **Animations:** GIF files only

## How It Works

The extension integrates directly with GNOME's native background system:

1. **Background Replacement** - Uses `Main.layoutManager._backgroundGroup` for desktop
2. **Activities Integration** - Uses `Main.overview._overview._controls._backgroundGroup` for Activities panel
3. **Frame Extraction** - Uses FFmpeg to extract GIF frames for smooth animation
4. **Multi-monitor** - Creates background actors for each connected display
5. **Resource Management** - Automatically cleans up temporary files and timers

## Development

### Project Structure

```
animated-wallpaper-extension/
├── animated-wallpaper@pimpmylock.sh/
│   ├── extension.js          # Main extension logic
│   └── metadata.json         # Extension metadata
├── install.sh               # Installation script
├── uninstall.sh            # Removal script
├── README.md               # This file
└── LICENSE                 # GPL-3.0 license
```

### Building from Source

```bash
# Clone the repository
git clone https://github.com/jerem-ma/animated-wallpaper-extension.git
cd animated-wallpaper-extension

# Install the extension
./install.sh
gnome-extensions enable animated-wallpaper@pimpmylock.sh
```

## Troubleshooting

### Extension Not Appearing
```bash
# Check if extension is installed
ls ~/.local/share/gnome-shell/extensions/animated-wallpaper@pimpmylock.sh

# Check extension status
gnome-extensions list | grep animated-wallpaper

# View extension logs
journalctl /usr/bin/gnome-shell -f
```

### File Selection Not Working
```bash
# Install zenity if missing
sudo apt install zenity  # Ubuntu/Debian
sudo dnf install zenity  # Fedora
sudo pacman -S zenity    # Arch Linux
```

### GIF Not Animating
```bash
# Install ffmpeg if missing
sudo apt install ffmpeg  # Ubuntu/Debian
sudo dnf install ffmpeg  # Fedora
sudo pacman -S ffmpeg    # Arch Linux
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the GPL-3.0 License - see the [LICENSE](LICENSE) file for details.

## Support

- **Issues:** [GitHub Issues](https://github.com/jerem-ma/animated-wallpaper-extension/issues)
- **Discussions:** [GitHub Discussions](https://github.com/jerem-ma/animated-wallpaper-extension/discussions)
- **Documentation:** This README and inline code comments

---

*Made for the GNOME community*
