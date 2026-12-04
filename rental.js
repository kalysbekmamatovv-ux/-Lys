const FLEET_URL = "fleet.json?v=" + Date.now();
let fleetItems = [];
let selectedFilter = "all";

function esc(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function setStatusBox(message) {
    const grid = document.getElementById("fleet-grid");
    if (!grid) return;
    grid.innerHTML = `<p style="padding:16px;background:#ffffff;border-radius:12px;border:1px solid #e4e4e7;">${esc(message)}</p>`;
}

function renderCards() {
    const grid = document.getElementById("fleet-grid");
    if (!grid) return;

    const filtered = selectedFilter === "all"
        ? fleetItems
        : fleetItems.filter((item) => item && item.category === selectedFilter);

    if (!filtered.length) {
        setStatusBox("В этой категории пока нет доступного транспорта.");
        return;
    }

    grid.innerHTML = filtered.map((item) => {
        const isEbike = item.category === "ebike";
        const badge = isEbike ? "🚲 Электровелосипед" : "🚗 Авто";
        return `
            <article class="fleet-card" data-id="${esc(item.id)}">
                <img src="${esc(item.image)}" alt="${esc(item.title)}" class="fleet-img" loading="lazy">
                <div class="fleet-body">
                    <div class="fleet-top-row">
                        <span class="fleet-badge">${badge}</span>
                        <span class="fleet-id">ID: ${esc(item.id)}</span>
                    </div>
                    <h3 class="fleet-title">${esc(item.title)}</h3>
                    <div class="fleet-price">${esc(item.price)}</div>
                    <p class="fleet-specs">${esc(item.specs)}</p>
                    <a href="index.html#connect-form" class="btn btn-primary btn-block">Оставить заявку</a>
                </div>
            </article>
        `;
    }).join("");
}

function bindFilterButtons() {
    const buttons = document.querySelectorAll(".fleet-filters .filter-btn");
    buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
            buttons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            selectedFilter = btn.getAttribute("data-filter") || "all";
            renderCards();
        });
    });
}

function bindThemeButtons() {
    const switchButtons = document.querySelectorAll(".brand-switcher .switch-btn");
    switchButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            switchButtons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            const brand = btn.getAttribute("data-brand");
            document.body.classList.remove("theme-yandex", "theme-wb");
            document.body.classList.add(brand === "wb" ? "theme-wb" : "theme-yandex");
        });
    });
}

async function initRentalPage() {
    bindFilterButtons();
    bindThemeButtons();

    try {
        const response = await fetch(FLEET_URL, { cache: "no-store" });
        if (!response.ok) {
            setStatusBox(`Файл fleet.json не загрузился (ошибка ${response.status}).`);
            return;
        }
        const data = await response.json();
        fleetItems = Array.isArray(data) ? data : [];
        renderCards();
    } catch (error) {
        setStatusBox("Ошибка загрузки данных транспорта. Проверьте файл fleet.json.");
    }
}

document.addEventListener("DOMContentLoaded", initRentalPage);
