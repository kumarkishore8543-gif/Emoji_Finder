# Emoji Finder

A polished, responsive emoji browser built with HTML, CSS, and JavaScript.

## Features

- Loads emoji data from a public emoji JSON API/CDN
- Falls back to built-in emoji data if the API is unavailable
- Browse emojis by category
- Search emojis by name or description
- Select an emoji to view its meaning and category
- Copy the selected emoji to the clipboard
- Random emoji shortcut
- Responsive mobile category menu

## API

The app loads live emoji data from:

`https://cdn.jsdelivr.net/npm/emoji.json/emoji.json`

No API key or backend server is required. Internet access is needed to load live API data; the app automatically uses fallback data if the API cannot be reached.

## Run

Open `index.html` directly in a browser or publish the project files to any static host, such as GitHub Pages, Netlify, or VS Code Live Preview. A localhost Python server is not required.
