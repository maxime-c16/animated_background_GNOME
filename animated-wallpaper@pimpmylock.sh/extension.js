/**
 * Animated Wallpaper Extension for GNOME Shell
 * 
 * A native GNOME extension that replaces the desktop background with animated content.
 * Supports GIF and video files, works in both desktop and Activities overview.
 * Uses ffmpeg for frame extraction and native GNOME background system integration.
 * 
 * Features:
 * - Native background replacement (not overlay)
 * - GIF and video file support  
 * - Activities overview integration
 * - Multi-monitor support
 * - Automatic cleanup of temporary files
 * - Test animation mode
 * 
 * @author Animated Wallpaper Extension Contributors
 * @version 1.0.0
 * @license GPL-3.0
 * @url https://github.com/yourusername/animated-wallpaper-extension
 */

const { GObject, St, Clutter, GLib, Gio } = imports.gi;
const Main = imports.ui.main;
const PanelMenu = imports.ui.panelMenu;
const PopupMenu = imports.ui.popupMenu;

let extension = null;

class AnimatedWallpaperExtension {
    constructor() {
        this._indicator = null;
        this._backgroundActors = [];
        this._currentMedia = null;
    }

    enable() {
        log('Animated Wallpaper extension enabling...');
        
        // Create panel indicator
        this._indicator = new PanelMenu.Button(0.0, 'Animated Wallpaper', false);
        
        let icon = new St.Icon({
            icon_name: 'video-x-generic-symbolic',
            style_class: 'system-status-icon'
        });
        this._indicator.add_child(icon);
        
        // Create menu
        this._createMenu();
        
        // Add to panel
        Main.panel.addToStatusArea('animated-wallpaper', this._indicator);
        
        log('Animated Wallpaper extension enabled');
        
        // Auto-start with test animation
        this._createTestAnimation();
    }

    disable() {
        log('Animated Wallpaper extension disabling...');
        
        this._removeAnimatedBackground();
        
        if (this._indicator) {
            this._indicator.destroy();
            this._indicator = null;
        }
        
        log('Animated Wallpaper extension disabled');
    }

    _createMenu() {
        // Create menu items with clear sections
        let selectMediaItem = new PopupMenu.PopupMenuItem('📁 Select Video/GIF');
        selectMediaItem.connect('activate', () => this._selectMediaFile());
        this._indicator.menu.addMenuItem(selectMediaItem);
        
        // Add separator for visual clarity
        this._indicator.menu.addMenuItem(new PopupMenu.PopupSeparatorMenuItem());
        
        let testItem = new PopupMenu.PopupMenuItem('🎨 Test Animation');
        testItem.connect('activate', () => this._createTestAnimation());
        this._indicator.menu.addMenuItem(testItem);
        
        let stopItem = new PopupMenu.PopupMenuItem('⏹️ Stop Animation');
        stopItem.connect('activate', () => this._removeAnimatedBackground());
        this._indicator.menu.addMenuItem(stopItem);
    }
    
    _selectMediaFile() {
        log('Opening file selector...');
        
        // Use zenity to select a media file
        try {
            let proc = Gio.Subprocess.new([
                'zenity', '--file-selection',
                '--file-filter=Media Files | *.mp4 *.avi *.mkv *.gif *.webm *.mov',
                '--title=Select Animated Background'
            ], Gio.SubprocessFlags.STDOUT_PIPE);
            
            proc.communicate_utf8_async(null, null, (proc, res) => {
                try {
                    let [, stdout] = proc.communicate_utf8_finish(res);
                    let selectedFile = stdout.trim();
                    
                    if (selectedFile && selectedFile.length > 0) {
                        log(`Selected file: ${selectedFile}`);
                        this._setAnimatedBackground(selectedFile);
                    }
                } catch (e) {
                    log(`File selection error: ${e.message}`);
                }
            });
            
        } catch (e) {
            log(`Zenity not available: ${e.message}`);
            // Fallback: show notification
            Main.notify('Animated Wallpaper', 'Please install zenity for file selection');
        }
    }
    
    _createTestAnimation() {
        log('Creating test animation...');
        
        try {
            // Clean up any existing animations first
            this._removeAnimatedBackground();
            
            // Get all monitors for multi-monitor support
            let nMonitors = Main.layoutManager.monitors.length;
            
            for (let i = 0; i < nMonitors; i++) {
                let monitor = Main.layoutManager.monitors[i];
                
                // Create test actor for desktop background
                let testActor = this._createTestActor(monitor);
                Main.layoutManager._backgroundGroup.add_child(testActor);
                this._backgroundActors.push(testActor);
                
                // Create test actor for Activities panel background
                let overviewActor = this._createTestActor(monitor);
                Main.overview._overview._controls._backgroundGroup.add_child(overviewActor);
                this._backgroundActors.push(overviewActor);
            }
            
            log('Test animation created successfully');
            Main.notify('Animated Wallpaper', 'Test animation started');
            
        } catch (e) {
            log(`Test animation error: ${e.message}`);
            Main.notify('Animated Wallpaper', 'Failed to start test animation');
        }
    }
    
    _createTestActor(monitor) {
        // Create a colorful animated background actor for testing
        let actor = new St.Widget({
            x: monitor.x,
            y: monitor.y,
            width: monitor.width,
            height: monitor.height,
            style: 'background: linear-gradient(45deg, #ff0000, #00ff00, #0000ff);'
        });
        
        // Set up color cycling animation
        let colorIndex = 0;
        let colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'];
        
        actor._animationTimeout = GLib.timeout_add(GLib.PRIORITY_DEFAULT, 1000, () => {
            let currentColor = colors[colorIndex % colors.length];
            let nextColor = colors[(colorIndex + 1) % colors.length];
            
            actor.set_style(`background: linear-gradient(45deg, ${currentColor}, ${nextColor});`);
            colorIndex++;
            
            return GLib.SOURCE_CONTINUE;
        });
        
        return actor;
    }
    
    _setAnimatedBackground(mediaPath) {
        log(`Setting animated background: ${mediaPath}`);
        
        try {
            this._removeAnimatedBackground();
            
            // Store current media path
            this._currentMedia = mediaPath;
            
            // Create animated background for each monitor
            let nMonitors = Main.layoutManager.monitors.length;
            
            for (let i = 0; i < nMonitors; i++) {
                let monitor = Main.layoutManager.monitors[i];
                
                // Create for desktop background
                let bgActor = this._createMediaActor(monitor, mediaPath);
                Main.layoutManager._backgroundGroup.add_child(bgActor);
                this._backgroundActors.push(bgActor);
                
                // Create for Activities overview background
                try {
                    let overviewActor = this._createMediaActor(monitor, mediaPath);
                    Main.overview._overview._controls._backgroundGroup.add_child(overviewActor);
                    this._backgroundActors.push(overviewActor);
                } catch (e) {
                    log(`Overview background failed: ${e.message}`);
                    // Try alternative overview path
                    try {
                        let overviewActor = this._createMediaActor(monitor, mediaPath);
                        Main.overview.backgroundGroup.add_child(overviewActor);
                        this._backgroundActors.push(overviewActor);
                    } catch (e2) {
                        log(`Alternative overview background failed: ${e2.message}`);
                    }
                }
            }
            
            log('Animated background set successfully');
            Main.notify('Animated Wallpaper', `Now playing: ${mediaPath.split('/').pop()}`);
            
        } catch (e) {
            log(`Set background error: ${e.message}`);
            Main.notify('Animated Wallpaper', 'Error setting background');
        }
    }
    
    _createMediaActor(monitor, mediaPath) {
        // Create a media display actor
        let actor = new St.Widget({
            x: monitor.x,
            y: monitor.y,
            width: monitor.width,
            height: monitor.height,
            style_class: 'animated-background'
        });
        
        // Check file extension to determine how to handle it
        let fileExtension = mediaPath.toLowerCase().split('.').pop();
        
        if (fileExtension === 'gif') {
            // For GIFs, we need to use Clutter.Image for animation support
            this._createAnimatedGif(actor, monitor, mediaPath);
        } else if (['mp4', 'avi', 'mkv', 'webm', 'mov'].includes(fileExtension)) {
            // For videos, extract first frame and set as background
            this._createVideoThumbnail(actor, monitor, mediaPath);
        } else {
            // Unknown format, try as image
            actor.set_style(`
                background-color: #000000;
                background-image: url('file://${mediaPath}');
                background-size: cover;
                background-position: center;
                background-repeat: no-repeat;
            `);
            log(`Created image actor for: ${mediaPath}`);
        }
        
        return actor;
    }
    
    _createVideoThumbnail(actor, monitor, mediaPath) {
        // Clean up any existing temp files first
        this._cleanupTempFiles();
        
        // Extract first frame from video to use as background
        let tempDir = GLib.build_filenamev([GLib.get_tmp_dir(), 'animated-wallpaper-thumb']);
        GLib.mkdir_with_parents(tempDir, 0o755);
        
        let thumbnailPath = GLib.build_filenamev([tempDir, 'thumb.jpg']);
        
        // Use ffmpeg to extract first frame
        let extractCommand = [
            'ffmpeg', '-i', mediaPath,
            '-vframes', '1',
            '-vf', `scale=${monitor.width}:${monitor.height}:force_original_aspect_ratio=increase,crop=${monitor.width}:${monitor.height}`,
            '-y', thumbnailPath
        ];
        
        // Set a temporary colored background while processing
        actor.set_style(`
            background: linear-gradient(45deg, #1a1a1a, #2a2a2a);
        `);
        
        try {
            let proc = Gio.Subprocess.new(extractCommand, 
                Gio.SubprocessFlags.STDOUT_SILENCE | Gio.SubprocessFlags.STDERR_SILENCE);
            
            proc.wait_async(null, (proc, res) => {
                try {
                    proc.wait_finish(res);
                    
                    // Check if thumbnail was created
                    let thumbFile = Gio.File.new_for_path(thumbnailPath);
                    if (thumbFile.query_exists(null)) {
                        // Set the thumbnail as background
                        actor.set_style(`
                            background-color: #000000;
                            background-image: url('file://${thumbnailPath}');
                            background-size: cover;
                            background-position: center;
                            background-repeat: no-repeat;
                        `);
                        log(`Video thumbnail created: ${thumbnailPath}`);
                        
                        // Now start frame extraction for animation
                        this._createVideoAnimation(actor, monitor, mediaPath);
                    } else {
                        log('Thumbnail creation failed, using fallback');
                        this._setVideoFallback(actor, mediaPath);
                    }
                } catch (e) {
                    log(`Thumbnail extraction failed: ${e.message}`);
                    this._setVideoFallback(actor, mediaPath);
                }
            });
            
        } catch (e) {
            log(`FFmpeg not available for thumbnail: ${e.message}`);
            this._setVideoFallback(actor, mediaPath);
        }
    }
    
    _setVideoFallback(actor, mediaPath) {
        // Fallback for when ffmpeg is not available
        actor.set_style(`
            background: linear-gradient(45deg, #1a1a1a, #3a3a3a);
        `);
        
        // Create a text overlay showing the video name
        let label = new St.Label({
            text: `Video: ${mediaPath.split('/').pop()}`,
            style_class: 'video-label',
            style: 'color: white; font-size: 24px; text-align: center;'
        });
        
        actor.add_child(label);
        log(`Video fallback set for: ${mediaPath}`);
    }
    
    _removeAnimatedBackground() {
        log('Removing animated background...');
        
        try {
            // Clean up desktop background actors
            this._backgroundActors.forEach(actor => {
                this._cleanupActor(actor);
            });
            this._backgroundActors = [];
            
            // Clean up Activities overview background actors
            if (this._overviewBackgroundActors) {
                this._overviewBackgroundActors.forEach(actor => {
                    this._cleanupActor(actor);
                });
                this._overviewBackgroundActors = [];
            }
            
            // Reset current media state
            this._currentMedia = null;
            
            // Clean up temporary files and directories
            this._cleanupTempFiles();
            
            log('Animated background removed successfully');
            Main.notify('Animated Wallpaper', 'Animation stopped');
            
        } catch (e) {
            log(`Remove background error: ${e.message}`);
            Main.notify('Animated Wallpaper', 'Error stopping animation');
        }
    }
    
    _cleanupActor(actor) {
        // Clean up all timers and remove actor from parent
        if (actor._animationTimeout) {
            GLib.source_remove(actor._animationTimeout);
            actor._animationTimeout = null;
        }
        if (actor._frameTimeout) {
            GLib.source_remove(actor._frameTimeout);
            actor._frameTimeout = null;
        }
        if (actor._gifTimeout) {
            GLib.source_remove(actor._gifTimeout);
            actor._gifTimeout = null;
        }
        if (actor.get_parent()) {
            actor.get_parent().remove_child(actor);
        }
        actor.destroy();
    }
    
    _cleanupTempFiles() {
        // Clean up all temporary animation directories
        let tempDirs = [
            'animated-wallpaper-frames',
            'animated-wallpaper-gif', 
            'animated-wallpaper-thumb'
        ];
        
        tempDirs.forEach(dirName => {
            try {
                let tempDir = GLib.build_filenamev([GLib.get_tmp_dir(), dirName]);
                let dir = Gio.File.new_for_path(tempDir);
                
                if (dir.query_exists(null)) {
                    // Remove all files in the directory
                    let enumerator = dir.enumerate_children('standard::name', 
                        Gio.FileQueryInfoFlags.NONE, null);
                    
                    let info;
                    while ((info = enumerator.next_file(null)) !== null) {
                        let fileName = info.get_name();
                        let filePath = GLib.build_filenamev([tempDir, fileName]);
                        let file = Gio.File.new_for_path(filePath);
                        
                        try {
                            file.delete(null);
                        } catch (e) {
                            log(`Failed to delete file ${filePath}: ${e.message}`);
                        }
                    }
                    
                    // Remove the directory itself
                    try {
                        dir.delete(null);
                        log(`Cleaned up temp directory: ${tempDir}`);
                    } catch (e) {
                        log(`Failed to delete directory ${tempDir}: ${e.message}`);
                    }
                }
            } catch (e) {
                log(`Cleanup error for ${dirName}: ${e.message}`);
            }
        });
    }
    
    _createAnimatedGif(actor, monitor, mediaPath) {
        // Clean up any existing temp files first
        this._cleanupTempFiles();
        
        // Extract frames from GIF using ffmpeg for better animation control
        let tempDir = GLib.build_filenamev([GLib.get_tmp_dir(), 'animated-wallpaper-gif']);
        GLib.mkdir_with_parents(tempDir, 0o755);
        
        // Set initial background
        actor.set_style(`
            background: linear-gradient(45deg, #1a1a1a, #2a2a2a);
        `);
        
        // Use ffmpeg to extract GIF frames
        let extractCommand = [
            'ffmpeg', '-i', mediaPath,
            '-vf', `scale=${monitor.width}:${monitor.height}:force_original_aspect_ratio=increase,crop=${monitor.width}:${monitor.height}`,
            '-y', GLib.build_filenamev([tempDir, 'gif_frame_%04d.png'])
        ];
        
        try {
            let proc = Gio.Subprocess.new(extractCommand, 
                Gio.SubprocessFlags.STDOUT_SILENCE | Gio.SubprocessFlags.STDERR_SILENCE);
            
            proc.wait_async(null, (proc, res) => {
                try {
                    proc.wait_finish(res);
                    this._startGifAnimation(actor, tempDir);
                } catch (e) {
                    log(`GIF extraction failed: ${e.message}`);
                    // Fallback to static image
                    actor.set_style(`
                        background-color: #000000;
                        background-image: url('file://${mediaPath}');
                        background-size: cover;
                        background-position: center;
                        background-repeat: no-repeat;
                    `);
                }
            });
            
        } catch (e) {
            log(`FFmpeg not available for GIF: ${e.message}`);
            // Fallback to static display
            actor.set_style(`
                background-color: #000000;
                background-image: url('file://${mediaPath}');
                background-size: cover;
                background-position: center;
                background-repeat: no-repeat;
            `);
        }
        
        log(`Created animated GIF actor for: ${mediaPath}`);
    }
    
    _startGifAnimation(actor, frameDir) {
        // Load and animate through GIF frames
        try {
            let dir = Gio.File.new_for_path(frameDir);
            let enumerator = dir.enumerate_children('standard::name', 
                Gio.FileQueryInfoFlags.NONE, null);
            
            let frameFiles = [];
            let info;
            while ((info = enumerator.next_file(null)) !== null) {
                let name = info.get_name();
                if (name.startsWith('gif_frame_') && name.endsWith('.png')) {
                    frameFiles.push(GLib.build_filenamev([frameDir, name]));
                }
            }
            
            frameFiles.sort(); // Ensure correct order
            
            if (frameFiles.length > 1) {
                let frameIndex = 0;
                
                // Start GIF animation with faster frame rate
                actor._gifTimeout = GLib.timeout_add(GLib.PRIORITY_DEFAULT, 100, () => {
                    let currentFrame = frameFiles[frameIndex % frameFiles.length];
                    
                    actor.set_style(`
                        background-image: url('file://${currentFrame}');
                        background-size: cover;
                        background-position: center;
                        background-repeat: no-repeat;
                        background-color: #000000;
                    `);
                    
                    frameIndex++;
                    return GLib.SOURCE_CONTINUE;
                });
                
                log(`Started GIF animation with ${frameFiles.length} frames`);
            } else {
                log('Not enough GIF frames extracted');
                // Use the first frame if available
                if (frameFiles.length === 1) {
                    actor.set_style(`
                        background-image: url('file://${frameFiles[0]}');
                        background-size: cover;
                        background-position: center;
                        background-repeat: no-repeat;
                        background-color: #000000;
                    `);
                }
            }
            
        } catch (e) {
            log(`GIF animation error: ${e.message}`);
        }
    }
}

function init() {
    log('Animated Wallpaper extension init');
    return new AnimatedWallpaperExtension();
}

function enable() {
    if (!extension) {
        extension = new AnimatedWallpaperExtension();
    }
    extension.enable();
}

function disable() {
    if (extension) {
        extension.disable();
        extension = null;
    }
}
