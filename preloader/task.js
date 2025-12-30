const loader = document.getElementById('loader');
const items = document.getElementById('items');

const STORAGE_KEY = 'currency_cache';

function renderCurrencies(valutes) {
  items.innerHTML = '';

  for (const key in valutes) {
    const currency = valutes[key];

    const item = document.createElement('div');
    item.className = 'item';
    item.innerHTML = `<div class="item__code">${currency.CharCode}</div>
      <div class="item__value">${currency.Value}</div>
      <div class="item__currency">руб.</div>`;

    items.appendChild(item);
  }
}

const cachedData = localStorage.getItem(STORAGE_KEY);

if (cachedData) {
  const valutes = JSON.parse(cachedData);
  renderCurrencies(valutes);
  loader.classList.remove('loader_active');
}

const xhr = new XMLHttpRequest();
xhr.open('GET', 'https://students.netoservices.ru/nestjs-backend/slow-get-courses');
xhr.responseType = 'json';
xhr.send();

xhr.onload = function () {
  const valutes = xhr.response.response.Valute;
  renderCurrencies(valutes);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(valutes));
  loader.classList.remove('loader_active');
};
