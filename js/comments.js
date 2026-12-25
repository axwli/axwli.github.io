(() => {
  const SUPABASE_URL = "https://uzwdhopdybxjkhssdrjy.supabase.co";
  const SUPABASE_KEY = "sb_publishable_PtslAsN1frTreL9VhtbG7w_BfTVu7gC";
  const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

  const form = document.getElementById("comment-form");
  const nameInput = document.getElementById("comment-name");
  const urlInput = document.getElementById("comment-url");
  const messageInput = document.getElementById("comment-body");
  const list = document.getElementById("comments-list");

  function escapeHTML(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function safeUrl(raw) {
    if (!raw) return "";
    const trimmed = raw.trim();
    if (/^javascript:/i.test(trimmed)) return "";
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    return `https://${trimmed}`;
  }

  function formatDomain(url) {
    try {
      return new URL(url).hostname.replace(/^www\./, "");
    } catch {
      return url;
    }
  }

  function formatTimestamp(isoString) {
    const d = new Date(isoString);
    const datePart = d.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric"
    });
    const timePart = d.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
      hour12: true
    });
    return `${datePart} at ${timePart}`;
  }

  async function loadComments() {
    if (!list) return;
    const { data, error } = await db
      .from("comments")
      .select("name, message, website, created_at")
      .order("created_at", { ascending: false });

    if (error) {
      list.innerHTML = "<p>Couldn't load comments right now.</p>";
      console.error(error);
      return;
    }

    if (!data || data.length === 0) {
      list.innerHTML = "<p>No comments yet. Be the first!</p>";
      return;
    }

    list.innerHTML = data
      .map((c) => {
        const timestamp = formatTimestamp(c.created_at);
        const url = c.website ? safeUrl(c.website) : "";
        const author = url
          ? `<a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer" class="comment-author-link">${escapeHTML(c.name)}</a>`
          : `<span class="comment-author">${escapeHTML(c.name)}</span>`;

        return `
          <div class="comment-item">
            <div class="comment-meta">
              <div class="comment-author-wrap">${author}</div>
              <div class="comment-timestamp">${timestamp}</div>
            </div>
            <p class="comment-text">${escapeHTML(c.message)}</p>
          </div>
        `;
      })
      .join("");
  }

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = nameInput.value.trim();
      const message = messageInput.value.trim();
      const website = urlInput ? urlInput.value.trim() : "";
      if (!name || !message) return;

      const { error } = await db
        .from("comments")
        .insert({ name, message, website: website || null });

      if (error) {
        alert("Something went wrong posting your comment.");
        console.error(error);
        return;
      }

      nameInput.value = "";
      messageInput.value = "";
      if (urlInput) urlInput.value = "";
      loadComments();
    });
  }

  loadComments();
})();