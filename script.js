function revealCelebration() {
    const card = document.getElementById('birthdayCard');
    card.classList.toggle('flipped');

    if (card.classList.contains('flipped')) {
        createSparkles();
        // Opcional: añadir un efecto de glitch momentáneo
        card.classList.add('glitch');
        setTimeout(() => {
            card.classList.remove('glitch');
        }, 500); // Duración del efecto glitch
    }
}

function createSparkles() {
    const sparkleContainer = document.getElementById('sparkle-container');
    const colors = ['#ffffff', '#ffedc0', '#ffd38c', '#ff6f61']; // Colores de las chispas
    
    // Obtenemos la posición del centro de la tarjeta para que las chispas salgan de ahí
    const cardRect = document.getElementById('birthdayCard').getBoundingClientRect();
    const startX = cardRect.left + cardRect.width / 2;
    const startY = cardRect.top + cardRect.height / 2;

    for (let i = 0; i < 40; i++) {
        const sparkle = document.createElement('div');
        sparkle.classList.add('sparkle');
        
        const size = Math.random() * 4 + 2; // Tamaño entre 2px y 6px
        sparkle.style.width = `${size}px`;
        sparkle.style.height = `${size}px`;
        sparkle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        // Posiciones de inicio cerca del centro de la tarjeta
        const offsetX = (Math.random() - 0.5) * cardRect.width * 0.4;
        const offsetY = (Math.random() - 0.5) * cardRect.height * 0.4;
        
        // Posiciones finales esparcidas
        const endX = startX + (Math.random() - 0.5) * 300;
        const endY = startY + (Math.random() - 0.5) * 300;
        const midY = startY + (Math.random() - 0.5) * 150;

        sparkle.style.setProperty('--x', `${startX + offsetX}px`);
        sparkle.style.setProperty('--y', `${startY + offsetY}px`);
        sparkle.style.setProperty('--x-end', `${endX}px`);
        sparkle.style.setProperty('--y-end', `${endY}px`);
        sparkle.style.setProperty('--y-mid', `${midY}px`);

        sparkleContainer.appendChild(sparkle);

        // Remover las chispas después de su animación
        setTimeout(() => sparkle.remove(), 1000);
    }
}