# Contributing to Animated Wallpaper Extension

Thank you for your interest in contributing to the Animated Wallpaper Extension! 

## 🚀 Getting Started

### Prerequisites
- GNOME Shell 42+
- Basic knowledge of JavaScript/GJS
- Understanding of GNOME Shell extension development

### Development Setup
1. Fork this repository
2. Clone your fork: `git clone https://github.com/yourusername/animated-wallpaper-extension.git`
3. Install the extension in development mode: `./install.sh`
4. Make your changes to the extension code
5. Test thoroughly on your GNOME environment

## 📝 How to Contribute

### Reporting Bugs
- Use the GitHub Issues template
- Include GNOME Shell version
- Provide steps to reproduce
- Include relevant logs from `journalctl /usr/bin/gnome-shell -f`

### Feature Requests
- Check existing issues first
- Explain the use case
- Consider compatibility with different GNOME versions

### Pull Requests
1. Create a feature branch: `git checkout -b feature/your-feature-name`
2. Make your changes
3. Test thoroughly
4. Commit with clear messages
5. Push and create a pull request

## 🧪 Testing

### Manual Testing
- Test on multiple GNOME Shell versions if possible
- Verify both desktop and Activities overview functionality
- Test with different media formats (GIF, MP4, etc.)
- Check multi-monitor setups
- Verify cleanup functionality

### Code Quality
- Follow existing code style (4 spaces, clear variable names)
- Add comments for complex logic
- Ensure proper error handling
- Test memory cleanup

## 📋 Code Guidelines

### JavaScript/GJS Style
```javascript
// Use 4 spaces for indentation
class ExampleClass {
    constructor() {
        this._privateProperty = null;
    }
    
    // Clear method names
    _createSomething() {
        // Implementation
    }
}
```

### Extension Best Practices
- Always clean up resources in `disable()`
- Use try-catch blocks for external commands
- Log important operations for debugging
- Handle missing dependencies gracefully

## 🔧 Development Tips

### Debugging
```bash
# View extension logs
journalctl /usr/bin/gnome-shell -f

# Restart GNOME Shell for testing
# Alt+F2, type 'r', press Enter

# Enable/disable extension for testing
gnome-extensions disable animated-wallpaper@pimpmylock.sh
gnome-extensions enable animated-wallpaper@pimpmylock.sh
```

### Common Issues
- Always test cleanup functionality
- Verify compatibility with different GNOME versions
- Check for memory leaks with long-running animations
- Test file permission handling

## 🏷️ Versioning

We use [Semantic Versioning](https://semver.org/):
- MAJOR: Incompatible API changes
- MINOR: New functionality (backwards compatible)
- PATCH: Bug fixes (backwards compatible)

## 📞 Questions?

- Open a GitHub Discussion for general questions
- Use Issues for bugs and feature requests
- Check existing documentation in README.md

Thank you for contributing! 🎉
