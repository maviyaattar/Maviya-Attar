/*=============== THEME TOGGLE ===============*/
(function () {
  const themeButton = document.getElementById("theme-button");
  const lightTheme = "light-theme";

  function applyTheme(theme) {
    const isLight = theme === "light";
    document.body.classList.toggle(lightTheme, isLight);
    if (themeButton) {
      const icon = themeButton.querySelector("i");
      if (icon) {
        icon.className = isLight ? "bx bx-moon" : "bx bx-sun";
      }
      themeButton.setAttribute(
        "aria-label",
        isLight ? "Switch to dark theme" : "Switch to light theme"
      );
    }
  }

  const savedTheme = localStorage.getItem("selected-theme");
  if (savedTheme) {
    applyTheme(savedTheme);
  }

  if (themeButton) {
    themeButton.addEventListener("click", () => {
      const nextTheme = document.body.classList.contains(lightTheme)
        ? "dark"
        : "light";
      applyTheme(nextTheme);
      localStorage.setItem("selected-theme", nextTheme);
    });
  }
})();

/*=============== ACTIVE NAV LINK ON SCROLL ===============*/
(function () {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav__link, .mobile-nav__link");

  if (!sections.length || !navLinks.length) return;

  function onScroll() {
    const scrollY = window.scrollY + 120;
    let currentId = "";

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollY >= top && scrollY < top + height) {
        currentId = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      if (!href || !href.startsWith("#")) return;
      link.classList.toggle("active-link", href === `#${currentId}`);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();

/*=============== PROJECT CATEGORY FILTER ===============*/
(function () {
  const filterBtns = document.querySelectorAll(".work__filter-btn");
  const cards = document.querySelectorAll(".project-card[data-category]");

  if (!filterBtns.length || !cards.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      cards.forEach((card) => {
        const categories = (card.getAttribute("data-category") || "").split(" ");
        const show = filter === "all" || categories.includes(filter);
        card.classList.toggle("hidden", !show);
      });
    });
  });
})();

/*=============== 100% STATIC CONTACT HANDLER (NO BACKEND) ===============*/
(function () {
  const form = document.getElementById("contactForm");
  const emailBtn = document.getElementById("sendEmailBtn");
  const toast = document.getElementById("contactToast");

  if (!form) return;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 3200);
  }

  function getPayload() {
    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const message = document.getElementById("contactMessage").value.trim();
    return { name, email, message };
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const { name, email, message } = getPayload();
    const text = `Hi Maviya, I'm ${name} (${email}).\n\n${message}`;
    const waUrl = `https://wa.me/919272486121?text=${encodeURIComponent(text)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
    showToast("Opening WhatsApp with your message.");
    form.reset();
  });

  if (emailBtn) {
    emailBtn.addEventListener("click", () => {
      const { name, email, message } = getPayload();
      if (!name || !message) {
        showToast("Please enter your name and message first.");
        return;
      }
      const subject = `Portfolio Inquiry from ${name}`;
      const body = `Name: ${name}\nEmail: ${email || "Not provided"}\n\n${message}`;
      window.location.href = `mailto:maviyaattar4@gmail.com?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;
      showToast("Opening your email client.");
    });
  }
})();
