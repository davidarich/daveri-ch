// Collapse the top nav into a hamburger menu whenever it doesn't fit.
(() => {
  const header = document.querySelector("header.site-nav");
  const row = document.getElementById("navRow");
  const menuButton = document.getElementById("navMenuButton");
  const nav = document.getElementById("mainNav");

  function setMenuOpen(open) {
    header.classList.toggle("nav-open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute(
      "aria-label",
      open ? "Close navigation menu" : "Open navigation menu",
    );
  }

  function updateNavLayout() {
    const wasCollapsed = header.classList.contains("nav-collapsed");
    // Measure the full-width layout (no paint happens in between).
    header.classList.remove("nav-collapsed");
    const style = getComputedStyle(row);
    const gap = parseFloat(style.columnGap) || 0;
    const visible = Array.from(row.children).filter(
      (el) => getComputedStyle(el).display !== "none",
    );
    const required =
      parseFloat(style.paddingLeft) +
      parseFloat(style.paddingRight) +
      visible.reduce(
        (sum, el) => sum + el.getBoundingClientRect().width,
        0,
      ) +
      gap * Math.max(visible.length - 1, 0);
    const collapse = required > row.clientWidth;
    header.classList.toggle("nav-collapsed", collapse);
    if (!collapse || !wasCollapsed) setMenuOpen(false);
  }

  menuButton.addEventListener("click", () =>
    setMenuOpen(!header.classList.contains("nav-open")),
  );
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenuOpen(false);
  });
  document.addEventListener("click", (event) => {
    if (!header.contains(event.target)) setMenuOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && header.classList.contains("nav-open")) {
      setMenuOpen(false);
      menuButton.focus();
    }
  });
  window.addEventListener("resize", updateNavLayout, { passive: true });
  document.fonts?.ready.then(updateNavLayout);
  updateNavLayout();
})();
