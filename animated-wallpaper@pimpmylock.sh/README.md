# Native Animated Wallpaper GNOME Extension

A **native GNOME Shell extension** that adds true animated wallpaper support by integrating directly with GNOME's background system. No external video players, no overlay windows - just pure GNOME integration!

## ✨ Native Features

- �️ **True GNOME Integration**: Replaces GNOME's background system directly
- � **Real Animated Backgrounds**: Not overlay windows - actual desktop backgrounds  
- �️ **Multi-Monitor Support**: Works seamlessly across all monitors
- ⚡ **Hardware Accelerated**: Uses GNOME's native rendering pipeline
- � **Frame Extraction**: Converts videos to frame sequences for smooth playback
- �️ **GIF Support**: Native GIF animation using GNOME's image system
- 🔧 **No External Dependencies**: No mpv, no wmctrl, no window tricks!

## Perfect for École 42

This extension is **especially perfect** for École 42:
- ✅ **No sudo required** - Pure JavaScript/CSS implementation
- ✅ **No external binaries** - Uses only GNOME's built-in capabilities
- ✅ **Lightweight** - No background processes or video players
- ✅ **Native feel** - Integrates seamlessly with GNOME
- ✅ **Multi-user friendly** - Won't interfere with shared computers

## Installation

### Quick Install

1. **Copy the extension**:
   ```bash
   cp -r animated-wallpaper@pimpmylock.sh ~/.local/share/gnome-shell/extensions/
   ```

2. **Or use the install script**:
   ```bash
   chmod +x install.sh
   ./install.sh
   ```

3. **Enable the extension**:
   ```bash
   gnome-extensions enable animated-wallpaper@pimpmylock.sh
   ```

4. **Restart GNOME Shell**: Press `Alt+F2`, type `r`, press Enter

### Optional Dependencies

- `ffmpeg` - For video frame extraction (videos)
- `zenity` - For file selection dialogs (optional)

*Most École 42 systems have these available*

## Usage

### Quick Start

1. **Look for the video icon** in your top panel (system tray area)
2. **Click it** to open the menu
3. **Select "Select Animated Media..."** to choose your GIF or video file
4. **Enjoy your animated wallpaper!**

### Menu Options

- **Select Animated Media...**: Choose a GIF or video file
- **Position**: Set where the animation appears (center, corners, full screen, etc.)
- **Size**: Choose from 25%, 50%, 75%, or 100% of screen size
- **Stop/Start**: Toggle the animated wallpaper on/off

### Advanced Configuration

Open the preferences window for more options:
```bash
gnome-extensions prefs animated-wallpaper@pimpmylock.sh
```

Options include:
- **Auto-start on login**: Automatically start your animated wallpaper
- **Keep below other windows**: Ensure the animation stays in the background
- **File selection**: Browse and select media files
- **Position and size presets**: Quick configuration options

### Command Line Configuration

You can also configure the extension using `gsettings`:

```bash
# Set media file
gsettings set org.gnome.shell.extensions.animated-wallpaper current-media-path "/path/to/your/animation.gif"

# Set position (horizontal vertical)
gsettings set org.gnome.shell.extensions.animated-wallpaper position "center center"
gsettings set org.gnome.shell.extensions.animated-wallpaper position "right bottom"

# Set size
gsettings set org.gnome.shell.extensions.animated-wallpaper size "50%"

# Enable auto-start
gsettings set org.gnome.shell.extensions.animated-wallpaper auto-start true
```

## Supported Media Formats

- **GIFs**: Displayed using `pqiv`
- **Videos**: MP4, WebM, AVI, MOV, MKV (played using `mpv`)

## Position Options

- `center center` - Center of screen
- `left top` - Top left corner
- `right top` - Top right corner
- `left bottom` - Bottom left corner
- `right bottom` - Bottom right corner
- `fullscreen` - Full screen

## Size Options

- `25%` - Small (quarter of screen)
- `50%` - Medium (half of screen)
- `75%` - Large (three-quarters of screen)
- `100%` - Full screen

## Integration with Pimp My Lock

This extension complements the existing "Pimp My Lock" project:

- **Pimp My Lock**: Animated lock screens
- **This Extension**: Animated wallpapers while unlocked

You can use both together for a fully animated desktop experience!

## Troubleshooting

### Extension doesn't appear
- Make sure you've enabled it: `gnome-extensions enable animated-wallpaper@pimpmylock.sh`
- Restart GNOME Shell: `Alt+F2` → `r` → Enter

### No video icon in panel
- Check if the extension is enabled: `gnome-extensions list --enabled`
- Look for any error messages: `journalctl /usr/bin/gnome-shell -f`

### Media doesn't play
- Check if the file exists and is readable
- Verify media format is supported
- Test manually: `mpv /path/to/your/video.mp4` or `pqiv /path/to/your/animation.gif`

### Window positioning issues
- Make sure `wmctrl` and `xdotool` are installed
- Try different position settings
- Some window managers may not support all positioning features

### Performance issues
- Use smaller file sizes
- Reduce the size percentage
- Consider using GIFs instead of high-resolution videos

## Contributing

This extension is part of the Pimp My Lock project. To contribute:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly in an École 42 environment
5. Submit a pull request

## License

Same license as the main Pimp My Lock project.

## Credits

Created as an extension to the original "Pimp My Lock" project by jerem-ma.
Designed specifically for the École 42 environment and community.

---

**Enjoy your animated desktop! 🎬✨**
