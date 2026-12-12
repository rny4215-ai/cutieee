
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const result = document.getElementById("result");
const hearts = document.getElementById("hearts");

// YES button
yesBtn.addEventListener("click", function () {
  result.innerHTML = `
    <h2>YEAHHHH 🎉</h2>
    <p>I ALREADY KNOW YOU ARE CUTE!</p>
    <p>🤗</p>
  `;

  createCelebration();
});

// NO button playfully moves away
noBtn.addEventListener("mouseenter", function () {
  const maxX = Math.max(
    0,
    window.innerWidth - noBtn.offsetWidth - 20
  );

  const maxY = Math.max(
    0,
    window.innerHeight - noBtn.offsetHeight - 20
  );

  noBtn.style.position = "fixed";
  noBtn.style.left = Math.random() * maxX + "px";
  noBtn.style.top = Math.random() * maxY + "px";
});

// Floating hearts
function createHeart() {
  const heart = document.createElement("div");

  heart.className = "heart";
  heart.innerHTML = ["❤️", "💕", "💖", "💗", "💘"][
    Math.floor(Math.random() * 5)
  ];

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (15 + Math.random() * 25) + "px";

  hearts.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 6000);
}

setInterval(createHeart, 350);

// Celebration
function createCelebration() {
  for (let i = 0; i < 50; i++) {
    setTimeout(createHeart, i * 80);
  }
}
