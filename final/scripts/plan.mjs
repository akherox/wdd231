import { setupNavigation } from './nav.mjs';
import { setFooterDates } from './footer.mjs';
import { getParks } from './data.mjs';
import { loadValue } from './storage.mjs';

const parkSelect = document.querySelector('#park-select');

async function fillParkOptions() {
  const parks = await getParks();
  const favorites = loadValue('bpg-favorites', []);

  const sorted = [...parks].sort((a, b) => {
    const favoriteOrder = favorites.includes(b.id) - favorites.includes(a.id);
    return favoriteOrder || a.name.localeCompare(b.name);
  });

  parkSelect.insertAdjacentHTML('beforeend', sorted
    .map((park) => {
      const star = favorites.includes(park.id) ? '★ ' : '';
      return `<option value="${park.name}">${star}${park.name} (${park.state})</option>`;
    })
    .join(''));
}

function setDateLimits() {
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000);
  document.querySelector('#visit-date').min = localToday.toISOString().split('T')[0];
}

function setupForm() {
  document.querySelector('.plan-form').addEventListener('submit', () => {
    document.querySelector('#timestamp').value = new Date().toISOString();
  });
}

setupNavigation();
setFooterDates();
setDateLimits();
setupForm();
fillParkOptions();
