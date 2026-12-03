import { setupNavigation } from './nav.mjs';
import { setFooterDates } from './footer.mjs';

const params = new URLSearchParams(window.location.search);

const fields = [
  { key: 'firstName', label: 'First Name' },
  { key: 'lastName', label: 'Last Name' },
  { key: 'email', label: 'Email' },
  { key: 'park', label: 'Park' },
  { key: 'visitDate', label: 'Arrival Date', format: (value) => formatDate(value) },
  { key: 'groupSize', label: 'Group Size', format: (value) => `${value} ${value === '1' ? 'person' : 'people'}` },
  { key: 'experience', label: 'Experience Level' },
  { key: 'notes', label: 'Questions or Special Needs' },
  { key: 'timestamp', label: 'Sent On', format: (value) => new Date(value).toLocaleString('en-US') }
];

function formatDate(value) {
  return new Date(`${value}T00:00:00`).toLocaleDateString('en-US', { dateStyle: 'long' });
}

function showSummary() {
  const summary = document.querySelector('#plan-summary');

  if (!params.has('firstName')) {
    document.querySelector('#summary-title').textContent = 'No Trip Plan Found';
    document.querySelector('#summary-intro').textContent = 'Please fill out the Plan a Visit form to create your trip plan.';
    summary.remove();
    return;
  }

  document.querySelector('#summary-title').textContent = `Thank You, ${params.get('firstName')}!`;

  fields
    .filter((field) => params.get(field.key))
    .forEach((field) => {
      const value = params.get(field.key);
      const item = document.createElement('div');
      const term = document.createElement('dt');
      const detail = document.createElement('dd');
      term.textContent = field.label;
      detail.textContent = field.format ? field.format(value) : value;
      item.append(term, detail);
      summary.append(item);
    });
}

setupNavigation();
setFooterDates();
showSummary();
