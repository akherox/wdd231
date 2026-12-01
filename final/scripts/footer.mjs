export function setFooterDates() {
  document.querySelector('#year').textContent = new Date().getFullYear();
  document.querySelector('#last-modified').textContent = document.lastModified;
}
