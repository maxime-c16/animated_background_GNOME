#!/bin/bash

# Create distribution package for Animated Wallpaper Extension
# This script creates a zip file ready for distribution

set -e

EXTENSION_NAME="animated-wallpaper@pimpmylock.sh"
VERSION="1.0.0"
DIST_DIR="dist"
PACKAGE_NAME="animated-wallpaper-extension-${VERSION}"

echo "📦 Creating distribution package..."

# Create dist directory
mkdir -p "$DIST_DIR"

# Clean previous builds
rm -rf "$DIST_DIR/$PACKAGE_NAME"*

# Create package directory
mkdir -p "$DIST_DIR/$PACKAGE_NAME"

# Copy extension files
echo "📁 Copying extension files..."
cp -r "$EXTENSION_NAME" "$DIST_DIR/$PACKAGE_NAME/"

# Copy documentation
cp README.md "$DIST_DIR/$PACKAGE_NAME/"
cp LICENSE "$DIST_DIR/$PACKAGE_NAME/"
cp CHANGELOG.md "$DIST_DIR/$PACKAGE_NAME/"
cp CONTRIBUTING.md "$DIST_DIR/$PACKAGE_NAME/"
cp install.sh "$DIST_DIR/$PACKAGE_NAME/"
cp uninstall.sh "$DIST_DIR/$PACKAGE_NAME/"

# Make scripts executable
chmod +x "$DIST_DIR/$PACKAGE_NAME/install.sh"
chmod +x "$DIST_DIR/$PACKAGE_NAME/uninstall.sh"

# Create extension-only zip for GNOME Extensions website
echo "🔧 Creating extension zip..."
cd "$EXTENSION_NAME"
zip -r "../$DIST_DIR/${EXTENSION_NAME}-${VERSION}.zip" . -x "*.git*" "*.DS_Store*"
cd ..

# Create full package zip
echo "📦 Creating full package..."
cd "$DIST_DIR"
zip -r "${PACKAGE_NAME}.zip" "$PACKAGE_NAME" -x "*.git*" "*.DS_Store*"
cd ..

# Create tarball
echo "📦 Creating tarball..."
cd "$DIST_DIR"
tar -czf "${PACKAGE_NAME}.tar.gz" "$PACKAGE_NAME"
cd ..

echo ""
echo "✅ Distribution packages created:"
echo "   Extension only: $DIST_DIR/${EXTENSION_NAME}-${VERSION}.zip"
echo "   Full package:   $DIST_DIR/${PACKAGE_NAME}.zip"
echo "   Tarball:        $DIST_DIR/${PACKAGE_NAME}.tar.gz"
echo ""
echo "📤 Ready for distribution!"
