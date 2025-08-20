document.getElementById('abrirTodos').addEventListener('click', () => {
    const colapses = document.querySelectorAll('.accordion-collapse');
    colapses.forEach(c => {
        new bootstrap.Collapse(c, { show: true });
    });
});