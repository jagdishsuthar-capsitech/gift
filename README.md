# Surprise Gift for Bestie

<div align="center">

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Responsive](https://img.shields.io/badge/Responsive-Design-success?style=for-the-badge)

**A playful virtual gift experience celebrating friendship, laughter, and the joy of surprises.**

[Report a Bug](https://github.com/jagdishsuthar-capsitech/gift/issues)
&nbsp;•&nbsp;
[Request a Feature](https://github.com/jagdishsuthar-capsitech/gift/issues)
&nbsp;•&nbsp;
[View Repository](https://github.com/jagdishsuthar-capsitech/gift)

</div>

---

## About the Project

**Surprise Gift for Bestie** is a lightweight, interactive web experience built with HTML, CSS, and vanilla JavaScript.

The best friend taps a gift 12 times. With every tap, the gift becomes smaller, a progress bar fills, and a new funny message appears. When the challenge is complete, a surprise reveal celebrates their friendship.

No frameworks. No external libraries. No backend.

---

## Preview

The experience includes two main states:

| Gift Challenge | Surprise Reveal |
|:---:|:---:|
| A shrinking gift, animated progress, and funny tap messages | A playful friendship-themed final message and celebration effects |

---

## Features

- Interactive gift that shrinks with every tap
- 12-tap challenge with live progress tracking
- Changing humorous messages
- Smooth gift and reveal animations
- Falling hearts and celebration emojis
- Responsive layout for mobile, tablet, and desktop
- Replay option to restart the experience
- No dependencies or installation required

---

## How It Works

1. Open the website and read the welcome message.
2. Tap the gift repeatedly.
3. Follow the progress bar and enjoy each funny message.
4. Complete all 12 taps to reveal the surprise.
5. Tap **TRY AGAIN** to restart.

---

## Tech Stack

| Technology | Purpose |
|---|---|
| [HTML5](https://developer.mozilla.org/docs/Web/HTML) | Page structure and content |
| [CSS3](https://developer.mozilla.org/docs/Web/CSS) | Layout, styling, responsiveness, and animations |
| [JavaScript](https://developer.mozilla.org/docs/Web/JavaScript) | Tap interactions, progress, and surprise effects |

---

## Project Structure

```text
workLearn/
├── index.html    # Page structure
├── style.css     # Design and animations
├── script.js     # Interactive behavior
└── README.md     # Project documentation
```

---

## Getting Started

### Prerequisites

- A modern web browser
- A code editor such as [Visual Studio Code](https://code.visualstudio.com/) *(optional)*
- Git *(optional, for cloning)*

### 1. Clone the Repository

```bash
git clone https://github.com/jagdishsuthar-capsitech/gift.git
```

### 2. Enter the Project Directory

```bash
cd gift
```

### 3. Launch the Website

Open `index.html` directly in your browser, or start a local server:

```bash
python -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

### VS Code + Live Server

1. Open the project folder in Visual Studio Code.
2. Install the **Live Server** extension.
3. Right-click `index.html`.
4. Select **Open with Live Server**.

---

## Customization

### Change the Messages

Update the HTML in `index.html` to personalize:

- Welcome text
- Gift instructions
- Final reveal message
- Friendship wishes

### Change the Number of Taps

Update `script.js`:

```javascript
const totalTaps = 12;
```

### Customize the Gift Animation

Change the gift sizes in `script.js`:

```javascript
const giftSizes = [135, 120, 105, 90, 75, 62, 50, 40, 32, 25, 18, 10];
```

### Customize the Appearance

Edit `style.css` to change:

- Colors and gradients
- Fonts
- Gift size and animation
- Progress bar appearance
- Card and button styles
- Responsive behavior

### Customize the Celebration

Update the emoji list in the `launchHearts()` function in `script.js`:

```javascript
const emojis = ["❤️", "💕", "💖", "✨", "🥰", "🎉", "💗", "🌸"];
```

---

## Browser Support

Tested for modern versions of:

- Google Chrome
- Mozilla Firefox
- Microsoft Edge
- Apple Safari

---

## Deployment

This project can be hosted by any static hosting service.

### GitHub Pages

1. Push the project to a GitHub repository.
2. Open **Settings** → **Pages**.
3. Under **Build and deployment**, select the repository's default branch.
4. Save and wait for the deployment URL to appear.

You can also deploy the project to Netlify or Vercel by importing the repository.

---

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch:

   ```bash
   git checkout -b feature/amazing-feature
   ```

3. Commit your changes:

   ```bash
   git commit -m "Add an amazing feature"
   ```

4. Push the branch:

   ```bash
   git push origin feature/amazing-feature
   ```

5. Open a pull request.

Ideas include improving animations, adding themes, fixing bugs, or creating new surprise experiences.

---

## Future Improvements

- Background music with volume and pause controls
- Personalized friendship letters
- Birthday or celebration themes
- Custom names and messages
- Multiple gift styles
- Additional interactive animations
- Photo-based surprises

---

## Author

Created with creativity and humor by **Jagdish**.

- GitHub: [@jagdishsuthar-capsitech](https://github.com/jagdishsuthar-capsitech)
- Repository: [Surprise Gift for Bestie](https://github.com/jagdishsuthar-capsitech/gift)

---

## Support

If you enjoyed the project:

- Give the repository a **star**
- Fork it and make it your own
- Share it with friends
- Report issues or suggest improvements

---

## License

No formal open-source license is currently specified. If you plan to distribute or reuse this project publicly, add a `LICENSE` file with your preferred license.

---

<div align="center">

**The gift may get smaller, but friendship gets bigger. ❤️**

Made with ❤️ by Jagdish

</div>
