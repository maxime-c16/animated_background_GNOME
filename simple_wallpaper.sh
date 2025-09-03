#!/bin/bash

# Simple Direct Wallpaper Setter
echo "🎬 Direct Animated Wallpaper Setter"
echo "===================================="

# Check for file argument
if [ "$1" ]; then
    SELECTED_FILE="$1"
else
    # Use zenity to select file
    SELECTED_FILE=$(zenity --file-selection \
        --file-filter="Media Files | *.mp4 *.avi *.mkv *.gif *.webm *.mov" \
        --title="Select Animated Background" 2>/dev/null)
fi

if [ -z "$SELECTED_FILE" ]; then
    echo "No file selected"
    exit 1
fi

echo "Selected: $SELECTED_FILE"
echo "Setting as animated wallpaper..."

# Method 1: Direct GNOME Shell manipulation
gdbus call --session \
    --dest org.gnome.Shell \
    --object-path /org/gnome/Shell \
    --method org.gnome.Shell.Eval \
    "
    // Remove any existing animated backgrounds
    Main.layoutManager._backgroundGroup.get_children().forEach(child => {
        if (child.style_class === 'animated-background') {
            child.destroy();
        }
    });
    
    // Create new animated background
    let monitor = Main.layoutManager.monitors[0];
    let actor = new St.Widget({
        x: monitor.x,
        y: monitor.y,
        width: monitor.width,
        height: monitor.height,
        style_class: 'animated-background',
        style: 'background: url(\"file://$SELECTED_FILE\") center/cover no-repeat; background-color: #000;'
    });
    
    Main.layoutManager._backgroundGroup.add_child(actor);
    'Wallpaper set: $SELECTED_FILE';
    " 2>&1

echo
echo "✅ Wallpaper should now be set!"
echo "📝 Note: For GIFs, they should animate automatically"
echo "📝 Note: For videos, you'll see the first frame (static)"
echo
echo "To remove the wallpaper:"
echo "./simple_wallpaper.sh remove"

# Handle remove command
if [ "$1" = "remove" ]; then
    echo "Removing animated wallpaper..."
    gdbus call --session \
        --dest org.gnome.Shell \
        --object-path /org/gnome/Shell \
        --method org.gnome.Shell.Eval \
        "
        Main.layoutManager._backgroundGroup.get_children().forEach(child => {
            if (child.style_class === 'animated-background') {
                child.destroy();
            }
        });
        'Animated wallpaper removed';
        " 2>&1
    echo "✅ Wallpaper removed!"
fi
