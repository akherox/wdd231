export function setupNavigation() {
  const menuButton = document.querySelector('#menu-button');
  const mainNav = document.querySelector('#main-nav');

  menuButton.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', isOpen);
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
  });
}
