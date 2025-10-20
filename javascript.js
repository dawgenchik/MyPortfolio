document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('header nav a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    initAboutFlip();
});

function initAboutFlip() {
    const page1 = document.getElementById('page1');
    const page2 = document.getElementById('page2');

    if (!page1 || !page2) return;


    document.querySelector('.arrow-forward').addEventListener('click', function() {
        page1.classList.remove('active');
        page2.classList.add('active');
    });

    document.querySelector('.arrow-back').addEventListener('click', function() {
        page2.classList.remove('active');
        page1.classList.add('active');
    });
}