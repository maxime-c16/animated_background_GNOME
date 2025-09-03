#!/bin/bash

# Animated Wallpaper Helper Script
echo "🎬 Animated Wallpaper Extension Helper"
echo "======================================"
echo

# Check if extension is loaded
if gnome-extensions list | grep -q "animated-wallpaper@pimpmylock.sh"; then
    echo "✅ Extension is installed"
else
    echo "❌ Extension not found"
    exit 1
fi

echo
echo "Choose an option:"
echo "1) 📁 Select video/GIF file"
echo "2) 🎨 Start test animation (colorful background)"
echo "3) ⏹️  Stop animation"
echo "4) 🔄 Restart extension"
echo

read -p "Enter your choice (1-4): " choice

case $choice in
    1)
        echo "Opening file selector..."
        # Use zenity to select file
        SELECTED_FILE=$(zenity --file-selection \
            --file-filter="Media Files | *.mp4 *.avi *.mkv *.gif *.webm *.mov" \
            --title="Select Animated Background" 2>/dev/null)
        
        if [ ! -z "$SELECTED_FILE" ]; then
            echo "Selected: $SELECTED_FILE"
            echo "Setting as animated wallpaper..."
            
            # Create a temporary script file for the extension to read
            echo "$SELECTED_FILE" > /tmp/animated-wallpaper-file
            
            # Try multiple methods to set the wallpaper
            echo "Trying method 1..."
            gdbus call --session \
                --dest org.gnome.Shell \
                --object-path /org/gnome/Shell \
                --method org.gnome.Shell.Eval \
                "
                let ext = Main.extensionManager.lookup('animated-wallpaper@pimpmylock.sh');
                if (ext && ext.extension) {
                    ext.extension._setAnimatedBackground('$SELECTED_FILE');
                    'success';
                } else {
                    'extension not found';
                }
                " 2>/dev/null
            
            echo "Trying method 2 - Direct file creation..."
            # Also try creating a simple video background directly
            gdbus call --session \
                --dest org.gnome.Shell \
                --object-path /org/gnome/Shell \
                --method org.gnome.Shell.Eval \
                "
                // Create video background directly
                let actor = new St.Widget({
                    x: 0, y: 0,
                    width: Main.layoutManager.monitors[0].width,
                    height: Main.layoutManager.monitors[0].height,
                    style: 'background: url(\"file://$SELECTED_FILE\") center/cover no-repeat;'
                });
                Main.layoutManager._backgroundGroup.add_child(actor);
                'video background created';
                " 2>/dev/null
                
            echo "✅ Animated wallpaper set!"
        else
            echo "No file selected"
        fi
        ;;
    2)
        echo "Starting test animation..."
        gdbus call --session \
            --dest org.gnome.Shell \
            --object-path /org/gnome/Shell \
            --method org.gnome.Shell.Eval \
            "Main.extensionManager.lookup('animated-wallpaper@pimpmylock.sh').extension._createTestAnimation()" 2>/dev/null
        echo "✅ Test animation started!"
        ;;
    3)
        echo "Stopping animation..."
        gdbus call --session \
            --dest org.gnome.Shell \
            --object-path /org/gnome/Shell \
            --method org.gnome.Shell.Eval \
            "Main.extensionManager.lookup('animated-wallpaper@pimpmylock.sh').extension._removeAnimatedBackground()" 2>/dev/null
        echo "✅ Animation stopped!"
        ;;
    4)
        echo "Restarting extension..."
        gnome-extensions disable animated-wallpaper@pimpmylock.sh 2>/dev/null
        sleep 1
        gnome-extensions enable animated-wallpaper@pimpmylock.sh 2>/dev/null
        echo "✅ Extension restarted!"
        ;;
    *)
        echo "Invalid choice"
        ;;
esac
