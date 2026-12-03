// ==========================================================
// Spring Hackathon: nav.js
// Follow the slides. Write your code under each task comment.
// ==========================================================

// N4: Open and close the menu when the Menu button is clicked

const toggle = document.querySelector(' .nav-toggle');
const nav = document.querySelector(' .main-nav');

toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen);
});
// S2 (stretch): Close the menu after a link is clicked

