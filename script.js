const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const question = document.getElementById("question");
const bearGif = document.getElementById("bearGif");

let noCount = 0;

const noMessages = [
  "Are you sure? 🥺",
  "Pleaseee 💔",
  "Don't do this to me 😭",
  "I’ll be very sad 😢",
  "Last chance 😳"
];
const bgMusic = document.getElementById("bgMusic");
let musicStarted = false;

// Play music on first interaction
function startMusic() {
  if (!musicStarted) {
    bgMusic.play().catch(() => {});
    musicStarted = true;
  }
}

// NO button logic
noBtn.addEventListener("click", () => {
    startMusic();
  noCount++;
  

  // Update text (cap index so it doesn't overflow)
  const messageIndex = Math.min(noCount, noMessages.length - 1);
  question.textContent = noMessages[messageIndex];

  // Switch to begging bear
  bearGif.src = "assets/bear-beg.gif";

  // Grow YES button
  const scale = 1 + noCount * 0.2;
  yesBtn.style.transform = `scale(${scale})`;

  // Optional: shrink NO button slightly
  noBtn.style.transform = `scale(${Math.max(0.6, 1 - noCount * 0.1)})`;
});

// YES button logic
yesBtn.addEventListener("click", () => {
startMusic();
  question.textContent = "Yaaaay enjoy the song 💖💖💖";
  bearGif.src = "assets/bear-kiss.gif";

  yesBtn.style.display = "none";
  noBtn.style.display = "none";

  startHearts();
});



  
