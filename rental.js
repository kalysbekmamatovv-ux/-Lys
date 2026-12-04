const FLEET_URL = "fleet.json?v=" + Date.now();
let allFleetItems = [];
let activeFilter = "all";

function escapeHtml(val) {
    return String(val ?? "")
        .replaceAll("&", "&")
        .replaceAll("<", "<")
        .replaceAll(">", ">")
        .replaceAll('"', """);
}

function showPageMessage(text) {
    const grid = document.getElementById("fleet-grid");
    if (grid) {
        grid.innerHTML = `<p style="padding:16px;background:#fff;border-radius:12px;border:1px solid #e4e4e7;">${escapeHtml(text)}</p>`;
    }
}

function renderFleetGrid() {
    const grid = document.getElementById("fleet-grid");
    if (!grid) return;

    const list = activeFilter === "all"
        ? allFleetItems
        : allFleetItems.filter((item) => item.category === activeFilter);

    if (!list.length) {
        showPageMessage("В этой категории пока нет доступного транспорта.");
        return;
    }

    // Телефон партнёра (partner_phone) на сайте не отображается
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

async function loadFleet() {
    try {
        const res = await fetch(FLEET_URL, { cache: "no-store" });
        if (!res.ok) {
            showPageMessage(`Не удалось загрузить fleet.json (код ${res.status}). Проверьте, что файл лежит рядом с rental.html.`);
            return;
        }
        const text = await res.text();
        const data = JSON.parse(text);
        allFleetItems = Array.isArray(data) ? data : [];
        renderFleetGrid();
    } catch (err) {
        showPageMessage("Ошибка при чтении fleet.json: " + (err && err.message ? err.message : "проверьте файл"));
    }
}

loadFleet();
