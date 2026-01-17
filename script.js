// =============================================
// CONFIGURACIÓN INICIAL
// =============================================

// Fecha desde que se conocen (10 de mayo de 2025)
const loveStartDate = new Date('May 10, 2025 00:00:00');

// Mensajes para los sobres
const messages = {
    1: {
        title: "Eres Mi Razón",
        text: "Cada mañana al despertar, mi primer pensamiento eres tú. Eres la razón por la que mis días tienen sentido, por la que lucho por ser mejor persona. Tu existencia en mi vida es el mayor regalo que he recibido."
    },
    2: {
        title: "Tu Sonrisa",
        text: "Tu sonrisa es lo más hermoso que he visto. Ilumina mi mundo entero y hace que todo sea mejor. Cuando estás feliz, yo soy feliz. Prometo hacer todo lo posible por ver esa sonrisa cada día."
    },
    3: {
        title: "Mi Inspiración",
        text: "Eres mi mayor inspiración. Tu fuerza, tu determinación, tu bondad... todo en ti me motiva a ser mejor. Quiero construir un futuro a tu lado, lleno de amor, respeto y felicidad."
    },
    4: {
        title: "Te Amo",
        text: "Te amo más de lo que las palabras pueden expresar. Te amo en cada latido de mi corazón, en cada pensamiento, en cada sueño. Mi amor por ti crece cada día, cada hora, cada minuto."
    },
    5: {
        title: "Nuestro Futuro",
        text: "Sueño con nuestro futuro juntos. Con los momentos que compartiremos, las risas, los abrazos, las conversaciones. Contigo quiero todo, y por ti lo daría todo. Eres mi presente y mi futuro."
    }
};

// =============================================
// FONDO DE CORAZONES ANIMADOS
// =============================================

function createHeartsBackground() {
    const background = document.querySelector('.hearts-background');
    const heartCount = 50;
    
    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart-bg';
        heart.innerHTML = '❤';
        
        // Posición aleatoria
        heart.style.left = Math.random() * 100 + 'vw';
        
        // Tamaño aleatorio
        const size = Math.random() * 25 + 15;
        heart.style.fontSize = size + 'px';
        
        // Color aleatorio (tonos de rosa/rojo)
        const opacity = Math.random() * 0.3 + 0.1;
        const colors = [
            `rgba(255, 77, 109, ${opacity})`,
            `rgba(255, 143, 163, ${opacity})`,
            `rgba(255, 209, 102, ${opacity})`
        ];
        heart.style.color = colors[Math.floor(Math.random() * colors.length)];
        
        // Animación
        const duration = Math.random() * 15 + 10;
        const delay = Math.random() * 5;
        heart.style.animation = `floatHeart ${duration}s linear ${delay}s infinite`;
        
        background.appendChild(heart);
    }
}

// =============================================
// CONTADOR DE TIEMPO JUNTOS
// =============================================

function updateLoveTimer() {
    const now = new Date();
    const timeDiff = now - loveStartDate;
    
    // Si la fecha de inicio es en el futuro, mostrar 0
    if (timeDiff < 0) {
        document.getElementById('love-days').textContent = '0';
        document.getElementById('love-hours').textContent = '0';
        document.getElementById('love-minutes').textContent = '0';
        document.getElementById('love-seconds').textContent = '0';
        return;
    }
    
    const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);
    
    document.getElementById('love-days').textContent = days;
    document.getElementById('love-hours').textContent = hours.toString().padStart(2, '0');
    document.getElementById('love-minutes').textContent = minutes.toString().padStart(2, '0');
    document.getElementById('love-seconds').textContent = seconds.toString().padStart(2, '0');
    
    // Efecto especial cada 10 segundos
    if (seconds % 10 === 0) {
        document.getElementById('love-seconds').style.animation = 'pulse 0.5s ease';
        setTimeout(() => {
            document.getElementById('love-seconds').style.animation = '';
        }, 500);
    }
}

// =============================================
// MENSAJES EN LOS SOBRES
// =============================================

function setupEnvelopes() {
    const envelopes = document.querySelectorAll('.envelope');
    const messageDisplay = document.getElementById('message-display');
    const messageTitle = document.getElementById('message-title');
    const messageText = document.getElementById('message-text');
    const closeButton = document.getElementById('close-message');
    
    envelopes.forEach(envelope => {
        envelope.addEventListener('click', function() {
            const messageId = this.getAttribute('data-message');
            const message = messages[messageId];
            
            if (message) {
                // Actualizar el mensaje
                messageTitle.textContent = message.title;
                messageText.textContent = message.text;
                
                // Mostrar el mensaje
                messageDisplay.style.display = 'flex';
                
                // Efecto visual en el sobre
                this.style.transform = 'translateY(-15px) scale(1.1)';
                this.style.boxShadow = '0 15px 30px rgba(255, 77, 109, 0.6)';
                
                // Resetear otros sobres
                envelopes.forEach(env => {
                    if (env !== this) {
                        env.style.transform = '';
                        env.style.boxShadow = '';
                    }
                });
            }
        });
    });
    
    // Cerrar mensaje
    closeButton.addEventListener('click', function() {
        messageDisplay.style.display = 'none';
        
        // Resetear sobres
        envelopes.forEach(envelope => {
            envelope.style.transform = '';
            envelope.style.boxShadow = '';
        });
    });
}

// =============================================
// REPRODUCTOR DE MÚSICA
// =============================================

function setupMusicPlayer() {
    const audioPlayer = document.getElementById('love-song');
    const playButton = document.getElementById('play-song');
    const pauseButton = document.getElementById('pause-song');
    const stopButton = document.getElementById('stop-song');
    const audioAlert = document.getElementById('audio-alert');
    
    // Verificar si el archivo de audio existe
    audioPlayer.addEventListener('error', function() {
        audioAlert.style.display = 'block';
        
        // Deshabilitar botones
        playButton.disabled = true;
        pauseButton.disabled = true;
        stopButton.disabled = true;
        
        playButton.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Audio no disponible';
        playButton.style.opacity = '0.6';
        pauseButton.style.opacity = '0.6';
        stopButton.style.opacity = '0.6';
    }, { once: true });
    
    // Reproducir
    playButton.addEventListener('click', function() {
        audioPlayer.play().catch(e => {
            audioAlert.style.display = 'block';
            alert("Haz clic en cualquier parte de la página primero para habilitar el audio");
        });
    });
    
    // Pausar
    pauseButton.addEventListener('click', function() {
        audioPlayer.pause();
    });
    
    // Detener
    stopButton.addEventListener('click', function() {
        audioPlayer.pause();
        audioPlayer.currentTime = 0;
    });
    
    // Permitir reproducción después de interacción del usuario
    document.addEventListener('click', function initAudio() {
        document.removeEventListener('click', initAudio);
    }, { once: true });
}

// =============================================
// EFECTOS ESPECIALES
// =============================================

function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.innerHTML = '❤';
    heart.style.position = 'fixed';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.top = '100vh';
    heart.style.fontSize = (Math.random() * 30 + 20) + 'px';
    heart.style.color = '#ff4d6d';
    heart.style.zIndex = '1000';
    heart.style.pointerEvents = 'none';
    heart.style.opacity = '0.8';
    
    document.body.appendChild(heart);
    
    // Animación de flotación
    const animation = heart.animate([
        { transform: 'translateY(0) rotate(0deg)', opacity: 0.8 },
        { transform: `translateY(-${window.innerHeight + 100}px) rotate(360deg)`, opacity: 0 }
    ], {
        duration: 3000 + Math.random() * 2000,
        easing: 'cubic-bezier(0.215, 0.610, 0.355, 1)'
    });
    
    animation.onfinish = () => {
        heart.remove();
    };
}

// Crear corazones flotantes periódicamente
function startFloatingHearts() {
    // Un corazón cada 5-10 segundos
    setInterval(() => {
        createFloatingHeart();
    }, 5000 + Math.random() * 5000);
}

// =============================================
// INICIALIZACIÓN AL CARGAR LA PÁGINA
// =============================================

window.onload = function() {
    // Inicializar fondo de corazones
    createHeartsBackground();
    
    // Iniciar contador de tiempo juntos
    updateLoveTimer();
    setInterval(updateLoveTimer, 1000);
    
    // Configurar sobres de mensajes
    setupEnvelopes();
    
    // Configurar reproductor de música
    setupMusicPlayer();
    
    // Iniciar corazones flotantes
    startFloatingHearts();
    
    // Efecto de aparición secuencial en las razones
    setTimeout(() => {
        const reasons = document.querySelectorAll('.reason-item');
        reasons.forEach((reason, index) => {
            setTimeout(() => {
                reason.style.opacity = '0';
                reason.style.transform = 'translateX(-20px)';
                
                setTimeout(() => {
                    reason.style.transition = 'all 0.5s ease';
                    reason.style.opacity = '1';
                    reason.style.transform = 'translateX(0)';
                }, 50);
            }, index * 100);
        });
    }, 1000);
    
    
};