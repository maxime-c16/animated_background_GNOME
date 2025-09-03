# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |

## Reporting a Vulnerability

The Animated Wallpaper Extension team takes security seriously. If you discover a security vulnerability, please follow these steps:

### 🔒 Private Reporting
1. **DO NOT** open a public GitHub issue for security vulnerabilities
2. Email security concerns to: [Your security contact email]
3. Include detailed information about the vulnerability
4. Provide steps to reproduce if possible

### 📧 What to Include
- Description of the vulnerability
- Steps to reproduce
- Potential impact assessment
- Suggested fix (if you have one)
- Your contact information

### ⏱️ Response Timeline
- **Acknowledgment**: Within 48 hours
- **Initial Assessment**: Within 1 week
- **Fix Development**: Depends on severity
- **Public Disclosure**: After fix is released

### 🛡️ Security Considerations

This extension:
- Runs with user-level permissions only
- Does not require elevated privileges
- Processes local media files only
- Uses system utilities (ffmpeg, zenity) through standard APIs

### 🔍 Potential Security Areas
- File path handling and validation
- Temporary file creation and cleanup
- External command execution (ffmpeg)
- File system access permissions

### 🤝 Responsible Disclosure
We appreciate responsible disclosure of security vulnerabilities. Security researchers who report valid vulnerabilities will be:
- Credited in the security advisory (if desired)
- Notified when the fix is released
- Thanked in the project changelog

### 📋 Security Best Practices for Users
- Only install the extension from trusted sources
- Keep your GNOME Shell version updated
- Be cautious with media files from untrusted sources
- Monitor system resources when using large animations

Thank you for helping keep the Animated Wallpaper Extension secure! 🔐
