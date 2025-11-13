# URL Paster Chrome Extension

A simple Chrome extension that copies the current page URL to your clipboard in plain text format, ready to be pasted into a .txt file or any text editor.

## Features

- One-click URL copying
- Plain text format (no formatting, just the URL)
- Works with any webpage
- Clean and simple interface

## Installation

### Step 1: Download or Clone the Extension

If you haven't already, download or clone this repository to your local machine.

### Step 2: Open Chrome Extensions Page

1. Open Google Chrome
2. Navigate to `chrome://extensions/` in the address bar
   - Alternatively, go to **Menu** (three dots) → **Extensions** → **Manage extensions**

### Step 3: Enable Developer Mode

1. In the top-right corner of the Extensions page, toggle **Developer mode** ON
   - You'll see a switch that says "Developer mode"

### Step 4: Load the Extension

1. Click the **Load unpacked** button (appears after enabling Developer mode)
2. Navigate to the folder where you downloaded/cloned this extension
3. Select the `url-paster` folder
4. Click **Select Folder** (or **Open**)

### Step 5: Verify Installation

- You should see the "URL Paster" extension appear in your extensions list
- The extension icon should appear in your Chrome toolbar

## Usage

1. Navigate to any webpage
2. Click the URL Paster extension icon in your Chrome toolbar
3. Click the **Copy URL** button
4. The URL is now copied to your clipboard in plain text format
5. Paste it anywhere (text editor, .txt file, etc.)

## Troubleshooting

### Extension icon not showing
- Make sure the extension is enabled (toggle switch should be ON)
- Try pinning the extension: click the puzzle piece icon in Chrome toolbar → find URL Paster → click the pin icon

### Copy button not working
- Make sure you're on a valid webpage (not chrome:// pages)
- Check browser console for errors (right-click extension icon → Inspect popup)

### Need to update the extension
- After making changes to the code, go to `chrome://extensions/`
- Click the refresh icon on the URL Paster extension card

## Development

### File Structure

```
url-paster/
├── manifest.json      # Extension configuration
├── popup.html         # Extension popup UI
├── popup.css          # Popup styling
├── popup.js           # Extension logic
└── README.md          # This file
```

### Making Changes

1. Edit the files as needed
2. Go to `chrome://extensions/`
3. Click the refresh icon on the extension card to reload your changes

## Permissions

This extension requires:
- **activeTab**: To access the current tab's URL
- **clipboardWrite**: To copy the URL to your clipboard

## License

Free to use and modify as needed.
