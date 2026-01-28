# Archipelago Explorer

A React web app to browse community-developed Archipelago APWorlds and randomizers.

![Archipelago Explorer](https://img.shields.io/badge/Archipelago-Explorer-purple)

## Features

- 📊 **Live Data** - Fetches games from the [Archipelago Games Sheet](https://docs.google.com/spreadsheets/d/1iuzDTOAvdoNe8Ne8i461qGNucg5OuEoF-Ikqs8aUQZw)
- 🔍 **Search** - Filter games by name
- 🏷️ **Status Filters** - Filter by Stable, Merged, In Review, or APWorld Only
- ⬇️ **Download Links** - Quick access to APWorld and client downloads
- 📦 **GitHub Releases** - View latest release info with lazy loading

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
git clone https://github.com/YOUR_USERNAME/ArchipelagoExplorer.git
cd ArchipelagoExplorer
npm install
```

### Development

```bash
npm run dev
```

Open http://localhost:5173/ in your browser.

### Build

```bash
npm run build
```

## Tech Stack

- React 19
- Vite
- Google Sheets API (CSV export)
- GitHub API

## Data Source

Game data is fetched from the community-maintained [Archipelago Games Sheet](https://docs.google.com/spreadsheets/d/1iuzDTOAvdoNe8Ne8i461qGNucg5OuEoF-Ikqs8aUQZw).

## License

MIT
