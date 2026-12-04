// === НАСТРОЙКИ TELEGRAM ===
const BOT_TOKEN = '9080841501:AAH-lc-M7LFeTov0VEdYWs59R5F8ttWo3AQ';
const CHAT_ID = '-1005980246514';

// База данных контента для двух разделов и 4 подразделов
const parkData = {
    yandex: {
        name: "Яндекс Такси",
        tag: "Taxipark_Lys • Официальный партнёр Яндекс Про в КР",
        title: "Таксопарк Taxipark_Lys — подключение к Яндекс Такси в Бишкеке и Кыргызстане",
        subtitle: "Моментальные выплаты 24/7, низкая комиссия парка и круглосуточная поддержка водителей и курьеров по всему Кыргызстану.",
        formTitle: "Оставить заявку в Taxipark_Lys (Яндекс Такси)",
        tabs: {
            commission: {
                title: "Комиссионные и моментальные выплаты",
                lead: "Прозрачные условия без скрытых платежей и абонентской платы за неактивные дни.",
                cards: [
                    {
                        title: "Комиссия парка — 2.5%",
                        text: "Фиксированный процент с каждого выполненного заказа. Никаких дополнительных списаний."
                    },
                    {
                        title: "Вывод средств 24/7",
                        text: "Выводите заработанные деньги в любое время суток через приложение на банковские карты (Элкарт, Visa, MBank) или электронные кошельки."
                    },
                    {
                        title: "Покупка смен",
                        text: "Доступна покупка смен на 12 часов или 7 дней без комиссии сервиса — выгодно при плотной работе."
                    }
                ],
                note: "Бонус: при переходе из другого таксопарка ваш рейтинг, активность и уровень привилегий полностью сохраняются."
            },
            connect: {
                title: "Как подключиться к Яндекс Такси",
                lead: "Весь процесс подключения занимает 10–15 минут дистанционно, приезжать в офис не обязательно.",
                cards: [
                    {
                        title: "Шаг 1. Отправка заявки",
                        text: "Оставьте свой номер телефона в форме ниже или напишите нам напрямую в WhatsApp."
                    },
                    {
                        title: "Шаг 2. Проверка документов",
                        text: "Менеджер проверит водительское удостоверение и техпаспорт, после чего зарегистрирует профиль в Яндекс Про."
                    },
                    {
                        title: "Шаг 3. Фотоконтроль и старт",
                        text: "Скачайте приложение Яндекс Про, пройдите быстрый фотоконтроль авто и документов — можно выходить на линию."
                    }
                ],
                note: "Подключаем водителей для работы на личном авто, на арендованном авто парка, а также курьеров."
            },
            docs: {
                title: "Какие документы пригодятся",
                lead: "Минимальный пакет документов для быстрого старта в сервисе.",
                cards: [
                    {
                        title: "Для водителей такси",
                        list: [
                            "Паспорт (ID-карта) или вид на жительство",
                            "Водительское удостоверение (стаж от 3 лет)",
                            "Свидетельство о регистрации ТС (техпаспорт)",
                            "Действующая лицензия (патент) на перевозку пассажиров"
                        ]
                    },
                    {
                        title: "Для автокурьеров (тариф Доставка)",
                        list: [
                            "Паспорт (ID-карта)",
                            "Водительское удостоверение (стаж не требуется)",
                            "Техпаспорт на автомобиль"
                        ]
                    },
                    {
                        title: "Для пеших и мото-курьеров",
                        list: [
                            "Только паспорт (ID-карта) с 18 лет",
                            "Смартфон на базе Android или iOS"
                        ]
                    }
                ],
                note: "Фотографии документов должны быть чёткими, без бликов и обрезанных краёв."
            },
            license: {
                title: "Как получить лицензию (патент) для такси",
                lead: "Согласно законодательству, для легальной работы в пассажирских перевозках требуется разрешение.",
                cards: [
                    {
                        title: "1. Оформление ИП или патента",
                        text: "Оформить статус индивидуального предпринимателя или электронный патент можно онлайн через приложение «Салык чек» или в налоговой службе по месту прописки."
                    },
                    {
                        title: "2. Технический осмотр и страховка",
                        text: "Автомобиль должен пройти плановый техосмотр и иметь действующий полис ОСАГО для перевозчиков."
                    },
                    {
                        title: "3. Помощь от таксопарка",
                        text: "Если у вас ещё нет лицензии, наши менеджеры бесплатно проконсультируют пошагово, как оформить её за 1 день без очередей."
                    }
                ],
                note: "Для работы в тарифе «Доставка» (перевозка посылок без пассажиров) лицензия такси не требуется."
            }
        }
    },
    wb: {
        name: "Wildberries",
        tag: "Taxipark_Lys • Логистический партнёр Wildberries в КР",
        title: "Работа и доставка заказов Wildberries в Бишкеке и Кыргызстане",
        subtitle: "Стабильный поток посылок со складов и ПВЗ, понятные маршруты и регулярные выплаты без задержек.",
        formTitle: "Оставить заявку в Taxipark_Lys (Wildberries)",
        tabs: {
            commission: {
                title: "Тарифы, оплата и комиссия парка WB",
                lead: "Высокая стоимость доставки за счёт плотных маршрутов в одном районе города.",
                cards: [
                    {
                        title: "Комиссия парка — 3%",
                        text: "Берём минимальный процент за диспетчерское сопровождение, бухгалтерию и мгновенный вывод средств."
                    },
                    {
                        title: "Оплата за каждый заказ",
                        text: "Вы видите стоимость маршрута и количество точек заранее до принятия груза на складе или в ПВЗ."
                    },
                    {
                        title: "Регулярные выплаты",
                        text: "Вывод заработанных средств на карту любого банка по прозрачному отчёту в личном кабинете."
                    }
                ],
                note: "В пиковые дни и периоды распродаж действуют повышенные коэффициенты и доплаты за объём."
            },
            connect: {
                title: "Как подключиться к доставке Wildberries",
                lead: "Начать развозить заказы можно уже в день обращения.",
                cards: [
                    {
                        title: "Шаг 1. Регистрация в парке",
                        text: "Оставьте контакты в форме ниже. Менеджер откроет вам доступ к системе доставки."
                    },
                    {
                        title: "Шаг 2. Установка приложения",
                        text: "Установите рабочее приложение курьера и пройдите короткий онлайн-инструктаж по приёмке и выдаче товаров."
                    },
                    {
                        title: "Шаг 3. Выбор слота и района",
                        text: "Бронируйте удобный склад или пункт выдачи заказов рядом с домом и забирайте маршрутный лист."
                    }
                ],
                note: "Можно совмещать доставку Wildberries с основной работой или учёбой — вы сами выбираете дни выхода."
            },
            docs: {
                title: "Какие документы нужны для Wildberries",
                lead: "Подготовьте базовый комплект для прохождения проверки.",
                cards: [
                    {
                        title: "Курьер на личном авто (легковой / фургон)",
                        list: [
                            "Паспорт (ID-карта)",
                            "Водительское удостоверение категории B",
                            "Техпаспорт на транспортное средство",
                            "Смартфон с камерой и стабильным интернетом"
                        ]
                    },
                    {
                        title: "Пеший / велокурьер",
                        list: [
                            "Паспорт (ID-карта) — строго с 18 лет",
                            "Смартфон Android или iOS"
                        ]
                    }
                ],
                note: "Дополнительное оклеивание автомобиля (брендирование) не требуется — подходит любой чистый автомобиль."
            },
            license: {
                title: "Нужна ли лицензия для Wildberries?",
                lead: "Требования к разрешительным документам при работе с товарной логистикой.",
                cards: [
                    {
                        title: "Лицензия такси НЕ нужна",
                        text: "Вы перевозите товары маркетплейса, а не пассажиров, поэтому получать лицензию на таксомоторную деятельность не требуется."
                    },
                    {
                        title: "Оформление через парк или ИП",
                        text: "При подключении через наш парк вам не нужно самостоятельно открывать ИП или сдавать налоговые отчёты — мы берём это на себя."
                    },
                    {
                        title: "Материальная ответственность",
                        text: "Доступ к заказам открывается после верификации профиля, которая защищает и курьера, и отправления."
                    }
                ],
                note: "Главное требование к автомобилю — чистый и сухой багажник/салон, чтобы коробки клиентов не повредились."
            }
        }
    }
};

// Текущее состояние
let currentBrand = 'yandex';
let currentTab = 'commission';

// DOM-элементы
const body = document.body;
const btnYandex = document.getElementById('btn-yandex');
const btnWb = document.getElementById('btn-wb');
const heroTag = document.getElementById('hero-tag');
const heroTitle = document.getElementById('hero-title');
const heroSubtitle = document.getElementById('hero-subtitle');
const formTitle = document.getElementById('form-title');
const selectedServiceInput = document.getElementById('selectedService');
const tabContent = document.getElementById('tab-content');
const subButtons = document.querySelectorAll('.sub-btn');

// Отрисовка контента выбранного подраздела
function renderTabContent() {
    const brandObj = parkData[currentBrand];
    const tabObj = brandObj.tabs[currentTab];

    let cardsHtml = '<div class="info-grid">';
    tabObj.cards.forEach(card => {
        cardsHtml += `<div class="info-box"><h3>${card.title}</h3>`;
        if (card.text) {
            cardsHtml += `<p>${card.text}</p>`;
        }
        if (card.list) {
            cardsHtml += '<ul>';
            card.list.forEach(item => {
                cardsHtml += `<li>${item}</li>`;
            });
            cardsHtml += '</ul>';
        }
        cardsHtml += '</div>';
    });
    cardsHtml += '</div>';

    tabContent.innerHTML = `
        <h2>${tabObj.title}</h2>
        <p class="lead">${tabObj.lead}</p>
        ${cardsHtml}
        <div class="highlight-banner">
            <strong>Важно:</strong> ${tabObj.note}
        </div>
    `;
}

// Переключение бренда (Яндекс / Wildberries)
function switchBrand(brand) {
    currentBrand = brand;
    const data = parkData[brand];

    if (brand === 'wb') {
        body.classList.remove('theme-yandex');
        body.classList.add('theme-wb');
        btnWb.classList.add('active');
        btnYandex.classList.remove('active');
    } else {
        body.classList.remove('theme-wb');
        body.classList.add('theme-yandex');
        btnYandex.classList.add('active');
        btnWb.classList.remove('active');
    }

    heroTag.textContent = data.tag;
    heroTitle.textContent = data.title;
    heroSubtitle.textContent = data.subtitle;
    formTitle.textContent = data.formTitle;
    selectedServiceInput.value = data.name;

    renderTabContent();
}

btnYandex.addEventListener('click', () => switchBrand('yandex'));
btnWb.addEventListener('click', () => switchBrand('wb'));

subButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        subButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentTab = btn.getAttribute('data-tab');
        renderTabContent();
    });
});

// Отправка формы в Telegram
const leadForm = document.getElementById('leadForm');
const formStatus = document.getElementById('formStatus');
const submitBtn = document.getElementById('submit-btn');

leadForm.addEventListener('submit', async function(e) {
    e.preventDefault();

    const name = document.getElementById('userName').value.trim();
    const phone = document.getElementById('userPhone').value.trim();
    const format = document.getElementById('workFormat').value;
    const service = selectedServiceInput.value;

    const message = `🔥 <b>Новая заявка (Taxipark_Lys)!</b>\n\n` +
                    `📌 <b>Раздел:</b> ${service}\n` +
                    `👤 <b>Имя:</b> ${name}\n` +
                    `📞 <b>Телефон:</b> ${phone}\n` +
                    `🚗 <b>Формат:</b> ${format}`;

    submitBtn.disabled = true;
    submitBtn.textContent = 'Отправка...';
    formStatus.textContent = '';

    try {
        const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                chat_id: CHAT_ID,
                text: message,
                parse_mode: 'HTML'
            })
        });

        if (response.ok) {
            formStatus.style.color = '#16A34A';
            formStatus.textContent = `Спасибо, ${name}! Заявка принята, скоро свяжемся с вами.`;
            leadForm.reset();
            selectedServiceInput.value = parkData[currentBrand].name;
        } else {
            throw new Error('Ошибка Telegram API');
        }
    } catch (error) {
        formStatus.style.color = '#DC2626';
        formStatus.textContent = 'Ошибка отправки. Напишите нам напрямую в WhatsApp.';
        console.error(error);
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Отправить заявку';

        setTimeout(() => {
            formStatus.textContent = '';
        }, 6000);
    }
});

// === ЗАГРУЗКА КАТАЛОГА АРЕНДЫ ИЗ fleet.json ===
let fleetItems = [];
let currentFleetFilter = 'all';

const fleetGrid = document.getElementById('fleet-grid');
const filterButtons = document.querySelectorAll('.filter-btn');

async function loadFleet() {
    try {
        const response = await fetch(`fleet.json?v=${Date.now()}`);
        if (!response.ok) throw new Error('Файл fleet.json не найден');
        fleetItems = await response.json();
        renderFleet();
    } catch (err) {
        fleetGrid.innerHTML = '<p>Список транспорта скоро обновится. Оставьте заявку ниже, и мы подберём авто или электровелосипед.</p>';
        console.error(err);
    }
}

function renderFleet() {
    const filtered = currentFleetFilter === 'all'
        ? fleetItems
        : fleetItems.filter(item => item.category === currentFleetFilter);

    if (filtered.length === 0) {
        fleetGrid.innerHTML = '<p>В этой категории пока нет свободного транспорта.</p>';
        return;
    }

    fleetGrid.innerHTML = filtered.map(item => {
        const badgeText = item.category === 'car' ? '🚗 Автомобиль' : '🚲 Электровелосипед';
        return `
            <div class="fleet-card">
                <img src="${item.image}" alt="${item.title}" class="fleet-img">
                <div class="fleet-body">
                    <span class="fleet-badge">${badgeText}</span>
                    <h3 class="fleet-title">${item.title}</h3>
                    <div class="fleet-price">${item.price}</div>
                    <p class="fleet-specs">${item.specs}</p>
                    <button type="button" class="btn btn-primary btn-block" onclick="selectFleetItem('${item.title.replace(/'/g, "\\'")}')">
                        Забронировать
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

window.selectFleetItem = function(title) {
    const workSelect = document.getElementById('workFormat');
    const customOption = document.createElement('option');
    customOption.value = `Аренда: ${title}`;
    customOption.textContent = `Аренда: ${title}`;
    customOption.selected = true;
    workSelect.appendChild(customOption);

    document.getElementById('connect-form').scrollIntoView({ behavior: 'smooth' });
};

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFleetFilter = btn.getAttribute('data-filter');
        renderFleet();
    });
});

// Первичная отрисовка
renderTabContent();
loadFleet();
