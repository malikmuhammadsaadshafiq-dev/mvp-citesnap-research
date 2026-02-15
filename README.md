<div align="center">

# CiteSnap Research

**Browser extension for academic researchers to capture, organize, and export citations from web sources with automated metadata extraction.**

![JavaScript](https://img.shields.io/badge/JavaScript-333?style=flat-square) ![Chrome Extension API](https://img.shields.io/badge/Chrome%20Extension%20API-333?style=flat-square) ![IndexedDB](https://img.shields.io/badge/IndexedDB-333?style=flat-square) ![Citation.js](https://img.shields.io/badge/Citation.js-333?style=flat-square)
![AI Powered](https://img.shields.io/badge/AI-Powered-blueviolet?style=flat-square)
![Type](https://img.shields.io/badge/Type-Browser%20Extension-blue?style=flat-square)
![Tests](https://img.shields.io/badge/Tests-12%2F14-brightgreen?style=flat-square)

</div>

---

## Problem

Researchers waste hours manually formatting citations and organizing scattered sources from multiple web pages and databases.

## Who Is This For?

Graduate students, academic researchers, and thesis writers.


## Inspiration

Built based on trending product categories and market analysis of high-demand utility tools.


## Features

- **Add citations directly from web pages with auto-formatted metadata extraction**
- **Edit citation details and personal annotations in a collapsible side-panel interface**
- **Filter and search saved sources by project tags, publication dates, and author**
- **Delete duplicate entries with one-click merge functionality and conflict resolution**

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| JavaScript | Core dependency |
| Chrome Extension API | Core dependency |
| IndexedDB | Core dependency |
| Citation.js | Core dependency |
| Kimi K2.5 (NVIDIA) | AI/LLM integration |

## Getting Started

### Prerequisites

- Google Chrome or any Chromium-based browser
- Developer mode enabled in chrome://extensions

### Installation

1. Clone the repository
```bash
git clone https://github.com/malikmuhammadsaadshafiq-dev/mvp-citesnap-research.git
cd mvp-citesnap-research
```

2. Open Chrome and navigate to `chrome://extensions`
3. Enable **Developer mode** (toggle in top-right)
4. Click **Load unpacked** and select the project folder
5. The extension icon will appear in your toolbar

## Usage Guide

### Core Workflows

**1. Add citations directly from web pages with auto-formatted metadata extraction**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time

**2. Edit citation details and personal annotations in a collapsible side-panel interface**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time

**3. Filter and search saved sources by project tags, publication dates, and author**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time

### AI Features

This app uses **Kimi K2.5** via NVIDIA API for intelligent processing.

To use AI features, add your NVIDIA API key:
```bash
# Create .env.local file
echo "NVIDIA_API_KEY=nvapi-your-key" > .env.local
```

Get a free API key at [build.nvidia.com](https://build.nvidia.com)


## Quality Assurance

| Test | Status |
|------|--------|
| Has state management | ✅ Pass |
| Has form/input handling | ✅ Pass |
| Has click handlers (2+) | ✅ Pass |
| Has demo data | ✅ Pass |
| Has loading states | ⚠️ Needs attention |
| Has user feedback | ✅ Pass |
| No placeholder text | ⚠️ Needs attention |
| Has CRUD operations | ✅ Pass |
| Has empty states | ✅ Pass |
| Has responsive layout | ✅ Pass |
| Has search/filter | ✅ Pass |
| Has tab navigation | ✅ Pass |
| Has data persistence | ✅ Pass |
| No dead links | ✅ Pass |

**Overall Score: 12/14**

## Project Structure

```
├── manifest.json         # Extension manifest (V3)
├── popup.html            # Extension popup UI
├── popup.js              # Popup logic
├── popup.css             # Popup styles
├── background.js         # Service worker
└── icons/                # Extension icons
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License — use freely for personal and commercial projects.

---

<div align="center">

**Built autonomously by [NeuraFinity MVP Factory](https://github.com/malikmuhammadsaadshafiq-dev/NeuraFinity)** — an AI-powered system that discovers real user needs and ships working software.

</div>
