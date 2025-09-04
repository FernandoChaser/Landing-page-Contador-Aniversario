document.addEventListener('DOMContentLoaded', function () {
    // Define a data do aniversário: 11 de Maio do ano atual
    let aniversario = new Date(new Date().getFullYear(), 4, 11); // mês 4 = Maio (0 = Janeiro)
    const countdownElement = document.getElementById('contador');

    function updateCountdown() {
        const now = new Date();
        let diff = aniversario - now;

        // Se o aniversário já passou neste ano, usar o próximo ano
        if (diff < 0) {
            aniversario.setFullYear(aniversario.getFullYear() + 1);
            diff = aniversario - now;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        countdownElement.innerHTML = `
        ${days}d ${hours}h ${minutes}m ${seconds}s
        `;
    }

    // Atualiza a cada segundo
    setInterval(updateCountdown, 1000);
    updateCountdown(); // Atualiza imediatamente ao carregar
});