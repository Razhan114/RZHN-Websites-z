document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const darkModeToggle = document.querySelector('.dark-mode-toggle');
    const chosenPackage = document.getElementById('chosen-package');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        });
    }

    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark');
        });
    }

    if (chosenPackage) {
        const params = new URLSearchParams(window.location.search);
        const pkg = params.get('package');
        chosenPackage.textContent = pkg ? pkg : 'No package selected';
    }
});
