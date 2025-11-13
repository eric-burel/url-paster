// Get the current tab's URL and display it
async function getCurrentUrl() {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    return tab.url;
  } catch (error) {
    console.error('Error getting current URL:', error);
    return null;
  }
}

// Copy URL to clipboard as plain text
async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    console.error('Error copying to clipboard:', error);
    // Fallback for older browsers
    try {
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      textArea.style.opacity = '0';
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      return true;
    } catch (fallbackError) {
      console.error('Fallback copy failed:', fallbackError);
      return false;
    }
  }
}

// Update the UI
async function updateUI() {
  const urlDisplay = document.getElementById('urlDisplay');
  const copyButton = document.getElementById('copyButton');
  const status = document.getElementById('status');

  const url = await getCurrentUrl();
  
  if (url) {
    urlDisplay.textContent = url;
    copyButton.disabled = false;
  } else {
    urlDisplay.textContent = 'Unable to get URL';
    copyButton.disabled = true;
  }

  // Handle copy button click
  copyButton.addEventListener('click', async () => {
    if (!url) return;

    const success = await copyToClipboard(url);
    
    if (success) {
      status.textContent = '✓ URL copied to clipboard!';
      status.classList.remove('error');
      copyButton.textContent = 'Copied!';
      copyButton.disabled = true;
      
      // Reset button after 2 seconds
      setTimeout(() => {
        copyButton.textContent = 'Copy URL';
        copyButton.disabled = false;
        status.textContent = '';
      }, 2000);
    } else {
      status.textContent = '✗ Failed to copy URL';
      status.classList.add('error');
    }
  });
}

// Initialize when popup opens
updateUI();
