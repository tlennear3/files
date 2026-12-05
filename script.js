// ---------- Data ----------
const projects = [
    {
        id: "flower",
        title: "Animated Flower",
        description: "A flower drawn and animated with only HTML and CSS: glowing pink petals, a stem, leaves, and a bloom animation on a dark background.",
        tech: ["HTML", "CSS"],
        status: "Completed",
        repoUrl: "https://github.com/tlennear3/flower"
    },
    {
        id: "vision-board",
        title: "Vision Board",
        description: "A vision board page that lays out personal goals and inspiration in a clean, visual layout.",
        tech: ["HTML", "CSS"],
        status: "Completed",
         repoUrl: "https://github.com/tlennear3/Vision-Board"
    },
    {
        id: "fitness",
        title: "Fitness Website",
        description: "A website for personal training that presents services and fitness information, with interactive features added through JavaScript.",
        tech: ["HTML", "CSS", "JavaScript"],
        status: "In progress",
         repoUrl: "https://github.com/tlennear3/Personal-Fitness-Page-1"
    }
];

const GITHUB_URL = "https://github.com/tlennear3";
const THEME_KEY = "portfolioTheme";
const FAVORITES_KEY = "portfolioFavorites";

let favorites = [];
let currentFilter = "all";

// ---------- Storage helpers ----------
function readStorage(key) {
    try {
        return window.localStorage.getItem(key);
    } catch (error) {
        return null;
    }
}

function writeStorage(key, value) {
    try {
        window.localStorage.setItem(key, value);
    } catch (error) {
        // Storage can be blocked; the page still works without saving.
    }
}

// ---------- Navigation ----------
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

function setMenu(open) {
    if (!menuBtn || !navLinks) return;
    navLinks.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.textContent = open ? "Close menu" : "Menu";
}

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
        setMenu(!navLinks.classList.contains("open"));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => setMenu(false));
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && navLinks.classList.contains("open")) {
            setMenu(false);
            menuBtn.focus();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth >= 768) setMenu(false);
    });
}

// ---------- Theme toggle ----------
const themeBtn = document.getElementById("theme-btn");

function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    if (themeBtn) {
        const isDark = theme === "dark";
        themeBtn.setAttribute("aria-pressed", String(isDark));
        themeBtn.textContent = isDark ? "Light mode" : "Dark mode";
    }
    writeStorage(THEME_KEY, theme);
}

const savedTheme = readStorage(THEME_KEY);
const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
setTheme(savedTheme || (prefersDark ? "dark" : "light"));

if (themeBtn) {
    themeBtn.addEventListener("click", () => {
        const isDark = document.documentElement.getAttribute("data-theme") === "dark";
        setTheme(isDark ? "light" : "dark");
    });
}

// ---------- Projects: render from an array with a loop ----------
const projectList = document.getElementById("project-list");
const projectCount = document.getElementById("project-count");
const projectFilter = document.getElementById("project-filter");
const favoritesSummary = document.getElementById("favorites-summary");

function loadFavorites() {
    const stored = readStorage(FAVORITES_KEY);
    if (!stored) return [];
    try {
        const parsed = JSON.parse(stored);
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        return [];
    }
}

function saveFavorites() {
    writeStorage(FAVORITES_KEY, JSON.stringify(favorites));
}

function updateFavoritesSummary() {
    if (!favoritesSummary) return;
    if (favorites.length === 0) {
        favoritesSummary.textContent = "No favorites saved yet. Use the Save button on a project.";
        return;
    }
    const titles = projects
        .filter((project) => favorites.includes(project.id))
        .map((project) => project.title);
    favoritesSummary.textContent = "Saved favorites (" + titles.length + "): " + titles.join(", ") + ".";
}

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter((favoriteId) => favoriteId !== id);
    } else {
        favorites.push(id);
    }
    saveFavorites();
    updateFavoritesSummary();
}

function renderProjects(list) {
    if (!projectList) return;
    projectList.innerHTML = "";

    for (const project of list) {
        const card = document.createElement("article");
        card.className = "card";

        const title = document.createElement("h3");
        title.textContent = project.title;

        const description = document.createElement("p");
        description.textContent = project.description + " Status: " + project.status + ".";

        const tags = document.createElement("ul");
        tags.className = "tags";
        tags.setAttribute("aria-label", "Technologies used");
        for (const tech of project.tech) {
            const tag = document.createElement("li");
            tag.textContent = tech;
            tags.appendChild(tag);
        }

        const saveBtn = document.createElement("button");
        saveBtn.type = "button";
        saveBtn.className = "btn btn-secondary";
        const isSaved = favorites.includes(project.id);
        saveBtn.setAttribute("aria-pressed", String(isSaved));
        saveBtn.textContent = isSaved ? "Saved: " + project.title : "Save " + project.title;
        saveBtn.addEventListener("click", () => {
            toggleFavorite(project.id);
            const nowSaved = favorites.includes(project.id);
            saveBtn.setAttribute("aria-pressed", String(nowSaved));
            saveBtn.textContent = nowSaved ? "Saved: " + project.title : "Save " + project.title;
        });

        const link = document.createElement("a");
        link.className = "btn btn-primary";
        link.href = project.repoUrl ||GITHUB_URL;
        link.target = "_blank";
        link.rel = "noopener";
        link.textContent = "See " + project.title + " on GitHub (new tab)";
        link.style.marginTop = "10px";

        card.append(title, description, tags, saveBtn, link);
        projectList.appendChild(card);
    }

    if (projectCount) {
        projectCount.textContent = "Showing " + list.length + " of " + projects.length + " projects.";
    }
}

function filterProjects(tech) {
    currentFilter = tech;
    const filtered = tech === "all"
        ? projects
        : projects.filter((project) => project.tech.includes(tech));
    renderProjects(filtered);
}

favorites = loadFavorites();
filterProjects(currentFilter);
updateFavoritesSummary();

if (projectFilter) {
    projectFilter.addEventListener("change", () => filterProjects(projectFilter.value));
}

// ---------- JSON demo ----------
const jsonOutput = document.getElementById("json-output");
const jsonCheck = document.getElementById("json-check");

if (jsonOutput) {
    const jsonText = JSON.stringify(projects, null, 2);
    jsonOutput.textContent = jsonText;

    const parsedProjects = JSON.parse(jsonText);
    if (jsonCheck) {
        jsonCheck.textContent = "JSON.parse() read back " + parsedProjects.length +
            " projects. First project: " + parsedProjects[0].title + ".";
    }
}

// ---------- Contact form ----------
const form = document.getElementById("contact-form");
const errorSummary = document.getElementById("error-summary");
const formStatus = document.getElementById("form-status");
const messageField = document.getElementById("message");
const messageCount = document.getElementById("message-count");
const dateField = document.getElementById("date");

const fieldIds = ["name", "email", "reason", "phone", "date", "message", "consent"];

function getErrorMessage(field) {
    const value = field.value.trim();
    const validity = field.validity;

    switch (field.id) {
        case "name":
            if (value === "") return "Enter your full name.";
            if (value.length < 2) return "Your name must be at least 2 characters.";
            if (validity.patternMismatch) return "Use letters, spaces, apostrophes, periods, and hyphens only.";
            return "";
        case "email":
            if (value === "") return "Enter your email address.";
            if (validity.typeMismatch) return "Enter a valid email address, like name@example.com.";
            return "";
        case "reason":
            return value === "" ? "Choose a reason for contacting me." : "";
        case "phone":
            if (value !== "" && validity.patternMismatch) {
                return "Enter 10 to 15 digits. Dashes, spaces, and parentheses are allowed.";
            }
            return "";
        case "date":
            if (value !== "" && field.min && value < field.min) return "Choose today or a future date.";
            return "";
        case "message":
            if (value === "") return "Enter a message.";
            if (value.length < 10) return "Your message must be at least 10 characters. You have " + value.length + ".";
            return "";
        case "consent":
            return field.checked ? "" : "Check the box to agree to be contacted.";
        default:
            return "";
    }
}

function showFieldError(field, message) {
    const errorBox = document.getElementById(field.id + "-error");
    const group = field.closest(".form-group");
    if (!errorBox) return;

    if (message) {
        errorBox.textContent = "Error: " + message;
        errorBox.classList.add("visible");
        field.setAttribute("aria-invalid", "true");
        if (group) group.classList.add("has-error");
    } else {
        errorBox.textContent = "";
        errorBox.classList.remove("visible");
        field.removeAttribute("aria-invalid");
        if (group) group.classList.remove("has-error");
    }
}

function validateField(field) {
    const message = getErrorMessage(field);
    showFieldError(field, message);
    return message;
}

function buildErrorSummary(errors) {
    errorSummary.innerHTML = "";
    const heading = document.createElement("p");
    heading.textContent = "Fix " + errors.length + (errors.length === 1 ? " problem" : " problems") + " before sending:";
    const list = document.createElement("ul");

    for (const item of errors) {
        const li = document.createElement("li");
        const link = document.createElement("a");
        link.href = "#" + item.field.id;
        link.textContent = item.message;
        link.addEventListener("click", (event) => {
            event.preventDefault();
            item.field.focus();
        });
        li.appendChild(link);
        list.appendChild(li);
    }

    errorSummary.append(heading, list);
    errorSummary.hidden = false;
}

if (form) {
    const fields = fieldIds.map((id) => document.getElementById(id)).filter(Boolean);

    if (dateField) {
        const today = new Date();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");
        dateField.min = today.getFullYear() + "-" + month + "-" + day;
    }

    fields.forEach((field) => {
        field.addEventListener("blur", () => validateField(field));
        const eventName = field.tagName === "SELECT" || field.type === "checkbox" ? "change" : "input";
        field.addEventListener(eventName, () => {
            if (field.getAttribute("aria-invalid") === "true") validateField(field);
        });
    });

    if (messageField && messageCount) {
        messageField.addEventListener("input", () => {
            messageCount.textContent = messageField.value.length;
        });
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        formStatus.textContent = "";

        const errors = [];
        for (const field of fields) {
            const message = validateField(field);
            if (message) errors.push({ field: field, message: message });
        }

        if (errors.length > 0) {
            buildErrorSummary(errors);
            errorSummary.focus();
            return;
        }

        errorSummary.hidden = true;
        errorSummary.innerHTML = "";
        const senderName = document.getElementById("name").value.trim();
        form.reset();
        if (messageCount) messageCount.textContent = "0";
        formStatus.textContent = "Thank you, " + senderName + ". Your message passed every check. This demo does not send data to a server.";
    });
}

// ---------- Footer year ----------
const yearSpan = document.getElementById("year");
if (yearSpan) yearSpan.textContent = new Date().getFullYear();
