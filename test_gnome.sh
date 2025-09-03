#!/bin/bash

echo "🔍 Testing direct GNOME Shell access..."

# Test 1: Simple evaluation
echo "Test 1: Basic GNOME Shell test"
result1=$(gdbus call --session --dest org.gnome.Shell --object-path /org/gnome/Shell --method org.gnome.Shell.Eval "2+2" 2>/dev/null)
echo "Result: $result1"

# Test 2: Check if we can access Main object
echo "Test 2: Main object access"
result2=$(gdbus call --session --dest org.gnome.Shell --object-path /org/gnome/Shell --method org.gnome.Shell.Eval "typeof Main" 2>/dev/null)
echo "Result: $result2"

# Test 3: Check extension manager
echo "Test 3: Extension manager access"
result3=$(gdbus call --session --dest org.gnome.Shell --object-path /org/gnome/Shell --method org.gnome.Shell.Eval "Object.keys(Main.extensionManager.lookup('animated-wallpaper@pimpmylock.sh') || {})" 2>/dev/null)
echo "Result: $result3"

# Test 4: Create a simple red background directly
echo "Test 4: Creating simple red background"
result4=$(gdbus call --session --dest org.gnome.Shell --object-path /org/gnome/Shell --method org.gnome.Shell.Eval "
let actor = new St.Widget({
    width: 200, height: 200,
    style: 'background: red;'
});
Main.layoutManager._backgroundGroup.add_child(actor);
'red background created'
" 2>/dev/null)
echo "Result: $result4"

echo "Done!"
