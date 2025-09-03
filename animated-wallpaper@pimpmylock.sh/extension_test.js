/* extension.js - Minimal Test Extension */
const { St } = imports.gi;
const Main = imports.ui.main;
const PanelMenu = imports.ui.panelMenu;

let extension = null;

class TestExtension {
    constructor() {
        this._indicator = null;
    }

    enable() {
        log('Test extension enabling...');
        
        // Create panel indicator
        this._indicator = new PanelMenu.Button(0.0, 'Test Extension', false);
        
        let icon = new St.Icon({
            icon_name: 'applications-multimedia-symbolic',
            style_class: 'system-status-icon'
        });
        this._indicator.add_child(icon);
        
        // Add to panel
        Main.panel.addToStatusArea('test-extension', this._indicator);
        
        log('Test extension enabled');
    }

    disable() {
        log('Test extension disabling...');
        
        if (this._indicator) {
            this._indicator.destroy();
            this._indicator = null;
        }
        
        log('Test extension disabled');
    }
}

function init() {
    log('Test extension init');
    return new TestExtension();
}

function enable() {
    if (!extension) {
        extension = new TestExtension();
    }
    extension.enable();
}

function disable() {
    if (extension) {
        extension.disable();
        extension = null;
    }
}
