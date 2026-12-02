const dialog = document.querySelector('#park-modal');
const modalContent = document.querySelector('#modal-content');
let lastTrigger = null;

export function setupModal() {
  document.querySelector('#modal-close').addEventListener('click', () => dialog.close());

  dialog.addEventListener('close', () => {
    lastTrigger?.focus();
  });

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
}

export function openParkModal(park, trigger) {
  lastTrigger = trigger;
  modalContent.innerHTML = `
    <img src="${park.image}" alt="${park.name}" width="400" height="267">
    <div class="modal-body">
      <h2 id="modal-title">${park.name}</h2>
      <p class="modal-highlight">${park.highlight}</p>
      <p>${park.description}</p>
      <dl class="park-facts">
        <div><dt>State</dt><dd>${park.state}</dd></div>
        <div><dt>Region</dt><dd>${park.region}</dd></div>
        <div><dt>Biome</dt><dd>${park.biome}</dd></div>
        <div><dt>Established</dt><dd>${park.established}</dd></div>
        <div><dt>Area</dt><dd>${park.areaKm2.toLocaleString('en-US')} km²</dd></div>
      </dl>
    </div>`;

  dialog.showModal();
}
