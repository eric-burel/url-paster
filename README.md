# URL Paster Chrome Extension

A simple Chrome extension that copies the current page information into ready-to-save shortcut file formats. Paste the copied content into any text editor and save it with the suggested extension to create reusable links outside the browser.

## Features

- One-click shortcut file generation from the active tab
- Multiple shortcut formats (Windows `.url`, Linux `.desktop`, Markdown `.md`, cross-platform HTML redirect)
- Live preview and saving hints in the popup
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

1. Navigate to any webpage.
2. Click the URL Paster extension icon in your Chrome toolbar.
3. Review the detected page title and URL. If needed, choose the shortcut format that matches where you will use the file.
4. Click **Copy Shortcut File**.
5. Paste the clipboard contents into any text editor and save the file with the suggested extension (e.g., `.url`, `.desktop`, `.md`, `.html`).
6. Double-click or open the saved file using your preferred workflow.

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

## Shortcut File Formats

The popup lets you copy one of the following human-readable formats. Each format is fully plain-text so you can review or tweak it before saving.

### Windows Internet Shortcut (`.url`)

Best for Windows File Explorer. Double-clicking opens the default browser.

```
[InternetShortcut]
URL=https://example.com
Description=Example page
```

### Linux Desktop Entry (`.desktop`)

Best for Linux desktop environments (GNOME, KDE, XFCE). Make the file executable if prompted (`chmod +x filename.desktop`).

```
[Desktop Entry]
Type=Link
Name=Example page
URL=https://example.com
Icon=text-html
```

### Markdown Link (`.md`)

Great for maintaining training notes, handbooks, or knowledge bases. Works anywhere Markdown is rendered (GitHub, Obsidian, Notion, etc.).

```
- [Example page](https://example.com)
```

### HTML Redirect Page (`.html`)

Cross-platform option that opens in any browser. Helpful when distributing links to others without asking them to edit file permissions.

```
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Example page</title>
  <meta http-equiv="refresh" content="0; url=https://example.com">
</head>
<body>
  <p>If you are not redirected automatically, <a href="https://example.com">Example page</a>.</p>
</body>
</html>
```

## Permissions

This extension requires:
- **activeTab**: To access the current tab's URL and title
- **clipboardWrite**: To copy shortcut content to your clipboard

## License

Free to use and modify as needed.
