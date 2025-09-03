#!/bin/bash

# Animated Wallpaper Extension Uninstaller
# Removes the GNOME Shell extension for animated wallpapers

set -e

EXTENSION_NAME="animated-wallpaper@pimpmylock.sh"
EXTENSION_DIR="$HOME/.local/share/gnome-shell/extensions/$EXTENSION_NAME"

echo "🗑️  Uninstalling Animated Wallpaper Extension..."

# Check if extension is installed
if [ ! -d "$EXTENSION_DIR" ]; then
    echo "❌ Extension not found at: $EXTENSION_DIR"
    echo "   Extension may not be installed or already removed."
    exit 1
fi

# Disable extension first
echo "🔄 Disabling extension..."
if command -v gnome-extensions &> /dev/null; then
    gnome-extensions disable "$EXTENSION_NAME" 2>/dev/null || true
else
    echo "⚠️  Could not disable extension automatically. Please disable manually."
fi

# Remove extension directory
echo "📁 Removing extension files..."
rm -rf "$EXTENSION_DIR"

# Clean up any temporary files
echo "🧹 Cleaning up temporary files..."
TEMP_DIRS=(
    "/tmp/animated-wallpaper-frames"
    "/tmp/animated-wallpaper-gif"
    "/tmp/animated-wallpaper-thumb"
)

for temp_dir in "${TEMP_DIRS[@]}"; do
    if [ -d "$temp_dir" ]; then
        rm -rf "$temp_dir"
        echo "   Removed: $temp_dir"
    fi
done

echo ""
echo "✅ Extension uninstalled successfully!"
echo ""
echo "🔄 Please restart GNOME Shell to complete removal:"
echo "   Alt+F2, type 'r', press Enter (or logout/login)"
echo ""
echo "The extension and all its temporary files have been removed."
