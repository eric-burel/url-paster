const FORMATS = {
  internetShortcut: {
    label: 'Windows Internet Shortcut',
    extension: '.url',
    hint: (info) =>
      `Paste into a new file and save as "${suggestFileName(info, 'Training')}.url" on Windows. Double-clicking opens your default browser.`,
    generate: ({ url, title }) => {
      const lines = ['[InternetShortcut]', `URL=${url}`];
      if (title) {
        lines.push(`Description=${title}`);
      }
      return lines.join('\n');
    }
  },
  desktopEntry: {
    label: 'Linux Desktop Entry',
    extension: '.desktop',
    hint: (info) =>
      `Paste into a new file named "${suggestFileName(info, 'training-link')}.desktop" on Linux, then mark it executable if needed and double-click to open.`,
    generate: ({ url, title }) => {
      const name = title || url;
      return [
        '[Desktop Entry]',
        'Type=Link',
        `Name=${name}`,
        `URL=${url}`,
        'Icon=text-html'
      ].join('\n');
    }
  },
  markdown: {
    label: 'Markdown Link',
    extension: '.md',
    hint: (info) =>
      `Paste into a notes file (Markdown). Great for curated training lists—click the link in any Markdown viewer to open.`,
    generate: ({ url, title }) => {
      const name = title || url;
      return `- [${name}](${url})`;
    }
  },
  htmlRedirect: {
    label: 'HTML Redirect Page',
    extension: '.html',
    hint: (info) =>
      `Paste into "${suggestFileName(info, 'training-link')}.html" on any platform. Opening the file redirects immediately to the URL.`,
    generate: ({ url, title }) => {
      const safeTitle = title || url;
      return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${escapeHtml(safeTitle)}</title>
  <meta http-equiv="refresh" content="0; url=${escapeAttribute(url)}">
</head>
<body>
  <p>If you are not redirected automatically, <a href="${escapeAttribute(url)}">${escapeHtml(
        safeTitle
      )}</a>.</p>
</body>
</html>`;
    }
  }
};

let currentTabInfo = {
  url: '',
  title: ''
};

function suggestFileName({ title, url }, fallback) {
  const source = title && title.trim().length > 0 ? title : url;
  const cleaned = source
    .trim()
    .replace(/[\\/:*?"<>|]/g, '-')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return cleaned || fallback || 'shortcut';
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => {
    switch (char) {
      case '&':
        return '&amp;';
      case '<':
        return '&lt;';
      case '>':
        return '&gt;';
      case '"':
        return '&quot;';
      case "'":
        return '&#39;';
      default:
        return char;
    }
  });
}

function escapeAttribute(value) {
  return escapeHtml(value);
}

async function getActiveTab() {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    return tab || null;
  } catch (error) {
    console.error('Error getting active tab:', error);
    return null;
  }
}

async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    console.error('Error copying to clipboard:', error);
    try {
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      textArea.style.opacity = '0';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      const commandSuccess = document.execCommand('copy');
      document.body.removeChild(textArea);
      return commandSuccess;
    } catch (fallbackError) {
      console.error('Fallback copy failed:', fallbackError);
      return false;
    }
  }
}

function getSelectedFormat() {
  const select = document.getElementById('formatSelect');
  return select?.value || 'internetShortcut';
}

function renderPreview() {
  const preview = document.getElementById('preview');
  const hint = document.getElementById('hint');
  const formatKey = getSelectedFormat();
  const format = FORMATS[formatKey];

  if (!format || !currentTabInfo.url) {
    preview.textContent = 'Unable to create preview.';
    hint.textContent = '';
    return '';
  }

  const content = format.generate(currentTabInfo);
  preview.textContent = content;
  hint.textContent = format.hint(currentTabInfo);
  return content;
}

function bindFormatOptions() {
  const select = document.getElementById('formatSelect');
  if (!select) {
    return;
  }

  // Ensure any options missing from HTML are added (future-proofing).
  const existingValues = new Set(Array.from(select.options).map((option) => option.value));
  Object.entries(FORMATS).forEach(([key, definition]) => {
    if (!existingValues.has(key)) {
      const option = document.createElement('option');
      option.value = key;
      option.textContent = `${definition.label} (${definition.extension})`;
      select.appendChild(option);
    }
  });

  select.addEventListener('change', renderPreview);
}

function updatePageInfo() {
  const titleDisplay = document.getElementById('titleDisplay');
  const urlDisplay = document.getElementById('urlDisplay');

  if (!currentTabInfo.url) {
    titleDisplay.textContent = 'Unable to read active tab';
    urlDisplay.textContent = '';
    return;
  }

  titleDisplay.textContent = currentTabInfo.title || 'Untitled page';
  urlDisplay.textContent = currentTabInfo.url;
}

async function initialize() {
  const copyButton = document.getElementById('copyButton');
  const status = document.getElementById('status');

  bindFormatOptions();

  const tab = await getActiveTab();

  if (!tab || !tab.url) {
    currentTabInfo = { url: '', title: '' };
    updatePageInfo();
    if (copyButton) {
      copyButton.disabled = true;
    }
    status.textContent = '✗ Unable to read the active tab URL.';
    status.classList.add('error');
    return;
  }

  currentTabInfo = {
    url: tab.url,
    title: tab.title || ''
  };

  updatePageInfo();
  renderPreview();

  if (copyButton) {
    copyButton.disabled = false;
    copyButton.addEventListener('click', async () => {
      const formatKey = getSelectedFormat();
      const format = FORMATS[formatKey];
      if (!format) {
        status.textContent = '✗ Unsupported format selected.';
        status.classList.add('error');
        return;
      }

      const content = format.generate(currentTabInfo);
      const success = await copyToClipboard(content);

      if (success) {
        status.textContent = '✓ Shortcut content copied to clipboard';
        status.classList.remove('error');
        copyButton.textContent = 'Copied!';
        copyButton.disabled = true;

        setTimeout(() => {
          copyButton.textContent = 'Copy Shortcut File';
          copyButton.disabled = false;
          status.textContent = '';
        }, 2000);
      } else {
        status.textContent = '✗ Failed to copy shortcut content';
        status.classList.add('error');
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', initialize);
