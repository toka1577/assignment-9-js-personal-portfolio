const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-links a[href^='#']");

function activeLink() {
    let currentSection = "";

    sections.forEach(function (section) {
        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach(function (link) {
        link.classList.remove("text-primary", "font-bold");
        link.classList.add("text-slate-600");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("text-primary", "font-bold");
            link.classList.remove("text-slate-600");
        }
    });
}

window.addEventListener("scroll", activeLink);

const themeButton = document.getElementById("theme-toggle-button");
const html = document.documentElement;

if (localStorage.getItem("theme") === "dark") {
    html.classList.add("dark");
} else if (localStorage.getItem("theme") === "light") {
    html.classList.remove("dark");
}

function updateThemeButton() {
    if (html.classList.contains("dark")) {
        themeButton.setAttribute("aria-pressed", "true");
    } else {
        themeButton.setAttribute("aria-pressed", "false");
    }
}

updateThemeButton();

themeButton.addEventListener("click", function () {

    html.classList.toggle("dark");

    if (html.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }

    updateThemeButton();
});

const portfolioFilters = document.querySelectorAll(".portfolio-filter");
const portfolioItems = document.querySelectorAll(".portfolio-item");

portfolioFilters.forEach(function (button) {

    button.addEventListener("click", function () {

        portfolioFilters.forEach(function (btn) {
            btn.classList.remove("active");
            btn.classList.remove("bg-linear-to-r", "from-primary", "to-secondary", "text-white");

            btn.classList.add("bg-white", "dark:bg-slate-800", "text-slate-600");
        });

        button.classList.add("active");
        button.classList.remove("bg-white", "dark:bg-slate-800", "text-slate-600");

        button.classList.add("bg-linear-to-r", "from-primary", "to-secondary", "text-white");

        const filterValue = button.getAttribute("data-filter");

        portfolioItems.forEach(function (item) {

            const category = item.getAttribute("data-category");

            if (filterValue === "all" || category === filterValue) {
                item.classList.remove("hidden");
            } else {
                item.classList.add("hidden");
            }

        });

    });

});

const carousel = document.getElementById("testimonials-carousel");
const testimonialCards = document.querySelectorAll(".testimonial-card");

const nextButton = document.getElementById("next-testimonial");
const prevButton = document.getElementById("prev-testimonial");

const indicators = document.querySelectorAll(".carousel-indicator");

let currentSlide = 0;

function getVisibleCards() {

    if (window.innerWidth >= 1024) {
        return 3;
    } else if (window.innerWidth >= 640) {
        return 2;
    } else {
        return 1;
    }

}

function updateCarousel() {

    const visibleCards = getVisibleCards();

    const maxSlide = Math.max(0, testimonialCards.length - visibleCards);

    if (currentSlide > maxSlide) {
        currentSlide = maxSlide;
    }

    const cardWidth = testimonialCards[0].getBoundingClientRect().width;

    carousel.style.transform = `translateX(${currentSlide * cardWidth}px)`;

    indicators.forEach(function (indicator, index) {

        const indicatorSlide = Math.round(
            (index / Math.max(1, indicators.length - 1)) * maxSlide
        );

        if (indicatorSlide === currentSlide) {
            indicator.classList.add("bg-accent");
            indicator.classList.remove("bg-slate-400", "dark:bg-slate-600");
            indicator.setAttribute("aria-selected", "true");
        } else {
            indicator.classList.remove("bg-accent");
            indicator.classList.add("bg-slate-400", "dark:bg-slate-600");
            indicator.setAttribute("aria-selected", "false");
        }

    });

}

nextButton.addEventListener("click", function () {

    const maxSlide = Math.max(0, testimonialCards.length - getVisibleCards());

    if (currentSlide < maxSlide) {
        currentSlide++;
    } else {
        currentSlide = 0;
    }

    updateCarousel();

});

prevButton.addEventListener("click", function () {

    const maxSlide = Math.max(0, testimonialCards.length - getVisibleCards());

    if (currentSlide > 0) {
        currentSlide--;
    } else {
        currentSlide = maxSlide;
    }

    updateCarousel();

});

indicators.forEach(function (indicator) {

    indicator.addEventListener("click", function () {

        const maxSlide = Math.max(0, testimonialCards.length - getVisibleCards());

        const index = Number(indicator.getAttribute("data-index"));

        currentSlide = Math.round(
            (index / Math.max(1, indicators.length - 1)) * maxSlide
        );

        updateCarousel();

    });

});

window.addEventListener("resize", updateCarousel);

updateCarousel();

const settingsToggle = document.getElementById("settings-toggle");
const settingsSidebar = document.getElementById("settings-sidebar");
const closeSettings = document.getElementById("close-settings");

function openSettings() {

    settingsSidebar.classList.remove("translate-x-full");

    settingsToggle.setAttribute("aria-expanded", "true");
    settingsSidebar.setAttribute("aria-hidden", "false");

}

function hideSettings() {

    settingsSidebar.classList.add("translate-x-full");

    settingsToggle.setAttribute("aria-expanded", "false");
    settingsSidebar.setAttribute("aria-hidden", "true");

}

settingsToggle.addEventListener("click", openSettings);

closeSettings.addEventListener("click", hideSettings);

const fontOptions = document.querySelectorAll(".font-option");

const fonts = {
    tajawal: "Tajawal",
    cairo: "Cairo",
    alexandria: "Alexandria"
};

fontOptions.forEach(function (button) {

    button.addEventListener("click", function () {

        const fontName = button.getAttribute("data-font");

        document.body.style.fontFamily = fonts[fontName] + ", sans-serif";

        fontOptions.forEach(function (fontButton) {

            fontButton.classList.remove("active");
            fontButton.setAttribute("aria-checked", "false");

        });

        button.classList.add("active");
        button.setAttribute("aria-checked", "true");

        localStorage.setItem("selectedFont", fontName);

    });

});

const savedFont = localStorage.getItem("selectedFont");

if (savedFont && fonts[savedFont]) {

    document.body.style.fontFamily = fonts[savedFont] + ", sans-serif";

    fontOptions.forEach(function (button) {

        if (button.getAttribute("data-font") === savedFont) {
            button.classList.add("active");
            button.setAttribute("aria-checked", "true");
        } else {
            button.classList.remove("active");
            button.setAttribute("aria-checked", "false");
        }

    });

}

const colorsGrid = document.getElementById("theme-colors-grid");

const colors = [
    {
        primary: "#6366f1",
        secondary: "#8b5cf6",
        accent: "#ec4899"
    },
    {
        primary: "#0ea5e9",
        secondary: "#06b6d4",
        accent: "#14b8a6"
    },
    {
        primary: "#10b981",
        secondary: "#059669",
        accent: "#84cc16"
    },
    {
        primary: "#f97316",
        secondary: "#ea580c",
        accent: "#eab308"
    },
    {
        primary: "#ec4899",
        secondary: "#d946ef",
        accent: "#a855f7"
    },
    {
        primary: "#ef4444",
        secondary: "#f97316",
        accent: "#f59e0b"
    },
    {
        primary: "#64748b",
        secondary: "#475569",
        accent: "#94a3b8"
    },
    {
        primary: "#8b5cf6",
        secondary: "#6366f1",
        accent: "#06b6d4"
    }
];

function changeColors(color) {

    document.documentElement.style.setProperty("--color-primary", color.primary);

    document.documentElement.style.setProperty("--color-secondary", color.secondary);

    document.documentElement.style.setProperty("--color-accent", color.accent);

    localStorage.setItem("selectedColors", JSON.stringify(color));

}

colors.forEach(function (color) {

    const colorButton = document.createElement("button");

    colorButton.type = "button";
    colorButton.className = "w-10 h-10 rounded-full border-4 border-white shadow-md hover:scale-110 transition-all";

    colorButton.style.background = `linear-gradient(135deg, ${color.primary}, ${color.secondary}, ${color.accent})`;

    colorButton.addEventListener("click", function () {
        changeColors(color);
    });

    colorsGrid.appendChild(colorButton);

});

const savedColors = localStorage.getItem("selectedColors");

if (savedColors) {
    changeColors(JSON.parse(savedColors));
}

const resetSettings = document.getElementById("reset-settings");

resetSettings.addEventListener("click", function () {

    
    const defaultColors = colors[0];

    changeColors(defaultColors);

    document.body.style.fontFamily = "Tajawal, sans-serif";

    localStorage.removeItem("selectedFont");

    fontOptions.forEach(function (button) {

        button.classList.remove("active");

        button.setAttribute("aria-checked", "false");

        if (button.getAttribute("data-font") === "tajawal") {
            button.classList.add("active");
            button.setAttribute("aria-checked", "true");
        }

    });

    html.classList.remove("dark");

    localStorage.setItem("theme", "light");

    updateThemeButton();

});

const scrollToTop = document.getElementById("scroll-to-top");

window.addEventListener("scroll", function () {

    if (window.scrollY > 400) {

        scrollToTop.classList.remove("opacity-0", "invisible");

        scrollToTop.classList.add("opacity-100", "visible");

    } else {

        scrollToTop.classList.remove("opacity-100", "visible");

        scrollToTop.classList.add("opacity-0", "invisible");

    }

});

scrollToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
