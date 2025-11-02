#!/usr/bin/env node

/**
 * Script to generate basic assets for the app
 * Run with: node scripts/generate-assets.js
 */

const fs = require('fs');
const path = require('path');

// Create basic directory structure
const dirs = [
  'assets',
  'assets/images',
  'assets/icons',
  'assets/fonts',
  'assets/sounds',
];

dirs.forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log(`Created directory: ${dir}`);
  }
});

// Create placeholder files
const placeholderFiles = [
  'assets/icon.png',
  'assets/splash.png',
  'assets/adaptive-icon.png',
  'assets/favicon.png',
  'assets/notification-icon.png',
  'assets/sounds/notification-sound.wav',
];

placeholderFiles.forEach(file => {
  if (!fs.existsSync(file)) {
    // Create empty file as placeholder
    fs.writeFileSync(file, '');
    console.log(`Created placeholder: ${file}`);
  }
});

// Create a README for assets
const assetsReadme = `# Assets Directory

This directory contains all the assets for the Find Your Passion app.

## Structure

- \`images/\` - Application images and graphics
- \`icons/\` - Icon files
- \`fonts/\` - Custom fonts
- \`sounds/\` - Audio files for notifications and UI feedback

## Required Assets

### App Icons
- \`icon.png\` - App icon (1024x1024)
- \`adaptive-icon.png\` - Android adaptive icon (1024x1024)
- \`favicon.png\` - Web favicon (32x32)

### Splash Screen
- \`splash.png\` - Splash screen image

### Notifications
- \`notification-icon.png\` - Notification icon
- \`sounds/notification-sound.wav\` - Notification sound

## Asset Guidelines

### Icons
- Use PNG format
- Provide multiple sizes for different platforms
- Follow platform-specific guidelines

### Images
- Optimize for mobile devices
- Use appropriate formats (PNG for graphics, JPEG for photos)
- Provide multiple resolutions (@2x, @3x)

### Fonts
- Include license files
- Test on multiple platforms
- Consider file size impact

## Generation

Some assets can be generated automatically:

\`\`\`bash
# Generate app icons
npx expo-assets generate-icons

# Generate splash screens
npx expo-assets generate-splash
\`\`\`
`;

fs.writeFileSync('assets/README.md', assetsReadme);
console.log('Created assets/README.md');

console.log('\n✅ Asset structure created successfully!');
console.log('\nNext steps:');
console.log('1. Replace placeholder files with actual assets');
console.log('2. Run \`npm start\` to start the development server');
console.log('3. Test the app on your device or emulator');
