
/* =================================
   1. AUTOMATIC COPYRIGHT YEAR
================================= */

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}


/* =================================
   2. MOBILE NAVIGATION MENU
================================= */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

    // Close menu after selecting a link

    document.querySelectorAll(".nav-links a").forEach(function(link) {

        link.addEventListener("click", function() {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.textContent = "☰";

        });

    });

}


/* =================================
   3. DARK / LIGHT MODE
================================= */

// THEME MODE - SHARED ACROSS PAGES

const themeButton = document.getElementById("theme-button");

// Load saved theme
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {
    document.body.classList.add("light-mode");
} else {
    document.body.classList.remove("light-mode");
}

// Update icon based on current theme
function updateThemeIcon() {
    if (!themeButton) return;

    const isLightMode = document.body.classList.contains("light-mode");

    themeButton.textContent = isLightMode ? "🌙" : "☀️";

    themeButton.setAttribute(
        "aria-label",
        isLightMode ? "Switch to dark mode" : "Switch to light mode"
    );

    themeButton.setAttribute("title", 
        isLightMode ? "Dark Mode" : "Light Mode"
    );
}

// Display correct icon on page load
updateThemeIcon();

// Theme toggle
if (themeButton) {
    themeButton.addEventListener("click", () => {

        document.body.classList.toggle("light-mode");

        const currentTheme =
            document.body.classList.contains("light-mode")
                ? "light"
                : "dark";

        localStorage.setItem("portfolio-theme", currentTheme);

        updateThemeIcon();
    });
}

/* =================================
   4. WELCOME NOTIFICATION
================================= */

// Project Filtering
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        const selectedFilter = button.dataset.filter;

        // Update active button
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        // Filter project cards
        projectCards.forEach(card => {
            const category = card.dataset.category;

            if (
                selectedFilter === "all" ||
                category === selectedFilter
            ) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }
        });
    });
});

// Project Details Data

const projectDetails = {

    radio: {
        title: "Radio Communication Systems",
        category: "TELECOMMUNICATIONS",
        description: "Technical configuration, integration, and troubleshooting of digital radio communication systems, repeaters, and IP connectivity.",
        responsibilities: "System configuration, technical support, troubleshooting, coordination, and aftersales service activities.",
        technologies: "DMR | IP Networking | Radio Systems | Repeaters"
    },

    aftersales: {
        title: "Aftersales Management System",
        category: "SOFTWARE DEVELOPMENT",
        description: "A management application concept designed to organize repair documentation, RMA records, spare-parts tracking, and service monitoring.",
        responsibilities: "System planning, workflow design, requirements analysis, and application development.",
        technologies: "Java | Android | Database | Google Drive API"
    },

    android: {
        title: "Android Application Projects",
        category: "ANDROID DEVELOPMENT",
        description: "Android application development focused on productivity tools, technical utilities, and mobile software solutions.",
        responsibilities: "Application planning, user interface design, Java programming, and testing.",
        technologies: "Java | XML | Android Studio"
    }

};

// Open Project Modal

function openProject(projectId) {

    const project = projectDetails[projectId];

    if (!project) return;

    document.getElementById("modal-title").textContent = project.title;
    document.getElementById("modal-category").textContent = project.category;
    document.getElementById("modal-description").textContent = project.description;
    document.getElementById("modal-responsibilities").textContent = project.responsibilities;
    document.getElementById("modal-technologies").textContent = project.technologies;

    document.getElementById("project-modal").classList.add("show");
}

// Close Project Modal

function closeProject() {
    document.getElementById("project-modal").classList.remove("show");
}

// Close when clicking outside the popup

document.getElementById("project-modal").addEventListener("click", function(event) {
    if (event.target === this) {
        closeProject();
    }
});

// Close with Escape key

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeProject();
    }
});
