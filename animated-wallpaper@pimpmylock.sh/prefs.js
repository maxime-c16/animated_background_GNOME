/* prefs.js - Preferences window for Animated Wallpaper extension */
const { Adw, Gtk, Gio, GLib } = imports.gi;
const ExtensionUtils = imports.misc.extensionUtils;

function init() {
}

function fillPreferencesWindow(window) {
    const settings = ExtensionUtils.getSettings();
    
    // Create a preferences page
    const page = new Adw.PreferencesPage({
        title: 'Animated Wallpaper Settings',
        icon_name: 'video-x-generic-symbolic',
    });
    window.add(page);
    
    // Media selection group
    const mediaGroup = new Adw.PreferencesGroup({
        title: 'Media Selection',
        description: 'Choose your animated wallpaper media file',
    });
    page.add(mediaGroup);
    
    // Current media file row
    const mediaRow = new Adw.ActionRow({
        title: 'Media File',
        subtitle: 'Select a GIF or video file for your animated wallpaper',
    });
    mediaGroup.add(mediaRow);
    
    const mediaButton = new Gtk.Button({
        label: 'Choose File...',
        valign: Gtk.Align.CENTER,
    });
    mediaRow.add_suffix(mediaButton);
    
    // Current file label
    const currentFileLabel = new Gtk.Label({
        label: settings.get_string('current-media-path') || 'No file selected',
        css_classes: ['caption'],
        ellipsize: 3, // ELLIPSIZE_END
    });
    mediaRow.add_suffix(currentFileLabel);
    
    // File chooser dialog
    mediaButton.connect('clicked', () => {
        const dialog = new Gtk.FileChooserDialog({
            title: 'Select Animated Media',
            transient_for: window,
            action: Gtk.FileChooserAction.OPEN,
        });
        
        dialog.add_button('Cancel', Gtk.ResponseType.CANCEL);
        dialog.add_button('Open', Gtk.ResponseType.ACCEPT);
        
        // Add file filters
        const filter = new Gtk.FileFilter();
        filter.set_name('Media files');
        filter.add_pattern('*.gif');
        filter.add_pattern('*.mp4');
        filter.add_pattern('*.webm');
        filter.add_pattern('*.avi');
        filter.add_pattern('*.mov');
        filter.add_pattern('*.mkv');
        dialog.add_filter(filter);
        
        dialog.connect('response', (dialog, response) => {
            if (response === Gtk.ResponseType.ACCEPT) {
                const file = dialog.get_file();
                const path = file.get_path();
                settings.set_string('current-media-path', path);
                currentFileLabel.set_text(path);
            }
            dialog.destroy();
        });
        
        dialog.show();
    });
    
    // Position and size group
    const layoutGroup = new Adw.PreferencesGroup({
        title: 'Position and Size',
        description: 'Configure how your animated wallpaper appears',
    });
    page.add(layoutGroup);
    
    // Position selection
    const positionRow = new Adw.ComboRow({
        title: 'Position',
        subtitle: 'Where to place the animated wallpaper on screen',
    });
    layoutGroup.add(positionRow);
    
    const positionModel = new Gtk.StringList();
    const positions = [
        'center center',
        'left top',
        'center top', 
        'right top',
        'left center',
        'right center',
        'left bottom',
        'center bottom',
        'right bottom',
        'fullscreen'
    ];
    
    const positionLabels = [
        'Center',
        'Top Left',
        'Top Center',
        'Top Right', 
        'Center Left',
        'Center Right',
        'Bottom Left',
        'Bottom Center',
        'Bottom Right',
        'Full Screen'
    ];
    
    positionLabels.forEach(label => positionModel.append(label));
    positionRow.set_model(positionModel);
    
    // Set current position
    const currentPosition = settings.get_string('position');
    const positionIndex = positions.indexOf(currentPosition);
    if (positionIndex >= 0) {
        positionRow.set_selected(positionIndex);
    }
    
    positionRow.connect('notify::selected', () => {
        const selectedIndex = positionRow.get_selected();
        if (selectedIndex >= 0) {
            settings.set_string('position', positions[selectedIndex]);
        }
    });
    
    // Size selection
    const sizeRow = new Adw.ComboRow({
        title: 'Size',
        subtitle: 'Size of the animated wallpaper',
    });
    layoutGroup.add(sizeRow);
    
    const sizeModel = new Gtk.StringList();
    const sizes = ['25%', '50%', '75%', '100%'];
    const sizeLabels = ['Small (25%)', 'Medium (50%)', 'Large (75%)', 'Full Screen (100%)'];
    
    sizeLabels.forEach(label => sizeModel.append(label));
    sizeRow.set_model(sizeModel);
    
    // Set current size
    const currentSize = settings.get_string('size');
    const sizeIndex = sizes.indexOf(currentSize);
    if (sizeIndex >= 0) {
        sizeRow.set_selected(sizeIndex);
    }
    
    sizeRow.connect('notify::selected', () => {
        const selectedIndex = sizeRow.get_selected();
        if (selectedIndex >= 0) {
            settings.set_string('size', sizes[selectedIndex]);
        }
    });
    
    // Behavior group
    const behaviorGroup = new Adw.PreferencesGroup({
        title: 'Behavior',
        description: 'Configure extension behavior',
    });
    page.add(behaviorGroup);
    
    // Auto-start switch
    const autoStartRow = new Adw.SwitchRow({
        title: 'Auto-start on login',
        subtitle: 'Automatically start animated wallpaper when the extension loads',
    });
    behaviorGroup.add(autoStartRow);
    
    settings.bind('auto-start', autoStartRow, 'active', Gio.SettingsBindFlags.DEFAULT);
    
    // Stay below switch  
    const stayBelowRow = new Adw.SwitchRow({
        title: 'Keep below other windows',
        subtitle: 'Keep the animated wallpaper below all other windows',
    });
    behaviorGroup.add(stayBelowRow);
    
    settings.bind('stay-below', stayBelowRow, 'active', Gio.SettingsBindFlags.DEFAULT);
    
    // Update current file label when settings change
    settings.connect('changed::current-media-path', () => {
        const newPath = settings.get_string('current-media-path');
        currentFileLabel.set_text(newPath || 'No file selected');
    });
}
