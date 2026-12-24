# Golden Gateway — US Visa Experts

A responsive front-end starter built with HTML, CSS, JavaScript and Three.js.

## Run locally
Because `app.js` uses ES modules, run it from a local web server (not by double-clicking the HTML file).

### Option A: VS Code
1. Open this folder in VS Code.
2. Install the "Live Server" extension.
3. Right-click `index.html` → Open with Live Server.

### Option B: Python
Run `python -m http.server 5500` in this folder and open http://localhost:5500.

## Before publishing
- In `app.js`, replace `919XXXXXXXXX` with your WhatsApp business number (country code + number, digits only).
- Replace the illustrative package prices with your actual approved prices.
- Add your official Golden Gateway logo asset if available.
- Add licensed GLB/GLTF landmark models in `assets/` and load them through `window.GoldenGateway3D.loadGLB(group, "./assets/model.glb", scale)`. The current scenes are procedural 3D placeholders, not photogrammetric or production landmark models.
- Replace the schematic India map with a geographically accurate, accessible map if precise map geometry is required.

## Important scope
This is a working front-end prototype. Lead enquiries open WhatsApp. It does not yet have secure authentication, persistent customer records, admin permissions, payment processing, appointment API integration, document uploads, or a real customer/admin dashboard. Those require a backend, database, secure file storage and deployment configuration.
The site provides assistance only; it does not issue visas or guarantee appointments/approvals. Always verify current requirements and fees with official US government sources.
