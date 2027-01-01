# Amigo Secreto

A small browser-based app to register participants and randomly draw one name from the list.

## Features

- Add participant names.
- Trim accidental whitespace.
- Prevent empty and duplicate names (case-insensitive).
- Display the participant list.
- Randomly select one name from the registered participants.
- Render user-provided names as text rather than HTML.

## Run locally

Open `index.html` in a modern browser. No build step or package installation is required.

## Project files

- `index.html` — application structure
- `style.css` — visual styles
- `app.js` — participant list and draw logic
- `assets/` — interface images

## Limitations

This is a simple single-browser name draw. It selects one participant; it does not create a complete Secret Santa assignment between all participants, persist data between page reloads, or prevent the same person from being drawn in separate sessions.

## Author

Alex Zavalla — https://github.com/alexzavallam
