# Surprise Gift for Bestie

A playful, responsive surprise gift web page built with vanilla HTML, CSS, and JavaScript. Tap the gift 12 times to watch it shrink, complete the progress bar, and reveal a funny friendship-themed surprise.

## Preview

The experience has two states:

1. **Gift challenge** - Tap the gift repeatedly while progress and animated messages update.
2. **Surprise reveal** - The final message appears with a shower of animated hearts and emojis.

You can restart the experience at any time with the **TRY AGAIN** button.

## Features

- Fully responsive layout for desktop and mobile
- Interactive gift that shrinks with every tap
- 12-step progress bar and tap counter
- Funny feedback message for every stage
- Animated reveal and falling emoji effects
- Restartable game flow
- No dependencies or build tools required

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript

## Getting Started

### Prerequisites

- A modern web browser
- Optional: a local static server

### Run Locally

1. Clone or download this repository.
2. Open `index.html` directly in your browser.

Alternatively, use VS Code's **Live Server** extension or run a local server:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Project Structure

```text
.
|-- index.html   # Page structure and content
|-- style.css    # Layout, responsive styles, and animations
|-- script.js    # Gift interaction, progress, reveal, and restart logic
`-- README.md    # Project documentation
```

## Customization

- Change the main copy in `index.html`.
- Modify colors, spacing, and animations in `style.css`.
- Update the required tap count, gift sizes, or funny messages in `script.js`.
- Replace or add emojis in `launchHearts()` for a different celebration effect.

## Browser Support

Works in modern versions of Chrome, Edge, Firefox, and Safari.

## Author

Made by Jagdish

## License

This project is available for personal use and customization.
