document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector(".hamburger"),
        navLinks = document.querySelector("nav ul"),
        contactForm = document.getElementById("contactForm"),
        formMessage = document.getElementById("formMessage"),
        animatedElements = document.querySelectorAll(
          ".hero-content, .hero-image, .blog-card, .contact-info, .contact-form"
        );

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navLinks.classList.toggle("active");
  });

  document.querySelectorAll("nav ul li a").forEach(link => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      navLinks.classList.remove("active");
    });
  });

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", e => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute("href"));
      if (target) window.scrollTo({ top: target.offsetTop - 80, behavior: "smooth" });
    });
  });

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    document.querySelectorAll("section").forEach(sec => {
      const top = sec.offsetTop - 100,
            height = sec.offsetHeight,
            id = sec.getAttribute("id"),
            link = document.querySelector(`nav ul li a[href="#${id}"]`);
      if (scrollY >= top && scrollY < top + height) link.classList.add("active");
      else link.classList.remove("active");
    });
    animateOnScroll();
  });

  // Contact form
  contactForm.addEventListener("submit", e => {
    e.preventDefault();
    const name = contactForm.name.value.trim(),
          email = contactForm.email.value.trim(),
          subject = contactForm.subject.value.trim(),
          message = contactForm.message.value.trim();

    if (!name || !email || !subject || !message) {
      formMessage.textContent = "Please fill in all fields.";
      formMessage.className = "form-message error";
      return;
    }

    formMessage.textContent = "Thank you for your message! I will get back to you soon.";
    formMessage.className = "form-message success";
    contactForm.reset();
    setTimeout(() => (formMessage.style.display = "none"), 5000);
  });

  // Animate on scroll
  function animateOnScroll() {
    animatedElements.forEach(el => {
      if (el.getBoundingClientRect().top < window.innerHeight / 1.3) {
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      }
    });
  }

  // Initializing
  animatedElements.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "opacity 0.5s ease, transform 0.5s ease";
  });
  animateOnScroll();
});
