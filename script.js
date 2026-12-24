(() => {
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = themeToggle?.querySelector(".theme-icon");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const searchInput = document.getElementById("service-search");
  const serviceCards = Array.from(document.querySelectorAll(".service-card"));
  const emptyState = document.getElementById("empty-state");
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Theme initialization & toggle
  const savedTheme = localStorage.getItem("ra-services-theme");
  const applyTheme = (theme) => {
    root.setAttribute("data-theme", theme);
    if (themeIcon) {
      themeIcon.textContent = theme === "light" ? "☾" : "☀";
    }
  };
  applyTheme(savedTheme === "light" ? "light" : "dark");

  themeToggle?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    applyTheme(next);
    localStorage.setItem("ra-services-theme", next);
  });

  // Mobile navigation drawer
  mobileMenuBtn?.addEventListener("click", () => {
    const isHidden = mobileDrawer.hasAttribute("hidden");
    if (isHidden) {
      mobileDrawer.removeAttribute("hidden");
      mobileMenuBtn.setAttribute("aria-expanded", "true");
    } else {
      mobileDrawer.setAttribute("hidden", "");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    }
  });

  mobileDrawer?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileDrawer.setAttribute("hidden", "");
      mobileMenuBtn?.setAttribute("aria-expanded", "false");
    });
  });

  // Category filter & live search
  let activeCategory = "all";

  const filterServices = () => {
    const query = (searchInput?.value || "").trim().toLowerCase();
    let visibleCount = 0;

    serviceCards.forEach((card) => {
      const category = card.dataset.category || "";
      const text = card.textContent?.toLowerCase() || "";
      const matchesCategory = activeCategory === "all" || category === activeCategory;
      const matchesQuery = !query || text.includes(query);

      if (matchesCategory && matchesQuery) {
        card.removeAttribute("hidden");
        visibleCount += 1;
      } else {
        card.setAttribute("hidden", "");
      }
    });

    if (emptyState) {
      if (visibleCount === 0) {
        emptyState.removeAttribute("hidden");
      } else {
        emptyState.setAttribute("hidden", "");
      }
    }
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.filter || "all";
      filterButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      filterServices();
    });
  });

  searchInput?.addEventListener("input", filterServices);

  // Copy email button
  copyEmailBtn?.addEventListener("click", async () => {
    const email = "rahmatullaha845@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      const original = copyEmailBtn.innerHTML;
      copyEmailBtn.textContent = "Copied!";
      setTimeout(() => {
        copyEmailBtn.innerHTML = original;
      }, 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });

  // Contact card copy buttons
  document.querySelectorAll(".copy-chip").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy || "";
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        const original = btn.innerHTML;
        btn.classList.add("copied");
        btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';
        setTimeout(() => {
          btn.classList.remove("copied");
          btn.innerHTML = original;
        }, 1600);
      } catch {
        // Fallback ignored
      }
    });
  });
})();
