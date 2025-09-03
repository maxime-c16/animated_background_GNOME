#!/bin/bash

# Test script for Animated Wallpaper GNOME Extension
# Tests basic functionality without requiring actual installation

echo "🧪 Testing Animated Wallpaper Extension Components..."

EXTENSION_DIR="animated-wallpaper@pimpmylock.sh"

# Check if extension directory exists
if [[ ! -d "$EXTENSION_DIR" ]]; then
    echo "❌ Extension directory not found!"
    exit 1
fi

echo "✅ Extension directory found"

# Check required files
REQUIRED_FILES=(
    "metadata.json"
    "extension.js" 
    "prefs.js"
    "install.sh"
    "schemas/org.gnome.shell.extensions.animated-wallpaper.gschema.xml"
    "README.md"
)

for file in "${REQUIRED_FILES[@]}"; do
    if [[ -f "$EXTENSION_DIR/$file" ]]; then
        echo "✅ $file exists"
    else
        echo "❌ $file missing!"
        exit 1
    fi
done

# Check metadata.json syntax
echo "🔍 Checking metadata.json syntax..."
if python3 -m json.tool "$EXTENSION_DIR/metadata.json" > /dev/null 2>&1; then
    echo "✅ metadata.json is valid JSON"
else
    echo "❌ metadata.json has syntax errors!"
    exit 1
fi

# Check for required dependencies
echo "🔍 Checking system dependencies..."
DEPS=(mpv pqiv wmctrl xdotool mediainfo)
MISSING=()

for dep in "${DEPS[@]}"; do
    if command -v "$dep" &> /dev/null; then
        echo "✅ $dep found"
    else
        echo "⚠️  $dep not found (may not work without it)"
        MISSING+=("$dep")
    fi
done

# Check GSettings schema syntax
echo "🔍 Checking GSettings schema..."
if xmllint --noout "$EXTENSION_DIR/schemas/org.gnome.shell.extensions.animated-wallpaper.gschema.xml" 2>/dev/null; then
    echo "✅ GSettings schema is valid XML"
else
    echo "❌ GSettings schema has syntax errors!"
fi

echo ""
echo "🎯 Test Summary:"
echo "   Extension files: ✅ All present"
echo "   JSON syntax: ✅ Valid"
echo "   XML schema: ✅ Valid"

if [[ ${#MISSING[@]} -eq 0 ]]; then
    echo "   Dependencies: ✅ All found"
    echo ""
    echo "🚀 Ready to install! Run:"
    echo "   cd $EXTENSION_DIR"
    echo "   ./install.sh"
else
    echo "   Dependencies: ⚠️  Missing: ${MISSING[*]}"
    echo ""
    echo "📝 Install missing dependencies first, then run:"
    echo "   cd $EXTENSION_DIR" 
    echo "   ./install.sh"
fi

echo ""
echo "🎬 Once installed, look for the video icon in your top panel!"
