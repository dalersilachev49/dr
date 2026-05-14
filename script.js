document.addEventListener('DOMContentLoaded', function() {
    const card = document.querySelector('.card');
    const scene = document.querySelector('.scene');
    const confettiContainer = document.querySelector('.confetti-container');
    
    let isFlipped = false;
    
    // Переворот карточки при клике
    scene.addEventListener('click', function() {
        isFlipped = !isFlipped;
        card.classList.toggle('flipped');
        
        if (isFlipped) {
            // Запускаем конфетти при открытии
            setTimeout(() => {
                createConfetti();
            }, 300);
        }
    });
    
    // Эффект наклона при движении мыши (3D параллакс)
    scene.addEventListener('mousemove', function(e) {
        if (isFlipped) return; // Не наклоняем когда перевернута
        
        const rect = scene.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 15;
        const rotateY = (centerX - x) / 15;
        
        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    
    // Возврат в исходное положение при уходе мыши
    scene.addEventListener('mouseleave', function() {
        if (!isFlipped) {
            card.style.transform = 'rotateX(0) rotateY(0)';
        }
    });
    
    // Функция создания конфетти
    function createConfetti() {
        const colors = ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#54a0ff', '#5f27cd', '#00d2d3', '#ff9f43'];
        const shapes = ['square', 'circle', 'triangle'];
        
        for (let i = 0; i < 80; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.classList.add('confetti');
                
                // Случайные параметры
                const color = colors[Math.floor(Math.random() * colors.length)];
                const left = Math.random() * 100;
                const duration = 2 + Math.random() * 3;
                const delay = Math.random() * 0.5;
                const size = 5 + Math.random() * 10;
                
                confetti.style.left = left + '%';
                confetti.style.backgroundColor = color;
                confetti.style.width = size + 'px';
                confetti.style.height = size + 'px';
                confetti.style.animationDuration = duration + 's';
                confetti.style.animationDelay = delay + 's';
                confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
                
                confettiContainer.appendChild(confetti);
                
                // Удаляем после анимации
                setTimeout(() => {
                    confetti.remove();
                }, (duration + delay) * 1000);
                
            }, i * 30);
        }
    }
    
    // Автозапуск конфетти при загрузке (немного)
    setTimeout(() => {
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.classList.add('confetti');
                const colors = ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3'];
                
                confetti.style.left = Math.random() * 100 + '%';
                confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.width = '8px';
                confetti.style.height = '8px';
                confetti.style.animationDuration = '3s';
                confetti.style.borderRadius = '50%';
                
                confettiContainer.appendChild(confetti);
                
                setTimeout(() => confetti.remove(), 3000);
            }, i * 100);
        }
    }, 1000);
});
