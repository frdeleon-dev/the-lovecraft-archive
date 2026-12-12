export function navigation() {
    const menuButton = document.querySelector('#button-menu');
    const primaryNav = document.querySelector('#nav-menu');

    if (!menuButton || !primaryNav) {
        return;
    }

    menuButton.addEventListener('click', () => {
        const isOpen = primaryNav.classList.toggle('open');
        menuButton.classList.toggle('open', isOpen);
        menuButton.setAttribute('aria-expanded', String(isOpen));
    })
}