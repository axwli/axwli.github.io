(() => {
  const colors = ["#dbe586", "#c6f052", "#8fd126", "#ffffff"];
  const symbols = ["✦", "✧", "⋆", "·"];
  let lastTime = 0;

  document.addEventListener("mousemove", (e) => {
    const now = Date.now();
    if (now - lastTime < 35) return; // Keeps the trail light and smooth
    lastTime = now;

    const sparkle = document.createElement("span");
    sparkle.className = "cursor-sparkle";
    sparkle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    sparkle.style.color = colors[Math.floor(Math.random() * colors.length)];
    sparkle.style.fontSize = `${10 + Math.random() * 10}px`;

    // Slight random scatter around the cursor
    const offsetX = (Math.random() - 0.5) * 18;
    const offsetY = (Math.random() - 0.5) * 18;
    sparkle.style.left = `${e.clientX + offsetX}px`;
    sparkle.style.top = `${e.clientY + offsetY}px`;

    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 700);
  });
})();