// Mobile Menu Toggle
const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
const mobileMenuClose = document.querySelector(".mobile-menu-close");
const mobileMenu = document.getElementById("mobileMenu");

mobileMenuBtn.addEventListener("click", () => {
  mobileMenu.classList.add("active");
});

mobileMenuClose.addEventListener("click", () => {
  mobileMenu.classList.remove("active");
});

// Close menu when clicking links
const mobileLinks = document.querySelectorAll(".mobile-menu-links a");
mobileLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("active");
  });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const targetId = this.getAttribute("href");
    if (targetId === "#") return;

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 100,
        behavior: "smooth",
      });
    }
  });
});

// Chart Theme Toggle
const darkThemeBtn = document.getElementById("darkThemeBtn");
const lightThemeBtn = document.getElementById("lightThemeBtn");
const dexChart = document.getElementById("dexChart");

darkThemeBtn.addEventListener("click", () => {
  // Update iframe src with dark theme
  dexChart.src =
    "https://dexscreener.com/solana/?embed=1&theme=dark&chartInterval=1h&chartType=basic";

  // Update active button
  darkThemeBtn.classList.add("active");
  lightThemeBtn.classList.remove("active");
});

lightThemeBtn.addEventListener("click", () => {
  // Update iframe src with light theme
  dexChart.src =
    "https://dexscreener.com/solana/?embed=1&theme=light&chartInterval=1h&chartType=basic";

  // Update active button
  lightThemeBtn.classList.add("active");
  darkThemeBtn.classList.remove("active");
});

// Add floating elements animation
document.addEventListener("DOMContentLoaded", () => {
  const floatingElements = document.querySelectorAll(".floating-element");
  floatingElements.forEach((element, index) => {
    element.style.animationDelay = `${index * 5}s`;
  });

  // Add scroll animation to sections
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  // Observe sections
  const sections = document.querySelectorAll(
    ".section, .hero, .quote-section, .chart-section",
  );
  sections.forEach((section) => {
    section.style.opacity = "0";
    section.style.transform = "translateY(30px)";
    section.style.transition = "opacity 0.8s, transform 0.8s";
    observer.observe(section);
  });

  // Spark button animation
  const sparkBtn = document.getElementById("sparkBtn");
  sparkBtn.addEventListener("click", createSparkEffect);

  // Add mouse parallax effect
  document.addEventListener("mousemove", (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;

    document.querySelector(".hero h1").style.transform =
      `translate(${x}px, ${y}px)`;
    document.querySelector(".hero-spark").style.transform =
      `translate(-50%, -50%) translate(${x * 0.5}px, ${y * 0.5}px)`;
  });

  // Create spark effect on click
  function createSparkEffect(e) {
    const btnRect = sparkBtn.getBoundingClientRect();
    const btnCenterX = btnRect.left + btnRect.width / 2;
    const btnCenterY = btnRect.top + btnRect.height / 2;

    // Create multiple spark particles
    for (let i = 0; i < 15; i++) {
      const spark = document.createElement("div");
      spark.classList.add("spark");

      // Random position around button
      const angle = Math.random() * Math.PI * 2;
      const distance = 50 + Math.random() * 100;
      const sparkX = btnCenterX + Math.cos(angle) * distance;
      const sparkY = btnCenterY + Math.sin(angle) * distance;

      spark.style.left = `${sparkX}px`;
      spark.style.top = `${sparkY}px`;

      document.body.appendChild(spark);

      // Animate spark
      const duration = 800 + Math.random() * 400;
      const targetX = sparkX + (Math.random() - 0.5) * 200;
      const targetY = sparkY - 100 - Math.random() * 200;

      spark.animate(
        [
          {
            transform: "translate(0, 0) scale(1)",
            opacity: 1,
          },
          {
            transform: `translate(${targetX - sparkX}px, ${targetY - sparkY}px) scale(0)`,
            opacity: 0,
          },
        ],
        {
          duration: duration,
          easing: "cubic-bezier(0.215, 0.610, 0.355, 1)",
        },
      );

      // Remove spark after animation
      setTimeout(() => {
        spark.remove();
      }, duration);
    }

    // Add sound effect (in a real implementation)
    console.log("Spark sound effect!");

    // Pulse animation for button
    sparkBtn.style.animation = "none";
    setTimeout(() => {
      sparkBtn.style.animation = "sparkPulse 2s infinite";
    }, 10);
  }

  // Add keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (e.key === "i" || e.key === "I") {
      sparkBtn.click();
    }
    if (e.key === "Escape") {
      mobileMenu.classList.remove("active");
    }
    if (e.key === "d" || e.key === "D") {
      darkThemeBtn.click();
    }
    if (e.key === "l" || e.key === "L") {
      lightThemeBtn.click();
    }
  });

  // Add hover effect to roadmap dots
  const roadmapDots = document.querySelectorAll(".roadmap-dot");
  roadmapDots.forEach((dot) => {
    dot.addEventListener("mouseenter", () => {
      dot.style.boxShadow = "0 0 20px #FF4500";
      dot.style.transform = "scale(1.5)";
    });

    dot.addEventListener("mouseleave", () => {
      dot.style.boxShadow = "0 0 10px #FF4500";
      dot.style.transform = "scale(1)";
    });
  });

  // Animate features on scroll
  const featureObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
          }, index * 200);
        }
      });
    },
    { threshold: 0.1 },
  );

  document.querySelectorAll(".feature").forEach((feature) => {
    feature.style.opacity = "0";
    feature.style.transform = "translateY(30px)";
    feature.style.transition =
      "opacity 0.6s, transform 0.6s, border-color 0.3s, box-shadow 0.3s";
    featureObserver.observe(feature);
  });

  // Animate stats on scroll
  const statObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
          }, index * 100);
        }
      });
    },
    { threshold: 0.2 },
  );

  document.querySelectorAll(".stat-card").forEach((stat) => {
    stat.style.opacity = "0";
    stat.style.transform = "translateY(20px)";
    stat.style.transition = "opacity 0.5s, transform 0.5s";
    statObserver.observe(stat);
  });

  // Chart auto-refresh every 30 seconds
  setInterval(() => {
    const currentSrc = dexChart.src;
    // Force refresh by adding a timestamp parameter
    dexChart.src = currentSrc.split("&refresh")[0] + "&refresh=" + Date.now();
  }, 30000);
});
