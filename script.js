// Af-Somali: Shaandhaynta sawirada (Gallery Filter)
const buttons = document.querySelectorAll('.filter-btn');
const items = document.querySelectorAll('.gallery-item');

buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        // Bedel badhanka firfircoon
        document.querySelector('.filter-btn.active').classList.remove('active');
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        items.forEach(item => {
            if (filter === 'all' || item.classList.contains(filter)) {
                item.style.display = 'block';
                item.style.animation = 'fadeIn 0.6s ease';
            } else {
                item.style.display = 'none';
            }
        });
    });
});

console.log("BANIIN Portfolio LOADED!");