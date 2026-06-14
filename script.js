// ===== NAVIGATION =====
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("active");
  hamburger.classList.toggle("active");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
    hamburger.classList.remove("active");
  });
});

// ===== SMOOTH SCROLL BEHAVIOR =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (href !== "#") {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }
  });
});

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

const animatedElements = document.querySelectorAll(
  ".skill-category, .project-card, .timeline-item, .contact-item",
);

animatedElements.forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(30px)";
  el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  observer.observe(el);
});

// ===== NAVBAR SCROLL EFFECT =====
let lastScrollTop = 0;
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

  if (scrollTop > 100) {
    navbar.style.background = "rgba(15, 15, 30, 0.95)";
    navbar.style.boxShadow = "0 10px 30px rgba(0, 212, 255, 0.1)";
  } else {
    navbar.style.background = "rgba(15, 15, 30, 0.9)";
    navbar.style.boxShadow = "none";
  }

  lastScrollTop = scrollTop;
});

// ===== PARALLAX EFFECT =====
const parallaxElements = document.querySelectorAll(".hero-content");

window.addEventListener("mousemove", (e) => {
  const x = e.clientX / window.innerWidth;
  const y = e.clientY / window.innerHeight;

  parallaxElements.forEach((el) => {
    el.style.transform = `perspective(1000px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`;
  });
});

// ===== CURSOR TRACKING =====
const cursorTrail = [];
const cursorTrailLength = 30;

document.addEventListener("mousemove", (e) => {
  if (cursorTrail.length < cursorTrailLength) {
    const newTrail = document.createElement("div");
    newTrail.style.position = "fixed";
    newTrail.style.left = e.clientX + "px";
    newTrail.style.top = e.clientY + "px";
    newTrail.style.width = "8px";
    newTrail.style.height = "8px";
    newTrail.style.borderRadius = "50%";
    newTrail.style.background =
      "radial-gradient(circle, rgba(0, 212, 255, 0.8), rgba(0, 212, 255, 0))";
    newTrail.style.pointerEvents = "none";
    newTrail.style.zIndex = "999";
    newTrail.style.boxShadow = "0 0 10px rgba(0, 212, 255, 0.5)";

    document.body.appendChild(newTrail);
    cursorTrail.push(newTrail);

    if (cursorTrail.length > cursorTrailLength) {
      const oldTrail = cursorTrail.shift();
      oldTrail.remove();
    }
  }
});

// Fade out cursor trail
setInterval(() => {
  cursorTrail.forEach((trail, index) => {
    const opacity = 1 - index / cursorTrailLength;
    trail.style.opacity = opacity;
  });
}, 50);

// ===== STATS COUNTER ANIMATION =====
const infoCards = document.querySelectorAll(".info-card p");

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting && !entry.target.classList.contains("counted")) {
      entry.target.classList.add("counted");
      const text = entry.target.textContent;
      const isNumber = /\d+/.test(text);

      if (isNumber) {
        const number = parseInt(text);
        animateCounter(entry.target, number);
      }
    }
  });
}, observerOptions);

infoCards.forEach((card) => counterObserver.observe(card));

function animateCounter(element, target) {
  let current = 0;
  const increment = target / 50;
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent =
        target + (element.textContent.includes("+") ? "+" : "");
      clearInterval(timer);
    } else {
      element.textContent =
        Math.floor(current) + (element.textContent.includes("+") ? "+" : "");
    }
  }, 30);
}

// ===== 3D TILT EFFECT ON CARDS =====
const tiltElements = document.querySelectorAll(".project-card, .info-card");

tiltElements.forEach((element) => {
  element.addEventListener("mousemove", (e) => {
    const rect = element.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;

    element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
  });

  element.addEventListener("mouseleave", () => {
    element.style.transform =
      "perspective(1000px) rotateX(0) rotateY(0) scale(1)";
  });
});

// ===== ACTIVE NAV LINK =====
const sections = document.querySelectorAll("section");
const navLinksList = document.querySelectorAll(".nav-link");

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const sectionId = entry.target.getAttribute("id");
        navLinksList.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("active");
            link.style.color = "var(--primary)";
            link.style.borderBottom = "2px solid var(--primary)";
          } else {
            link.style.color = "var(--gray)";
            link.style.borderBottom = "none";
          }
        });
      }
    });
  },
  { threshold: 0.3 },
);

sections.forEach((section) => navObserver.observe(section));

// ===== DYNAMIC BACKGROUND ANIMATION =====
const canvas = document.createElement("canvas");
canvas.style.position = "fixed";
canvas.style.top = "0";
canvas.style.left = "0";
canvas.style.width = "100%";
canvas.style.height = "100%";
canvas.style.zIndex = "-1";
canvas.style.opacity = "0.3";
document.body.appendChild(canvas);

const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];
const particleCount = 50;

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 3 + 1;
    this.speedX = Math.random() * 2 - 1;
    this.speedY = Math.random() * 2 - 1;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;

    if (this.x > canvas.width) this.x = 0;
    if (this.x < 0) this.x = canvas.width;
    if (this.y > canvas.height) this.y = 0;
    if (this.y < 0) this.y = canvas.height;
  }

  draw() {
    ctx.fillStyle = "rgba(0, 212, 255, 0.5)";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

for (let i = 0; i < particleCount; i++) {
  particles.push(new Particle());
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach((particle) => {
    particle.update();
    particle.draw();
  });

  // Draw lines between particles
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < 100) {
        ctx.strokeStyle = `rgba(0, 212, 255, ${0.2 * (1 - distance / 100)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(animateParticles);
}

animateParticles();

// Resize canvas on window resize
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// ===== PROJECT CARD LINK HANDLING =====
document.querySelectorAll(".project-links a").forEach((link) => {
  if (link.getAttribute("href") === "#") {
    link.style.cursor = "not-allowed";
    link.style.opacity = "0.5";
  }
});

// ===== DOWNLOAD RESUME TRACKING =====
document.querySelectorAll('a[href*="resume.pdf"]').forEach((link) => {
  link.addEventListener("click", () => {
    console.log("Resume download initiated");
  });
});

// ===== PAGE LOAD ANIMATION =====
window.addEventListener("load", () => {
  document.body.style.opacity = "1";
});

// ===== TYPING EFFECT FOR HERO TITLE =====
const titleWords = document.querySelectorAll(".title-word");
titleWords.forEach((word, index) => {
  word.style.animation = `slideUp 0.8s ease-out ${index * 0.2}s both`;
});

// ===== SCROLL-TRIGGERED ANIMATIONS FOR TIMELINE =====
const timelineItems = document.querySelectorAll(".timeline-item");

const timelineObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        entry.target.style.transition = "all 0.8s ease";
      }
    });
  },
  { threshold: 0.5 },
);

timelineItems.forEach((item) => timelineObserver.observe(item));

// ===== SKILL TAGS CLICK ANIMATION =====
document.querySelectorAll(".skill-tag").forEach((tag) => {
  tag.addEventListener("click", () => {
    tag.style.animation = "pulse 0.6s ease";
    setTimeout(() => {
      tag.style.animation = "";
    }, 600);
  });
});

console.log("🚀 Portfolio loaded and ready!");
