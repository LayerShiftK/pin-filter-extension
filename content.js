// --- 1. STATE & MESSAGING ---
let blockedCount = 0;

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "getCount") {
    sendResponse({ count: blockedCount });
  }
});

// --- 2. HELPER FUNCTIONS ---
// This function climbs the HTML tree to find the main box holding the pin
function getPinContainer(startElement) {
  let currentElement = startElement.parentElement;
  let depth = 0;
  
  while (currentElement && depth < 15) {
    if (currentElement.getAttribute('data-test-id') === 'pin' || currentElement.style.transform) {
      return currentElement;
    }
    currentElement = currentElement.parentElement;
    depth++;
  }
  return null;
}

// --- 3. MAIN LOGIC ---
function processPins() {
  const elements = document.querySelectorAll('span, div, a');

  for (const el of elements) {
    const text = (el.textContent || el.getAttribute('aria-label') || "").trim().toLowerCase();
    
    // Check for our target words
    if (text === 'sponsored' || text.includes('etsy')) {
      const pinContainer = getPinContainer(el);

      // If we found the container and haven't hidden it yet, block it
      if (pinContainer && pinContainer.getAttribute('data-hidden') !== 'true') {
        pinContainer.style.display = 'none';
        pinContainer.setAttribute('data-hidden', 'true');
        blockedCount++;
      }
    }
  }
}

// --- 4. PERFORMANCE OPTIMIZATION (Debounce) ---
// This prevents the script from running 100 times a second while scrolling
let timeout = null;
function triggerScan() {
  if (timeout) clearTimeout(timeout);
  timeout = setTimeout(processPins, 150); // Wait 150ms after new content loads before scanning
}

// --- 5. INITIALIZATION & OBSERVER ---
processPins(); // Run once immediately

const observer = new MutationObserver((mutations) => {
  // If anything new is added to the page, trigger our speed-limited scan
  for (const mutation of mutations) {
    if (mutation.addedNodes.length > 0) {
      triggerScan();
      break; 
    }
  }
});

observer.observe(document.body, { childList: true, subtree: true });