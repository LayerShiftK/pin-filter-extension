Description:
PinFilter is a lightweight, open-source browser extension that removes "Sponsored" ads and specific keyword clutter (like Etsy listings) from Pinterest feeds.

Pinterest's infinite scroll can quickly become overwhelmed with promoted content. This project uses a highly optimized, debounced MutationObserver to monitor the DOM and dynamically apply display: none to ad containers in real-time, resulting in a significantly cleaner browsing experience.

Features:

🚀 Extremely Lightweight: No heavy background scripts or analytics tracking.

🛡️ Privacy-Centric: All processing happens client-side. No data is collected or transmitted.

📊 Active Tracking: Features a clean popup UI that messages the content script to display a live count of blocked elements per session.

🌐 Cross-Browser: Compatible with Manifest V3 for Chrome, Edge, and Firefox.
