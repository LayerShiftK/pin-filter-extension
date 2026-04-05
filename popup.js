document.addEventListener('DOMContentLoaded', () => {
  const countElement = document.getElementById('blockCount');
  const statusText = document.getElementById('statusText');

  // Find the active tab the user is currently looking at
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0]) {
      // Ask the content script on that tab for the count using modern Promises
      chrome.tabs.sendMessage(tabs[0].id, { action: "getCount" })
        .then(response => {
          // We got a successful answer!
          if (response && response.count !== undefined) {
            countElement.textContent = response.count;
            statusText.textContent = "on this page";
          }
        })
        .catch(error => {
          // This gracefully catches the "Receiving end does not exist" error
          countElement.textContent = "-";
          statusText.textContent = "Not active on this page";
        });
    }
  });
});