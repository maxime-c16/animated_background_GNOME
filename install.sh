#!/bin/bash

# Animated Wallpaper Extension Installer
# Installs the GNOME Shell extension for animated wallpapers

set -e

EXTENSION_NAME="animated-wallpaper@pimpmylock.sh"
EXTENSION_DIR="$HOME/.local/share/gnome-shell/extensions"
SOURCE_DIR="$(dirname "$0")/$EXTENSION_NAME"

echo "🎨 Installing Animated Wallpaper Extension..."

# Check if GNOME Shell is available
if ! command -v gnome-shell &> /dev/null; then
    echo "❌ Error: GNOME Shell not found. This extension requires GNOME Shell."
    exit 1
fi

# Check GNOME Shell version
GNOME_VERSION=$(gnome-shell --version | grep -oP '\d+\.\d+' | head -1)
MAJOR_VERSION=$(echo $GNOME_VERSION | cut -d. -f1)

if [ "$MAJOR_VERSION" -lt 42 ]; then
    echo "⚠️  Warning: This extension is designed for GNOME Shell 42+. Your version: $GNOME_VERSION"
    echo "   It may not work correctly on older versions."
fi

# Create extensions directory if it doesn't exist
mkdir -p "$EXTENSION_DIR"

# Check if extension source exists
if [ ! -d "$SOURCE_DIR" ]; then
    echo "❌ Error: Extension source directory not found: $SOURCE_DIR"
    echo "   Make sure you're running this script from the extension directory."
    exit 1
fi

# Remove existing installation if present
if [ -d "$EXTENSION_DIR/$EXTENSION_NAME" ]; then
    echo "🗑️  Removing existing installation..."
    rm -rf "$EXTENSION_DIR/$EXTENSION_NAME"
fi

# Copy extension files
echo "📁 Copying extension files..."
cp -r "$SOURCE_DIR" "$EXTENSION_DIR/"

# Set proper permissions
chmod -R 755 "$EXTENSION_DIR/$EXTENSION_NAME"

echo "✅ Extension installed successfully!"

# Check for dependencies
echo ""
echo "🔍 Checking dependencies..."

# Check for zenity
if command -v zenity &> /dev/null; then
    echo "✅ zenity found - file selection will work"
else
    echo "⚠️  zenity not found - install with:"
    echo "   Ubuntu/Debian: sudo apt install zenity"
    echo "   Fedora: sudo dnf install zenity"
    echo "   Arch: sudo pacman -S zenity"
fi

# Check for ffmpeg
if command -v ffmpeg &> /dev/null; then
    echo "✅ ffmpeg found - video/GIF animation will work"
else
    echo "⚠️  ffmpeg not found - install with:"
    echo "   Ubuntu/Debian: sudo apt install ffmpeg"
    echo "   Fedora: sudo dnf install ffmpeg"
    echo "   Arch: sudo pacman -S ffmpeg"
fi

echo ""
echo "🚀 Installation complete!"
echo ""
echo "To enable the extension:"
echo "1. Restart GNOME Shell (Alt+F2, type 'r', press Enter) or logout/login"
echo "2. Open GNOME Extensions and enable 'Animated Wallpaper'"
echo "3. Or use command: gnome-extensions enable $EXTENSION_NAME"
echo ""
echo "Look for the video icon in your top panel to get started!"
echo ""
echo "📖 For usage instructions, see README.md"
