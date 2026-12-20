document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.gallery-item').forEach((item) => {
        item.setAttribute('tabindex', '0');
        item.setAttribute('role', 'button');
        item.setAttribute('aria-pressed', 'false');

        const toggleFlip = () => {
            const isActive = item.classList.toggle('active');
            item.setAttribute('aria-pressed', String(isActive));
        };

        item.addEventListener('click', toggleFlip);
        item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleFlip();
            }
        });
    });
});