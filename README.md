# Amigo Secreto

A small browser-based app to register a list of participants and randomly draw one name.

## Features

- Add participant names.
- Trim accidental whitespace.
- Prevent empty and duplicate names (case-insensitive).
- Display the participant list.
- Randomly select one participant.
- Render user-provided names as text rather than HTML.

## Run locally

Open `index.html` in a modern browser. No build step or package installation is required.

## Project files

- `index.html` — application structure
- `style.css` — visual styles
- `app.js` — participant list and draw logic
- `assets/` — interface images

## Limitations

This is a simple single-browser draw: it does not persist participants between page reloads and does not prevent the same person from being drawn in separate sessions.

## Author

Alex Zavalla — https://github.com/alexzavallam
