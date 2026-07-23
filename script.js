const header = document.querySelector(".header");

const menuButton = document.querySelector(".menu-button");
const menuClose = document.querySelector(".menu-close");

const sideMenu = document.querySelector(".side-menu");
const menuOverlay = document.querySelector(".menu-overlay");

const menuLinks = document.querySelectorAll(".side-navigation a");

const searchForm = document.querySelector("#siteSearch");
const searchInput = document.querySelector("#searchInput");

const ambientLight = document.querySelector(".ambient-one");

/* Header */

function updateHeader() {
    if (!header) {
        return;
    }

    header.classList.toggle("scrolled", window.scrollY > 40);
}

/* Sol menü */

function openMenu() {
    sideMenu?.classList.add("active");
    menuOverlay?.classList.add("active");

    document.body.classList.add("menu-open");

    menuButton?.setAttribute("aria-expanded", "true");
}

function closeMenu() {
    sideMenu?.classList.remove("active");
    menuOverlay?.classList.remove("active");

    document.body.classList.remove("menu-open");

    menuButton?.setAttribute("aria-expanded", "false");
}

menuButton?.addEventListener("click", openMenu);
menuClose?.addEventListener("click", closeMenu);
menuOverlay?.addEventListener("click", closeMenu);

menuLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeMenu();
    }
});

/* Site içi arama */

const searchTargets = [
    {
        keywords: [
            "ana sayfa",
            "anasayfa",
            "home",
            "elegant"
        ],
        target: "#home"
    },
    {
        keywords: [
            "hakkımızda",
            "hakkimizda",
            "hakkında",
            "biz kimiz",
            "deneyim"
        ],
        target: "#about"
    },
    {
        keywords: [
            "hizmet",
            "hizmetler",
            "web",
            "web tasarım",
            "web tasarim",
            "e-ticaret",
            "eticaret",
            "seo",
            "büyüme",
            "buyume"
        ],
        target: "#services"
    },
    {
        keywords: [
            "proje",
            "projeler",
            "çalışma",
            "calisma",
            "portföy",
            "portfolio"
        ],
        target: "#projects"
    },
    {
        keywords: [
            "iletişim",
            "iletisim",
            "mail",
            "e-posta",
            "contact"
        ],
        target: "#contact"
    }
];

function normalizeText(value) {
    return value
        .trim()
        .toLocaleLowerCase("tr-TR");
}

function showSearchMessage(message) {
    if (!searchInput) {
        return;
    }

    const originalPlaceholder =
        "Hizmet, proje veya içerik ara...";

    searchInput.value = "";
    searchInput.placeholder = message;

    window.setTimeout(() => {
        searchInput.placeholder = originalPlaceholder;
    }, 2500);
}

searchForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    const query = normalizeText(searchInput?.value ?? "");

    if (!query) {
        searchInput?.focus();
        return;
    }

    const result = searchTargets.find((item) => {
        return item.keywords.some((keyword) => {
            const normalizedKeyword = normalizeText(keyword);

            return (
                normalizedKeyword.includes(query) ||
                query.includes(normalizedKeyword)
            );
        });
    });

    if (!result) {
        showSearchMessage(
            "Sonuç bulunamadı, başka bir kelime deneyin..."
        );

        return;
    }

    const targetElement =
        document.querySelector(result.target);

    targetElement?.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    searchInput.value = "";
});

/* Mouse ile hareket eden hafif ışık */

window.addEventListener("mousemove", (event) => {
    if (!ambientLight || window.innerWidth <= 768) {
        return;
    }

    const x = event.clientX - 300;
    const y = event.clientY - 300;

    ambientLight.style.left = `${x}px`;
    ambientLight.style.top = `${y}px`;
});

window.addEventListener("scroll", updateHeader);

updateHeader();