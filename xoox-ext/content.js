(() => {
  // Read ?id=<number> safely
  function getIdState() {
    const url = new URL(window.location.href);
    const idStr = url.searchParams.get("id");
    if (!idStr || !/^\d+$/.test(idStr)) return null;
    return { url, id: parseInt(idStr, 10) };
  }

  // Bump the id and navigate
  function bumpId(delta) {
    const s = getIdState();
    if (!s) { alert("No numeric ?id= in URL"); return; }
    const next = s.id + delta;
    if (next < 0) return;
    s.url.searchParams.set("id", String(next));
    window.location.assign(s.url.toString());
  }

  // Only inject once and only on pages with ?id=<number>
  if (document.getElementById("episode-bumper-container")) return;
  if (!getIdState()) return;

  // Floating container
  const box = document.createElement("div");
  box.id = "episode-bumper-container";
  Object.assign(box.style, {
    position: "fixed",
    right: "24px",
    bottom: "24px",
    zIndex: "2147483647",
    display: "flex",
    gap: "12px",
    pointerEvents: "auto",
    fontFamily: "sans-serif"
  });

  // Button builder (big, round, high-contrast)
  function mkBtn(text, onClick, bg) {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = text;
    Object.assign(b.style, {
      width: "64px",
      height: "64px",
      borderRadius: "9999px",
      fontSize: "22px",
      fontWeight: "700",
      border: "2px solid #000",
      background: bg,
      color: "#fff",
      cursor: "pointer",
      boxShadow: "0 6px 18px rgba(0,0,0,.5)",
      userSelect: "none"
    });
    b.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      onClick();
    });
    b.addEventListener("mouseenter", () => (b.style.filter = "brightness(0.9)"));
    b.addEventListener("mouseleave", () => (b.style.filter = ""));
    return b;
  }

  const minus = mkBtn("−1", () => bumpId(-1), "#e03131"); // red
  const plus  = mkBtn("+1", () => bumpId(+1), "#2f9e44"); // green

  box.append(minus, plus);
  document.documentElement.appendChild(box);
})();
