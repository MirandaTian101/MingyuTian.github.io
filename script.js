(() => {
  const header = document.querySelector(".site-header");
  const nav = document.querySelector(".site-nav");
  const navToggle = document.querySelector(".nav-toggle");
  const navScrim = document.querySelector(".nav-scrim");
  const navLinks = [...document.querySelectorAll('.site-nav a[href^="#"]')];
  const main = document.querySelector("main");
  const footer = document.querySelector(".site-footer");
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* Mobile navigation ---------------------------------------------------- */
  const setMenu = (open, returnFocus = false) => {
    if (!header || !navToggle || !navScrim) return;
    header.classList.toggle("is-menu-open", open);
    document.body.classList.toggle("menu-open", open);
    navScrim.classList.toggle("is-visible", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    navScrim.setAttribute("aria-hidden", String(!open));

    if (main) main.inert = open;
    if (footer) footer.inert = open;

    if (open) {
      window.setTimeout(() => {
        nav?.querySelector("a")?.focus({ preventScroll: true });
      }, 60);
    } else if (returnFocus) {
      navToggle.focus();
    }
  };

  navToggle?.addEventListener("click", () => {
    setMenu(!header.classList.contains("is-menu-open"));
  });

  navScrim?.addEventListener("click", () => setMenu(false, true));

  navLinks.forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && header?.classList.contains("is-menu-open")) {
      setMenu(false, true);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 960 && header?.classList.contains("is-menu-open")) {
      setMenu(false);
    }
  });

  /* Header state --------------------------------------------------------- */
  let scrollTicking = false;

  const updateHeader = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 28);
    scrollTicking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        window.requestAnimationFrame(updateHeader);
        scrollTicking = true;
      }
    },
    { passive: true }
  );
  updateHeader();

  /* Active navigation ---------------------------------------------------- */
  const linkById = new Map(
    navLinks.map((link) => [link.getAttribute("href").slice(1), link])
  );
  const observedSections = [...document.querySelectorAll("main section[id]")]
    .filter((section) => linkById.has(section.id));

  if ("IntersectionObserver" in window && observedSections.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          linkById.forEach((link) => link.classList.remove("is-active"));
          linkById.get(entry.target.id)?.classList.add("is-active");
        });
      },
      { rootMargin: "-38% 0px -55% 0px", threshold: 0 }
    );

    observedSections.forEach((section) => sectionObserver.observe(section));
  }

  /* Reveal on scroll ----------------------------------------------------- */
  const revealItems = [...document.querySelectorAll("[data-reveal]")];

  if (!reduceMotion && "IntersectionObserver" in window) {
    revealItems.forEach((item) => item.classList.add("reveal-ready"));

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -7% 0px", threshold: 0.08 }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  }

  /* Copy email ----------------------------------------------------------- */
  const copyButton = document.querySelector("[data-copy-email]");
  const copyLabel = copyButton?.querySelector("[data-copy-label]");
  const copyStatus = document.querySelector("[data-copy-status]");
  let copyResetTimer;

  const legacyCopy = (text) => {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "-9999px";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();

    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (error) {
      copied = false;
    }

    textarea.remove();
    return copied;
  };

  const copyText = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (error) {
        return legacyCopy(text);
      }
    }
    return legacyCopy(text);
  };

  copyButton?.addEventListener("click", async () => {
    const email = copyButton.dataset.copyEmail;
    const copied = await copyText(email);

    if (copyLabel) {
      copyLabel.textContent = copied ? "Copied" : "Copy failed";
    }
    if (copyStatus) {
      copyStatus.textContent = copied
        ? "Email address copied to clipboard."
        : "Could not copy the email address. Please select it manually.";
    }

    copyButton.classList.toggle("is-copied", copied);
    window.clearTimeout(copyResetTimer);
    copyResetTimer = window.setTimeout(() => {
      if (copyLabel) copyLabel.textContent = "Copy email";
      copyButton.classList.remove("is-copied");
      if (copyStatus) copyStatus.textContent = "";
    }, 2200);
  });
})();
