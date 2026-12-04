const FLEET_URL = "fleet.json?t=" + Date.now();
let allFleetItems = [];
let activeFilter = "all";

function escapeHtml(val) {
    return String(val ?? "")
        .replaceAll("&", "&")
        .replaceAll("<", "<")
        .replaceAll(">", ">")
        .replaceAll('"', """);
}

function renderFleetGrid() {
    const grid = document.getElementById("fleet-grid");
    if (!grid) return;

    const list = activeFilter === "all"
        ? allFleetItems
        : allFleetItems.filter((item) => item.category === activeFilter);

    if (!list.length) {
        grid.innerHTML = "<p>В этой категории пока нет доступного транспорта.</p>";
        return;
    }

    // Поле partner_phone намеренно не отображается на сайте
    grid.innerHTML = list.map((item) => {
        const badgeText = item.category === "ebike" ? "🚲 Электровелосипед" : "🚗 Авто";
        return `
            <article class="fleet-card" data-id="${escapeHtml(item.id)}">
                <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" class="fleet-img" loading="lazy">
                <div class="fleet-body">
                    <div class="fleet-top-row">
                        <span class="fleet-badge">${badgeText}</span>
                        <span class="fleet-id">ID: ${escapeHtml(item.id)}</span>
                    </div>
                    <h3 class="fleet-title">${escapeHtml(item.title)}</h3>
                    <div class="fleet-price">${escapeHtml(item.price)}</div>
                    <p class="fleet-specs">${escapeHtml(item.specs)}</p>
                    <a href="index.html#connect-form" class="btn btn-primary btn-block">Оставить заявку</a>
                </div>
            </article>
        `;
    }).join("");
}

document.querySelectorAll(".fleet-filters .filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".fleet-filters .filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeFilter = btn.dataset.filter;
        renderFleetGrid();
    });
});

document.querySelectorAll(".brand-switcher .switch-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".brand-switcher .switch-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        if (btn.dataset.brand === "wb") {
            document.body.classList.remove("theme-yandex");
            document.body.classList.add("theme-wb");
        } else {
            document.body.classList.remove("theme-wb");
            document.body.classList.add("theme-yandex");
        }
    });
});

fetch(FLEET_URL)
    .then((res) => (res.ok ? res.json() : []))
    .then((data) => {
        allFleetItems = Array.isArray(data) ? data : [];
        renderFleetGrid();
    })
    .catch(() => {
        const grid = document.getElementById("fleet-grid");
        if (grid) {
            grid.innerHTML = "<p>Не удалось загрузить каталог аренды.</p>";
        }
    });