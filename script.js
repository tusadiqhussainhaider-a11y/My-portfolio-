document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".navigation");

  const closeMenu = () => {
    if (!menuToggle || !navigation) return;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    navigation.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  };

  if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
      navigation.classList.toggle("is-open", !isOpen);
      document.body.classList.toggle("menu-open", !isOpen);
    });

    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
  }

  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    revealElements.forEach((element) => revealObserver.observe(element));
  } else {
    revealElements.forEach((element) => element.classList.add("is-visible"));
  }

  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".navigation a");
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach((section) => sectionObserver.observe(section));
  }

  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.getElementById("name").value.trim();
      const business = document.getElementById("business").value.trim();
      const websiteType = document.getElementById("website-type").value;
      const budget = document.getElementById("budget").value;
      const details = document.getElementById("message").value.trim();

      const message = [
        "Hello Tusadiq, I want to discuss a website project.",
        "",
        `Name: ${name}`,
        `Business: ${business}`,
        `Website type: ${websiteType}`,
        `Budget: ${budget}`,
        `Project details: ${details}`
      ].join("\n");

      window.open(`https://wa.me/923428423052?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    });
  }

  window.addEventListener("resize", () => {
    if (window.innerWidth > 800) closeMenu();
  });

  const portrait = document.querySelector(".portrait-wrap img");
  const hero = document.querySelector(".hero");
  if (portrait && hero) {
    const updatePortrait = () => {
      if (window.innerWidth <= 800) {
        portrait.style.transform = "none";
        return;
      }
      const heroRect = hero.getBoundingClientRect();
      const travel = Math.max(0, Math.min(1, -heroRect.top / Math.max(hero.offsetHeight, 1)));
      const scale = 1 + travel * 0.05;
      const lift = travel * 12;
      portrait.style.transform = `translateY(${lift}px) scale(${scale})`;
    };

    updatePortrait();
    window.addEventListener("scroll", updatePortrait, { passive: true });
    window.addEventListener("resize", updatePortrait);
  }
});
