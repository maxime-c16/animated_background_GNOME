# Changelog

All notable changes to the Animated Wallpaper Extension will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-09-03

### Added
- 🎬 Native GNOME Shell background integration
- 📹 Support for GIF and video files (MP4, AVI, MKV, WebM, MOV)
- 🖥️ Multi-monitor support with synchronized animations
- 🌟 Activities overview integration for seamless experience
- 🎨 Built-in test animation with color cycling
- 📁 File selection dialog using zenity
- 🧹 Automatic cleanup of temporary files and resources
- ⚙️ Panel menu with intuitive controls
- 🔧 FFmpeg integration for frame extraction
- 📖 Comprehensive documentation and installation scripts

### Technical Features
- Uses `Main.layoutManager._backgroundGroup` for desktop backgrounds
- Uses `Main.overview._overview._controls._backgroundGroup` for Activities
- Proper resource cleanup with timeout management
- Multi-monitor background actor creation
- Frame-by-frame GIF animation support
- Video thumbnail extraction and display
- Error handling and user notifications

### Dependencies
- GNOME Shell 42+ (tested on 42.9)
- zenity (for file selection)
- ffmpeg (optional, for video/GIF processing)

### Installation
- Simple installation script with dependency checking
- Uninstall script with complete cleanup
- Production-ready repository structure

---

## Development Notes

### Planned Features for Future Releases
- [ ] Settings panel for animation speed control
- [ ] Support for more video formats
- [ ] Slideshow mode for multiple images
- [ ] Custom animation effects
- [ ] Performance optimizations
- [ ] GNOME Extensions website distribution

### Known Issues
- Activities overview integration may vary across GNOME versions
- Large video files require significant processing time
- Memory usage scales with animation complexity

### Compatibility
- Tested on GNOME Shell 42.9
- Designed for modern GNOME environments
- May require adjustments for older versions
