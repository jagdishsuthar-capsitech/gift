let taps = 0;
const totalTaps = 12;
const giftSizes = [135, 120, 105, 90, 75, 62, 50, 40, 32, 25, 18, 10];
const funnyMessages = [
  "Wait... why is it shrinking?! 😂",
  "Your gift is getting smaller! 😭",
  "Maybe it's a MINI gift! 🤏",
  "Bestie, don't panic! 🤣",
  "Something is definitely wrong! 💀",
  "I think I bought the wrong gift! 😂",
  "Almost there... maybe! 🤭",
  "Don't blame me! 😭",
  "Just a tiny gift now! 👀",
  "Can you even see it?! 😂",
  "Where did your gift go?! 😭",
  "SURPRISE!!! 💀😂",
];

const gift = document.getElementById("gift");
const hint = document.getElementById("hint");
const smallText = document.getElementById("smallText");
const progress = document.getElementById("progress");
const tapCount = document.getElementById("tapCount");
const game = document.getElementById("game");
const message = document.getElementById("message");

gift.addEventListener("click", shrinkGift);
document.getElementById("restartBtn").addEventListener("click", restartGame);

function shrinkGift() {
  if (taps >= totalTaps) return;
  taps++;

  // Change only the gift emoji size.
  gift.style.fontSize = giftSizes[taps - 1] + "px";

  // Keep the gift centered in the same fixed area.
  gift.classList.remove("pop");
  void gift.offsetWidth;
  gift.classList.add("pop");
  progress.style.width = (taps / totalTaps) * 100 + "%";
  tapCount.innerText = taps + " / " + totalTaps + " taps";
  smallText.innerText = funnyMessages[taps - 1];
  hint.innerText =
    taps >= 9 ? "OMG! WHERE IS YOUR GIFT?! 😭" : "KEEP TAPPING BESTIE! 😂";

  if (taps === totalTaps) {
    setTimeout(revealGift, 700);
  }
}

function revealGift() {
  game.style.display = "none";
  message.style.display = "block";
  launchHearts();
}

function launchHearts() {
  const emojis = ["❤️", "💕", "💖", "✨", "🥰", "🎉", "💗", "🌸"];

  for (let i = 0; i < 65; i++) {
    const heart = document.createElement("div");

    heart.className = "heart";
    heart.innerText = emojis[Math.floor(Math.random() * emojis.length)];
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = 2 + Math.random() * 4 + "s";
    heart.style.fontSize = 15 + Math.random() * 25 + "px";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 6500);
  }
}

function restartGame() {
  taps = 0;
  game.style.display = "block";
  message.style.display = "none";
  gift.style.fontSize = "150px";
  progress.style.width = "0%";
  tapCount.innerText = "0 / 12 taps";
  hint.innerText = "👆 TAP THE GIFT TO OPEN!";
  smallText.innerText = "Go on... keep tapping! 😂";
}
