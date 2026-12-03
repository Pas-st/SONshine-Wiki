
const pages = [
    { name: "Startseite", url: "index.html", icon: "fa-home" },
    { name: "Mathematik", url: "mathematik.html", icon: "fa-calculator" },
    { name: "Biologie", url: "biologie.html", icon: "fa-leaf" },
    { name: "Informatik", url: "informatik.html", icon: "fa-code" },
    { name: "Suche", url: "suche.html", icon: "fa-search" }
];

const container = document.getElementById("unterseiten");

// Navigation erstellen
const navbar = document.createElement("nav");
navbar.classList.add("icon-bar");

// Burger-Button
const burger = document.createElement("button");
burger.classList.add("burger");
burger.innerHTML = '<i class="fa fa-bars"></i>';
burger.setAttribute("aria-label", "Menü öffnen");
burger.setAttribute("aria-expanded", "false");
burger.setAttribute("aria-controls", "siteNavigation");

// Links erstellen
const links = document.createElement("div");
links.classList.add("nav-links");
links.id = "siteNavigation";
navbar.setAttribute("aria-label", "Hauptnavigation");

pages.forEach(page => {
    const link = document.createElement("a");

    link.href = page.url;
    link.title = page.name;

    if (window.location.pathname.endsWith(page.url)) {
        link.classList.add("active");
    }

    link.innerHTML = `
        <i class="fa ${page.icon}"></i>
        <span>${page.name}</span>
    `;

    links.appendChild(link);
});

// Burger-Menü öffnen/schließen
burger.addEventListener("click", () => {
    const isOpen = links.classList.toggle("show");

    burger.classList.toggle("open", isOpen);
    burger.setAttribute("aria-expanded", isOpen);
    burger.setAttribute(
        "aria-label",
        isOpen ? "Menü schließen" : "Menü öffnen"
    );

    burger.innerHTML = isOpen
        ? '<i class="fa fa-times"></i>'
        : '<i class="fa fa-bars"></i>';
});

// Navigation zusammensetzen
navbar.appendChild(burger);
navbar.appendChild(links);
container.appendChild(navbar);

const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");

if (searchForm && searchInput) {
    const searchableCards = document.querySelectorAll(".searchable-card");
    const emptyMessage = document.getElementById("searchEmpty");
    const searchStatus = document.getElementById("searchStatus");

    searchForm.addEventListener("submit", event => {
        event.preventDefault();
        searchInput.dispatchEvent(new Event("input"));
    });

    searchInput.addEventListener("input", () => {
        const query = searchInput.value.trim().toLocaleLowerCase("de");
        let visibleCount = 0;

        searchableCards.forEach(card => {
            const searchableText = `${card.textContent} ${card.dataset.search || ""}`
                .toLocaleLowerCase("de");
            const matches = !query || searchableText.includes(query);

            card.hidden = !matches;
            if (matches) visibleCount++;
        });

        if (emptyMessage) {
            emptyMessage.hidden = visibleCount > 0;
        }

        if (searchStatus) {
            searchStatus.textContent = query
                ? `${visibleCount} ${visibleCount === 1 ? "Inhalt" : "Inhalte"} gefunden`
                : "";
        }
    });
}
