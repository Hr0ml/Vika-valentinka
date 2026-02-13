function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart-float");
  heart.textContent = "❤️";

  heart.style.left = Math.random() * window.innerWidth + "px";

  heart.style.fontSize = (10 + Math.random() * 20) + "px";

  heart.style.animationDuration = (3 + Math.random() * 3) + "s";

  document.getElementById("hearts-container").appendChild(heart);

  heart.addEventListener("animationend", () => {
    heart.remove();
  });
}

setInterval(createHeart, 300);
