document.addEventListener("DOMContentLoaded", () => {
  const btn = document.querySelector(".mobile-menu-button");
  const mobileMenuCollapse = document.getElementById("mobileMenu");
  const mobileMenu = document.querySelector(".mobile-menu");

  if (!btn || !mobileMenuCollapse || !mobileMenu) return;

  // Store existing HTML links
  const existingLinks = Array.from(mobileMenu.children);

  // Clear menu to rebuild with proper order
  mobileMenu.innerHTML = '';

  // Add middle links first (what is agrivoltaics?, blog)
  document.querySelectorAll(".middle-links a").forEach((link) => {
    mobileMenu.appendChild(link.cloneNode(true));
  });

  // Add existing HTML links (Github, X.com, Slack, Terms, Privacy)
  existingLinks.forEach((link) => {
    mobileMenu.appendChild(link);
  });

  // Add right links at the end (login, contact us)
  document.querySelectorAll(".right-links a").forEach((link) => {
    mobileMenu.appendChild(link.cloneNode(true));
  });

  // Handle hamburger animation on collapse events
  mobileMenuCollapse.addEventListener("show.bs.collapse", () => {
    btn.classList.add("menu-open");
  });

  mobileMenuCollapse.addEventListener("hide.bs.collapse", () => {
    btn.classList.remove("menu-open");
  });
});
