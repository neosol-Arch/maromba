document.addEventListener('DOMContentLoaded', () => {
    // 1. Animações de Scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    const elementsToAnimate = document.querySelectorAll('.pos-content, .life-content, .testimonial');
    elementsToAnimate.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
        observer.observe(el);
    });

    // 2. Bolhas de Gás (Siga o Mouse)
    const bubbleContainer = document.getElementById('bubble-container');
    
    document.addEventListener('mousemove', (e) => {
        // Criar bolha a cada movimento (com limite para não sobrecarregar a CPU)
        if (Math.random() > 0.85) {
            createBubble(e.clientX, e.clientY);
        }
    });

    function createBubble(x, y) {
        const bubble = document.createElement('div');
        bubble.classList.add('gas-bubble');
        
        // Tamanho aleatório entre 4px e 12px
        const size = Math.random() * 8 + 4;
        bubble.style.width = `${size}px`;
        bubble.style.height = `${size}px`;
        
        // Posição com leve dispersão do cursor
        const offsetX = (Math.random() - 0.5) * 30;
        const offsetY = (Math.random() - 0.5) * 30;
        
        bubble.style.left = `${x + offsetX}px`;
        bubble.style.top = `${y + offsetY}px`;
        
        bubbleContainer.appendChild(bubble);
        
        // Remover bolha após a animação (1.5s)
        setTimeout(() => {
            bubble.remove();
        }, 1500);
    }

    // 3. Som de Balada no Fundo
    const bgMusic = document.getElementById('bg-music');
    let musicStarted = false;

    // Navegadores bloqueiam autoplay, então tocamos após o primeiro clique do usuário
    document.body.addEventListener('click', () => {
        if (!musicStarted && bgMusic) {
            bgMusic.volume = 0.2; // Volume reduzido para ambiente
            bgMusic.play().catch(e => console.log("Aguardando interação real do usuário para áudio."));
            musicStarted = true;
        }
    });

    // 4. Vídeos tocando no Hover
    const videos = document.querySelectorAll('.hover-video');
    videos.forEach(video => {
        video.addEventListener('mouseenter', () => {
            // Tenta dar play quando passa o mouse
            video.play().catch(e => console.log("Adicione um arquivo .mp4 válido na tag source do HTML."));
        });
        
        video.addEventListener('mouseleave', () => {
            // Pausa quando o mouse sai
            video.pause();
        });
    });
});
