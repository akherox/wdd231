import { setupNavigation } from './nav.mjs';
import { setFooterDates } from './footer.mjs';
import { getParks } from './data.mjs';
import { loadValue, saveValue } from './storage.mjs';

const dayInMs = 86400000;

function showVisitMessage() {
  const visitMessage = document.querySelector('#visit-message');
  const lastVisit = loadValue('bpg-last-visit', null);
  const now = Date.now();

  if (lastVisit === null) {
    visitMessage.textContent = "Welcome! Start exploring Brazil's national parks below.";
  } else {
    const days = Math.floor((now - lastVisit) / dayInMs);
    visitMessage.textContent = days < 1
      ? 'Back so soon? Great to see you again!'
      : `Welcome back! Your last visit was ${days} ${days === 1 ? 'day' : 'days'} ago.`;
  }

  saveValue('bpg-last-visit', now);
}

function displayBiomes(parks) {
  const totals = parks.reduce((counts, park) => {
    counts[park.biome] = (counts[park.biome] || 0) + 1;
    return counts;
  }, {});

  document.querySelector('#biome-list').innerHTML = Object.entries(totals)
    .map(([biome, count]) => `
      <li>
        <span class="biome-name">${biome}</span>
        <span class="biome-count">${count} ${count === 1 ? 'park' : 'parks'}</span>
      </li>`)
    .join('');
}

function displayFeatured(parks) {
  const featured = [...parks].sort(() => Math.random() - 0.5).slice(0, 3);

  document.querySelector('#featured-parks').innerHTML = featured
    .map((park) => `
      <article class="park-card">
        <img src="${park.image}" alt="${park.name}" width="400" height="267" loading="lazy">
        <div class="park-card-body">
          <h3>${park.name}</h3>
          <p><strong>State:</strong> ${park.state}</p>
          <p><strong>Biome:</strong> ${park.biome}</p>
          <p><strong>Established:</strong> ${park.established}</p>
        </div>
      </article>`)
    .join('');
}

async function init() {
  setupNavigation();
  setFooterDates();
  showVisitMessage();

  const parks = await getParks();
  displayBiomes(parks);
  displayFeatured(parks);
}

init();
