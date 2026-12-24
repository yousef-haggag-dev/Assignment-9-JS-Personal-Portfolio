var btnMood = document.getElementById("theme-toggle-button");
var html = document.documentElement;
var btnToggle = document.getElementById("settings-toggle");
var saidBar = document.getElementById("settings-sidebar");
var btnClose = document.getElementById("close-settings");
var btnReset = document.getElementById("reset-settings");
var fontOpt = document.querySelectorAll(".font-option");
var themeColorsGrid = document.getElementById("theme-colors-grid");
var btnToTop = document.getElementById("scroll-to-top");
var about = document.getElementById("about");
var navLinks = document.querySelectorAll(".nav-link");
var filterButtons = document.querySelectorAll(".portfolio-filter");
var portfolioItems = document.querySelectorAll(".portfolio-item");

var carousel = document.getElementById("testimonials-carousel");
var testimonialCards = document.querySelectorAll(".testimonial-card");
var btnNext = document.getElementById("next-testimonial");
var btnPrev = document.getElementById("prev-testimonial");
var dotsContainer = document.querySelector('[aria-label="مؤشرات التوصيات"]');

if (localStorage.getItem("theme") === "light") {
  html.classList.remove("dark");
} else {
  html.classList.add("dark");
}

btnMood.addEventListener("click", function () {
  var dark = html.classList.toggle("dark");
  localStorage.setItem("theme", dark ? "dark" : "light");
});

btnToggle.addEventListener("click", function () {
  saidBar.classList.toggle("translate-x-full");
});

btnClose.addEventListener("click", function () {
  saidBar.classList.add("translate-x-full");
});

btnReset.addEventListener("click", function () {
  saidBar.classList.add("translate-x-full");
});

var savedFont = localStorage.getItem("font");

if (savedFont !== null) {
  document.body.classList.remove(
    "font-alexandria",
    "font-tajawal",
    "font-cairo",
  );

  document.body.classList.add(`font-${savedFont}`);
} else {
  document.body.classList.add("font-tajawal");
}

for (var i = 0; i < fontOpt.length; i++) {
  fontOpt[i].addEventListener("click", function (e) {
    var font = e.currentTarget.dataset.font;
    document.body.classList.remove(
      "font-alexandria",
      "font-tajawal",
      "font-cairo",
    );
    document.body.classList.add(`font-${font}`);
    localStorage.setItem("font", font);
  });
}

var colors = [
  { primary: "#6366f1", secondary: "#8b5cf6", accent: "#a855f7" },
  { primary: "#ec4899", secondary: "#f97316", accent: "#f59e0b" },
  { primary: "#10b981", secondary: "#059669", accent: "#14b8a6" },
  { primary: "#3b82f6", secondary: "#06b6d4", accent: "#0ea5e9" },
  { primary: "#ef4444", secondary: "#f43f5e", accent: "#f97316" },
  { primary: "#f59e0b", secondary: "#ea580c", accent: "#eab308" },
];

function applyColor(color) {
  html.style.setProperty("--color-primary", color.primary);
  html.style.setProperty("--color-secondary", color.secondary);
  html.style.setProperty("--color-accent", color.accent);
}

colors.forEach(function (color, index) {
  var colorBtn = document.createElement("button");
  colorBtn.type = "button";
  colorBtn.classList.add(
    "w-12",
    "h-12",
    "rounded-full",
    "cursor-pointer",
    "transition-all",
    "hover:scale-110",
  );
  colorBtn.style.background = `linear-gradient(135deg, ${color.primary}, ${color.secondary})`;
  colorBtn.setAttribute("aria-label", "Choose theme color " + (index + 1));

  colorBtn.addEventListener("click", function () {
    applyColor(color);
    localStorage.setItem("themeColor", index);
  });

  themeColorsGrid.appendChild(colorBtn);
});

var savedColor = localStorage.getItem("themeColor");
if (savedColor !== null && colors[savedColor]) {
  applyColor(colors[savedColor]);
}

btnReset.addEventListener("click", function () {
  html.style.removeProperty("--color-primary");
  html.style.removeProperty("--color-secondary");
  html.style.removeProperty("--color-accent");

  document.body.classList.remove("font-alexandria", "font-cairo");
  document.body.classList.add("font-tajawal");

  localStorage.removeItem("themeColor");
  localStorage.removeItem("font");
});

window.addEventListener("scroll", function () {
  if (window.scrollY >= about.offsetTop - 100) {
    btnToTop.classList.remove("opacity-0", "invisible");
  } else {
    btnToTop.classList.add("opacity-0", "invisible");
  }
});

btnToTop.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function setActiveLink() {
  var currentId = "";

  for (var i = 0; i < navLinks.length; i++) {
    var section = document.querySelector(navLinks[i].getAttribute("href"));

    if (window.scrollY >= section.offsetTop - 100) {
      currentId = section.id;
    }
  }

  for (var i = 0; i < navLinks.length; i++) {
    if (navLinks[i].getAttribute("href") === "#" + currentId) {
      navLinks[i].classList.add("active", "text-primary");
      navLinks[i].classList.remove("text-slate-600", "dark:text-slate-300");
    } else {
      navLinks[i].classList.remove("active", "text-primary");
      navLinks[i].classList.add("text-slate-600", "dark:text-slate-300");
    }
  }
}
window.addEventListener("scroll", setActiveLink);
setActiveLink();

var activeClasses = [
  "active",
  "bg-linear-to-r",
  "from-primary",
  "to-secondary",
  "text-white",
];
var inactiveClasses = [
  "bg-white",
  "dark:bg-slate-800",
  "text-slate-600",
  "dark:text-slate-300",
  "border",
  "border-slate-300",
  "dark:border-slate-700",
  "hover:bg-slate-100",
  "dark:hover:bg-slate-700",
];

for (var i = 0; i < filterButtons.length; i++) {
  filterButtons[i].addEventListener("click", function (e) {
    var clickedBtn = e.currentTarget;
    var selectedFilter = clickedBtn.getAttribute("data-filter");

    for (var j = 0; j < filterButtons.length; j++) {
      var btn = filterButtons[j];

      if (btn === clickedBtn) {
        btn.classList.remove(...inactiveClasses);
        btn.classList.add(...activeClasses);
        btn.setAttribute("aria-pressed", "true");
      } else {
        btn.classList.remove(...activeClasses);
        btn.classList.add(...inactiveClasses);
        btn.setAttribute("aria-pressed", "false");
      }
    }

    for (var k = 0; k < portfolioItems.length; k++) {
      var item = portfolioItems[k];
      var itemCategory = item.getAttribute("data-category");

      if (selectedFilter === "all" || itemCategory === selectedFilter) {
        item.classList.remove("hidden");
      } else {
        item.classList.add("hidden");
      }
    }
  });
}

var currentSlide = 0;

function getMaxSlide() {
  var visibleCards = Math.round(
    carousel.offsetWidth / testimonialCards[0].offsetWidth,
  );
  return testimonialCards.length - visibleCards;
}

function moveCarousel() {
  var move = currentSlide * testimonialCards[0].offsetWidth;
  carousel.style.transform = `translateX(${move}px)`;

  var dots = dotsContainer.children;

  for (var i = 0; i < dots.length; i++) {
    if (i === currentSlide) {
      dots[i].classList.add("bg-accent");
      dots[i].classList.remove("bg-slate-400", "dark:bg-slate-600");
      dots[i].setAttribute("aria-selected", "true");
    } else {
      dots[i].classList.remove("bg-accent");
      dots[i].classList.add("bg-slate-400", "dark:bg-slate-600");
      dots[i].setAttribute("aria-selected", "false");
    }
  }
}

function createDots() {
  dotsContainer.innerHTML = "";

  for (var i = 0; i <= getMaxSlide(); i++) {
    var dot = document.createElement("button");
    dot.type = "button";
    dot.classList.add(
      "carousel-indicator",
      "w-3",
      "h-3",
      "rounded-full",
      "cursor-pointer",
      "transition-all",
      "hover:scale-125",
    );
    dot.setAttribute("data-index", i);
    dot.setAttribute("aria-label", "التوصية " + (i + 1));

    dot.addEventListener("click", function (e) {
      currentSlide = Number(e.currentTarget.dataset.index);
      moveCarousel();
    });

    dotsContainer.appendChild(dot);
  }
}

btnNext.addEventListener("click", function () {
  if (currentSlide >= getMaxSlide()) {
    currentSlide = 0;
  } else {
    currentSlide++;
  }
  moveCarousel();
});

btnPrev.addEventListener("click", function () {
  if (currentSlide <= 0) {
    currentSlide = getMaxSlide();
  } else {
    currentSlide--;
  }
  moveCarousel();
});

window.addEventListener("resize", function () {
  if (currentSlide > getMaxSlide()) {
    currentSlide = getMaxSlide();
  }
  createDots();
  moveCarousel();
});

createDots();
moveCarousel();
