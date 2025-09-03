#!/bin/bash

# Installation script for Animated Wallpaper GNOME Extension
# Perfect for École 42 environment - no sudo required!

set -e

EXTENSION_UUID="animated-wallpaper@pimpmylock.sh"
EXTENSION_DIR="$HOME/.local/share/gnome-shell/extensions/$EXTENSION_UUID"
CURRENT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

echo "🎬 Installing Animated Wallpaper GNOME Extension..."

# Check if we're in the right directory
if [[ ! -f "$CURRENT_DIR/metadata.json" ]]; then
    echo "❌ Error: Please run this script from the extension directory"
    exit 1
fi

# Check dependencies
echo "🔍 Checking dependencies..."
MISSING_DEPS=()

# Core dependencies (much lighter now!)
DEPS=(ffmpeg zenity)
for dep in "${DEPS[@]}"; do
    if ! command -v "$dep" &> /dev/null; then
        MISSING_DEPS+=("$dep")
    fi
done

if [[ ${#MISSING_DEPS[@]} -gt 0 ]]; then
    echo "⚠️  Missing dependencies: ${MISSING_DEPS[*]}"
    echo "📝 For École 42, these should be available. If not, contact your administrator."
    echo "🚀 Installation will continue, but some features may not work."
fi

# Create extension directory
echo "📁 Creating extension directory..."
mkdir -p "$EXTENSION_DIR"

# Copy extension files
echo "📋 Copying extension files..."
cp -r "$CURRENT_DIR"/* "$EXTENSION_DIR/"

# Compile schemas
echo "⚙️  Compiling GSettings schemas..."
if [[ -d "$EXTENSION_DIR/schemas" ]]; then
    glib-compile-schemas "$EXTENSION_DIR/schemas/"
fi

# Make scripts executable
chmod +x "$EXTENSION_DIR/install.sh" 2>/dev/null || true

echo "✅ Extension installed successfully!"
echo ""
echo "🔧 Enabling the extension..."
gnome-extensions enable $EXTENSION_UUID

echo "🔄 Restarting GNOME Shell..."
# Check if we're in X11 or Wayland
if [[ "$XDG_SESSION_TYPE" == "x11" ]]; then
    # X11: We can restart GNOME Shell
    busctl --user call org.gnome.Shell /org/gnome/Shell org.gnome.Shell Eval s 'Meta.restart("Restarting for extension...")'
else
    # Wayland: Need to log out/in or use alternative method
    echo "⚠️  Wayland detected. GNOME Shell restart requires logout/login or manual restart."
    echo "   Please press Alt+F2, type 'r', and press Enter"
    echo "   Or log out and back in"
fi
echo ""
echo "🎯 Usage:"
echo "   1. Enable the extension"
echo "   2. Click the video icon in the top panel"
echo "   3. Select 'Select Animated Media...' to choose your GIF/video"
echo "   4. Configure position and size as needed"
echo ""
echo "💡 Pro tip: Use the preferences to set auto-start and customize behavior!"
echo "   gnome-extensions prefs $EXTENSION_UUID"
echo ""
echo "🎉 Enjoy your animated wallpaper!"
