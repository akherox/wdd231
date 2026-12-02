import { setupNavigation } from './nav.mjs';
import { setFooterDates } from './footer.mjs';
import { getParks } from './data.mjs';
import { loadValue, saveValue } from './storage.mjs';
import { setupModal, openParkModal } from './modal.mjs';

const filterKey = 'bpg-biome-filter';
const favoritesKey = 'bpg-favorites';

const filterBar = document.querySelector('#filter-bar');
const resultCount = document.querySelector('#result-count');
const parkGrid = document.querySelector('#park-grid');

let parks = [];
let favorites = loadValue(favoritesKey, []);
let currentFilter = loadValue(filterKey, 'All');

function getVisibleParks() {
  if (currentFilter === 'All') {
    return parks;
  }
  if (currentFilter === 'Favorites') {
    return parks.filter((park) => favorites.includes(park.id));
  }
  return parks.filter((park) => park.biome === currentFilter);
}

function renderFilters() {
  const biomes = [...new Set(parks.map((park) => park.biome))].sort();
  const options = ['All', ...biomes, 'Favorites'];

  if (!options.includes(currentFilter)) {
    currentFilter = 'All';
  }

  filterBar.innerHTML = options
    .map((option) => `
      <button type="button" class="filter-button" data-filter="${option}"
        aria-pressed="${option === currentFilter}">${option}</button>`)
    .join('');
}

function parkCard(park) {
  const isFavorite = favorites.includes(park.id);

  return `
    <article class="park-card">
      <img src="${park.image}" alt="${park.name}" width="400" height="267" loading="lazy">
      <div class="park-card-body">
        <h2>${park.name}</h2>
        <p><strong>State:</strong> ${park.state}</p>
        <p><strong>Biome:</strong> ${park.biome}</p>
        <p><strong>Established:</strong> ${park.established}</p>
        <p><strong>Area:</strong> ${park.areaKm2.toLocaleString('en-US')} km²</p>
        <div class="card-actions">
          <button type="button" class="button details-button" data-id="${park.id}">View Details</button>
          <button type="button" class="favorite-button" data-id="${park.id}" aria-pressed="${isFavorite}"
            aria-label="Favorite ${park.name}">${isFavorite ? '★' : '☆'}</button>
        </div>
      </div>
    </article>`;
}

function renderParks() {
  const visibleParks = getVisibleParks();
  const label = visibleParks.length === 1 ? 'park' : 'parks';
  resultCount.textContent = `Showing ${visibleParks.length} of ${parks.length} ${label}`;

  if (visibleParks.length === 0) {
    parkGrid.innerHTML = `
      <p class="empty-message">You have no favorite parks yet. Tap the star on a park card to save it here.</p>`;
    return;
  }

  parkGrid.innerHTML = visibleParks.map(parkCard).join('');
}

function handleFilterClick(event) {
  const button = event.target.closest('.filter-button');
  if (!button) {
    return;
  }

  currentFilter = button.dataset.filter;
  saveValue(filterKey, currentFilter);

  filterBar.querySelectorAll('.filter-button').forEach((filterButton) => {
    filterButton.setAttribute('aria-pressed', filterButton === button);
  });

  renderParks();
}

function toggleFavorite(button) {
  const { id } = button.dataset;
  const isFavorite = favorites.includes(id);

  favorites = isFavorite ? favorites.filter((favoriteId) => favoriteId !== id) : [...favorites, id];
  saveValue(favoritesKey, favorites);

  if (currentFilter === 'Favorites') {
    renderParks();
    return;
  }

  button.setAttribute('aria-pressed', !isFavorite);
  button.textContent = isFavorite ? '☆' : '★';
}

function handleGridClick(event) {
  const detailsButton = event.target.closest('.details-button');
  const favoriteButton = event.target.closest('.favorite-button');

  if (detailsButton) {
    const park = parks.find((item) => item.id === detailsButton.dataset.id);
    openParkModal(park, detailsButton);
  } else if (favoriteButton) {
    toggleFavorite(favoriteButton);
  }
}

async function init() {
  setupNavigation();
  setFooterDates();
  setupModal();

  parks = await getParks();

  if (parks.length === 0) {
    resultCount.textContent = 'Sorry, the parks could not be loaded. Please try again later.';
    return;
  }

  renderFilters();
  renderParks();

  filterBar.addEventListener('click', handleFilterClick);
  parkGrid.addEventListener('click', handleGridClick);
}

init();
