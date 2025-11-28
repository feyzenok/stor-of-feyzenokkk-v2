// main.js — ЗАМЕНИТЬ ФАЙЛ ПОЛНОСТЬЮ НА ЭТО

document.addEventListener('DOMContentLoaded', () => {
  // --- безопасный поиск основных элементов (может вернуть null, это норм)
  const productGrid = document.getElementById('productGrid');
  const timeSelect = document.getElementById('timeSelect');
  const moodSelect = document.getElementById('moodSelect');
  const timeToggle = document.getElementById('timeToggle');
  const showCatalogBtn = document.getElementById('showCatalogBtn');

  // --- модалка (может быть null, будем проверять перед использованием)
  const modal = document.getElementById('paymentModal');
  const payProduct = document.getElementById('payProduct');
  const payPrice = document.getElementById('payPrice');
  const closePay = document.querySelector('.close-pay');
  const payForm = document.querySelector('.pay-form');

  // --- данные духов
  const perfumes = [
    {name: "Aurora", image: "./img/perfume1.jpg", time: "morning", mood: "romantic", price: 45, notes: "Цитрус, жасмин, мускус"},
    {name: "Mystery Dawn", image: "./img/perfume2.jpg", time: "morning", mood: "mysterious", price: 50, notes: "Лаванда, пачули, сандал"},
    {name: "Energy Boost", image: "./img/perfume3.jpg", time: "morning", mood: "energetic", price: 40, notes: "Апельсин, мята, кедр"},
    {name: "Sunshine", image: "./img/perfume4.jpg", time: "day", mood: "romantic", price: 45, notes: "Лимон, жасмин, ваниль"},
    {name: "Secret Whisper", image: "./img/perfume5.jpg", time: "day", mood: "mysterious", price: 50, notes: "Слива, роза, пачули"},
    {name: "Power Hour", image: "./img/perfume6.jpg", time: "day", mood: "energetic", price: 40, notes: "Грейпфрут, имбирь, мускус"},
    {name: "Romance Night", image: "./img/perfume7.jpg", time: "evening", mood: "romantic", price: 55, notes: "Роза, ваниль, сандал"},
    {name: "Midnight Mystery", image: "./img/perfume8.jpg", time: "evening", mood: "mysterious", price: 60, notes: "Амбра, пачули, мускус"},
    {name: "Night Energy", image: "./img/perfume9.jpg", time: "evening", mood: "energetic", price: 50, notes: "Имбирь, лимон, кедр"},
    {name: "Moonlight", image: "./img/perfume10.jpg", time: "night", mood: "romantic", price: 60, notes: "Ландыш, сандал, ваниль"},
    {name: "Dark Secret", image: "./img/perfume11.jpg", time: "night", mood: "mysterious", price: 65, notes: "Амбра, черная смородина, мускус"},
    {name: "Night Spark", image: "./img/perfume12.jpg", time: "night", mood: "energetic", price: 55, notes: "Лимон, кедр, пачули"},
    {name: "Morning Bliss", image: "./img/perfume13.jpg", time: "morning", mood: "romantic", price: 48, notes: "Апельсин, жасмин, мускус"},
    {name: "Mysterious Aura", image: "./img/perfume14.jpg", time: "morning", mood: "mysterious", price: 52, notes: "Лаванда, пачули, сандал"},
    {name: "Energy Burst", image: "./img/perfume15.jpg", time: "morning", mood: "energetic", price: 42, notes: "Мята, имбирь, кедр"},
    {name: "Daylight Romance", image: "./img/perfume16.jpg", time: "day", mood: "romantic", price: 47, notes: "Лимон, роза, ваниль"},
    {name: "Day Secret", image: "./img/perfume17.jpg", time: "day", mood: "mysterious", price: 51, notes: "Слива, пачули, амбра"},
    {name: "Day Energy", image: "./img/perfume18.jpg", time: "day", mood: "energetic", price: 43, notes: "Грейпфрут, мята, кедр"},
    {name: "Evening Romance", image: "./img/perfume19.jpg", time: "evening", mood: "romantic", price: 56, notes: "Роза, сандал, ваниль"},
    {name: "Evening Secret", image: "./img/perfume20.jpg", time: "evening", mood: "mysterious", price: 61, notes: "Амбра, пачули, лаванда"},
    {name: "Evening Energy", image: "./img/perfume21.jpg", time: "evening", mood: "energetic", price: 51, notes: "Лимон, имбирь, кедр"},
    {name: "Night Romance", image: "./img/perfume22.jpg", time: "night", mood: "romantic", price: 62, notes: "Ландыш, ваниль, сандал"},
    {name: "Night Mystery", image: "./img/perfume23.jpg", time: "night", mood: "mysterious", price: 66, notes: "Амбра, черная смородина, мускус"},
    {name: "Night Energy+", image: "./img/perfume24.jpg", time: "night", mood: "energetic", price: 56, notes: "Имбирь, лимон, пачули"},
  ];

  // -----------------------
  // рендер карточек
  // -----------------------
  function renderPerfumes(time, mood) {
    if (!productGrid) return;
    productGrid.innerHTML = '';

    const filtered = perfumes.filter(p => p.time === time && p.mood === mood);

    // если нет результатов — показать сообщение
    if (filtered.length === 0) {
      const empty = document.createElement('div');
      empty.style.color = '#bbb';
      empty.style.padding = '20px';
      empty.textContent = 'Нет парфюмов под выбранные параметры.';
      productGrid.appendChild(empty);
      return;
    }

    filtered.forEach(p => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.innerHTML = `
        <img src="${p.image}" alt="${p.name}">
        <h2>${p.name}</h2>
        <p class="notes">${p.notes}</p>
        <p style="display:none">${p.time} - ${p.mood}</p>
        <div class="price">${p.price}$</div>
        <button class="buy-button">Купить</button>
      `;
      productGrid.appendChild(card);
    });

    // --- после рендера привязываем обработчики к кнопкам Купить
    const buyButtons = productGrid.querySelectorAll('.buy-button');
    buyButtons.forEach(btn => {
      btn.onclick = (e) => {
        const card = e.target.closest('.product-card');
        if (!card) return;

        const nameEl = card.querySelector('h2');
        const priceEl = card.querySelector('.price');

        const name = nameEl ? nameEl.innerText : 'Товар';
        const price = priceEl ? priceEl.innerText : '';

        if (payProduct) payProduct.textContent = "Товар: " + name;
        if (payPrice) payPrice.textContent = "Цена: " + price;

        if (modal) modal.style.display = 'flex';
      };
    });
  }

  // -----------------------
  // обработчики переключения времени / настроения
  // -----------------------
  const timeOrder = ["morning", "day", "evening", "night"];
  let currentIndex = 0;

  if (timeToggle) {
    timeToggle.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % timeOrder.length;
      const mode = timeOrder[currentIndex];

      if (timeSelect) timeSelect.value = mode;
      const home = document.querySelector('.home');
      if (home) {
        home.className = 'home ' + mode;
      }

      timeToggle.innerText =
        mode === "morning" ? "Утро" :
        mode === "day" ? "День" :
        mode === "evening" ? "Вечер" : "Ночь";

      // рендерим новые
      const selTime = timeSelect ? timeSelect.value : 'morning';
      const selMood = moodSelect ? moodSelect.value : 'romantic';
      renderPerfumes(selTime, selMood);
    });
  }

  if (timeSelect) {
    timeSelect.addEventListener('change', () => {
      const selTime = timeSelect.value;
      const selMood = moodSelect ? moodSelect.value : 'romantic';
      renderPerfumes(selTime, selMood);
    });
  }

  if (moodSelect) {
    moodSelect.addEventListener('change', () => {
      const selTime = timeSelect ? timeSelect.value : 'morning';
      const selMood = moodSelect.value;
      renderPerfumes(selTime, selMood);
    });
  }

  if (showCatalogBtn) {
    showCatalogBtn.addEventListener('click', () => {
      const catalog = document.getElementById('catalog');
      if (catalog) catalog.scrollIntoView({ behavior: "smooth" });
    });
  }

  // -----------------------
  // инициализация рендера (безопасно)
  // -----------------------
  const initTime = timeSelect ? timeSelect.value : 'morning';
  const initMood = moodSelect ? moodSelect.value : 'romantic';
  renderPerfumes(initTime, initMood);

  // -----------------------
  // модалка: закрытие, фон, сабмит (безопасно)
  // -----------------------
  if (closePay && modal) {
    closePay.addEventListener('click', () => { modal.style.display = 'none'; });
  }
  if (modal) {
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.style.display = 'none'; });
  }
  if (payForm) {
    payForm.addEventListener('submit', (ev) => {
      ev.preventDefault();
      // простая валидация — можно расширить
      alert('Демонстрационная оплата — здесь подключается реальный платежный шлюз.');
      if (modal) modal.style.display = 'none';
    });
  }

}); // DOMContentLoaded end
