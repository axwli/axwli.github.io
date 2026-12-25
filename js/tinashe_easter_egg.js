(() => {
  const POPUP_MESSAGES = [
    { title: "uplift.exe", body: "✨ Tinashe upliftings detected  ✨" },
    { title: "Alert", body: "BB/ANG3L space ִ🪽་༘࿐𝄞𝄢℘" },
    { title: "New reminder", body: "End John Summit!" },
    { title: "instructions.txt", body: "Pause Needs by Tinashe to remove all popups" },
    { title: "Error", body: "⚠️ melatonin.exe is not responding" },
    { title: "popstar.exe", body: "🎶 Just a girl with the stars in her brown eyes" },
    { title: "New instant message", body: "Never stop partying" },
    { title: "AIM buddy list", body: "💬 ScHoolboy Q has signed on" },
    { title: "brainrot.exe", body: "brainrot brainrot brainrot brainrot brainrot" }
  ];

  const audio = document.getElementById("audio-player");
  const nowPlaying = document.getElementById("now-playing");
  if (!audio) return;

  let spawnTimer = null;
  let msgIndex = 0;

  // Check if the current track is "Needs" by Tinashe
  function isNeedsPlaying() {
    const labelText = (nowPlaying?.textContent || "").toLowerCase();
    const srcText = (audio.currentSrc || audio.src || "").toLowerCase();
    return labelText.includes("needs") || srcText.includes("needs");
  }

  function createPopup() {
    const msg = POPUP_MESSAGES[msgIndex % POPUP_MESSAGES.length];
    msgIndex++;

    const popup = document.createElement("div");
    popup.className = "y2k-popup";
    popup.innerHTML = `
      <div class="y2k-popup-header">
        <span>${msg.title}</span>
        <button type="button" class="y2k-popup-close" aria-label="Close popup">×</button>
      </div>
      <div class="y2k-popup-body">${msg.body}</div>
    `;

    const popupWidth = 260;
    const popupHeight = 110;
    const wrapper = document.querySelector(".page-wrapper");
    const rect = wrapper ? wrapper.getBoundingClientRect() : null;

    let x, y;
    const maxY = Math.max(12, window.innerHeight - popupHeight - 12);
    y = Math.floor(Math.random() * maxY);

    // Check if there is enough room in the left/right plaid margins on desktop
    const minMargin = 160;
    if (rect && rect.left >= minMargin) {
      const side = Math.random() < 0.5 ? "left" : "right";
      if (side === "left") {
        // Fit comfortably inside the left plaid margin
        const leftSpace = Math.max(8, rect.left - popupWidth - 12);
        x = Math.floor(Math.random() * leftSpace) + 6;
      } else {
        // Fit comfortably inside the right plaid margin
        const rightStart = rect.right + 12;
        const rightMax = Math.max(rightStart, window.innerWidth - popupWidth - 6);
        x = Math.floor(Math.random() * (rightMax - rightStart + 1)) + rightStart;
      }
    } else {
      // Fallback for narrow screens/mobile
      const maxX = Math.max(12, window.innerWidth - popupWidth - 12);
      x = Math.floor(Math.random() * maxX);
    }

    popup.style.left = `${x}px`;
    popup.style.top = `${y}px`;

    // Close on X click
    popup.querySelector(".y2k-popup-close").addEventListener("click", () => {
      popup.remove();
    });

    document.body.appendChild(popup);

    // Auto-remove after 3 seconds
    setTimeout(() => {
      if (popup.isConnected) popup.remove();
    }, 3000);
  }

  function startPopups() {
    if (spawnTimer) return;
    createPopup(); // Show one right away
    spawnTimer = setInterval(() => {
      if (audio.paused || !isNeedsPlaying()) {
        stopPopups();
        return;
      }
      createPopup();
    }, 2200);
  }

  function stopPopups() {
    if (spawnTimer) {
      clearInterval(spawnTimer);
      spawnTimer = null;
    }
    document.querySelectorAll(".y2k-popup").forEach((el) => el.remove());
  }

  audio.addEventListener("play", () => {
    // Small delay so #now-playing text finishes updating if user clicked a tracklist item
    setTimeout(() => {
      if (!audio.paused && isNeedsPlaying()) startPopups();
    }, 80);
  });

  audio.addEventListener("pause", stopPopups);
  audio.addEventListener("ended", stopPopups);

  // Stop if user clicks a different song while audio is already playing
  if (nowPlaying) {
    const observer = new MutationObserver(() => {
      if (!audio.paused && isNeedsPlaying()) {
        startPopups();
      } else {
        stopPopups();
      }
    });
    observer.observe(nowPlaying, { childList: true, characterData: true, subtree: true });
  }
})();