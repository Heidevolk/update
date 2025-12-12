// ===== MÓDULO RHINOPOLÍ =====
const RhinoPoli = (function() {
    // Configuración
    const config = {
        animationSpeed: 3000,
        interactionDelay: 100,
        movementRange: 20,
        speechBubbles: [
            "¡Juntos construiremos una Colombia más fuerte!",
            "La fuerza del rinoceronte protege a todos los colombianos",
            "Transparencia y firmeza en cada decisión",
            "Un gobierno ágil, como la velocidad del rinoceronte",
            "Protegiendo tus derechos con determinación"
        ]
    };
    
    // Estado
    let state = {
        isAnimating: false,
        currentSpeechIndex: 0,
        lastInteraction: Date.now(),
        position: { x: 0, y: 0 }
    };
    
    // Elementos DOM
    let elements = {};
    
    // ===== INICIALIZACIÓN =====
    function init() {
        console.log('🦏 RhinoPolí inicializado');
        
        // Cachear elementos
        cacheElements();
        
        // Inicializar eventos
        initEvents();
        
        // Iniciar animaciones
        startAnimations();
        
        // Inicializar interacciones
        initInteractions();
    }
    
    function cacheElements() {
        elements = {
            rhinoAvatar: document.getElementById('rhinoAvatar'),
            rhinoTooltip: document.querySelector('.rhino-tooltip'),
            rhinoRealImg: document.querySelector('.rhino-real-img'),
            rhinoAccionImg: document.querySelector('.rhino-accion-img'),
            rhinoChico: document.querySelector('.rhino-chico'),
            speechBubble: document.querySelector('.rhino-speech') || createSpeechBubble()
        };
    }
    
    function createSpeechBubble() {
        const bubble = document.createElement('div');
        bubble.className = 'rhino-speech-bubble';
        bubble.style.cssText = `
            position: absolute;
            bottom: 100%;
            left: 50%;
            transform: translateX(-50%);
            background: var(--secondary-blue);
            color: white;
            padding: 10px 15px;
            border-radius: 10px;
            font-size: 0.9rem;
            max-width: 200px;
            text-align: center;
            box-shadow: var(--shadow-md);
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            z-index: 1000;
        `;
        
        const arrow = document.createElement('div');
        arrow.style.cssText = `
            position: absolute;
            top: 100%;
            left: 50%;
            transform: translateX(-50%);
            border-width: 8px;
            border-style: solid;
            border-color: var(--secondary-blue) transparent transparent transparent;
        `;
        
        bubble.appendChild(arrow);
        document.body.appendChild(bubble);
        return bubble;
    }
    
    // ===== EVENTOS =====
    function initEvents() {
        if (elements.rhinoAvatar) {
            // Click en el avatar
            elements.rhinoAvatar.addEventListener('click', handleRhinoClick);
            
            // Hover en el avatar
            elements.rhinoAvatar.addEventListener('mouseenter', handleRhinoHover);
            elements.rhinoAvatar.addEventListener('mouseleave', handleRhinoLeave);
            
            // Drag & drop para el avatar
            initDragAndDrop();
        }
        
        // Eventos de teclado
        document.addEventListener('keydown', handleKeyPress);
        
        // Eventos de scroll
        window.addEventListener('scroll', handleScroll);
        
        // Eventos de resize
        window.addEventListener('resize', debounce(handleResize, 250));
    }
    
    function handleRhinoClick(e) {
        e.stopPropagation();
        
        // Cambiar expresión del rinoceronte
        changeExpression('happy');
        
        // Mostrar mensaje aleatorio
        showRandomSpeech();
        
        // Animación de click
        animateClick();
        
        // Reproducir sonido (si está permitido)
        playSound('click');
    }
    
    function handleRhinoHover() {
        if (!state.isAnimating) {
            elements.rhinoAvatar.style.transform = 'scale(1.1)';
            
            // Mostrar tooltip
            if (elements.rhinoTooltip) {
                elements.rhinoTooltip.style.opacity = '1';
                elements.rhinoTooltip.style.visibility = 'visible';
                elements.rhinoTooltip.style.transform = 'translateY(0)';
            }
        }
    }
    
    function handleRhinoLeave() {
        elements.rhinoAvatar.style.transform = '';
        
        // Ocultar tooltip
        if (elements.rhinoTooltip) {
            elements.rhinoTooltip.style.opacity = '0';
            elements.rhinoTooltip.style.visibility = 'hidden';
            elements.rhinoTooltip.style.transform = 'translateY(10px)';
        }
    }
    
    function handleKeyPress(e) {
        // Tecla R para interactuar con RhinoPolí
        if (e.key === 'r' || e.key === 'R') {
            if (elements.rhinoAvatar) {
                simulateClick(elements.rhinoAvatar);
            }
        }
        
        // Tecla Escape para ocultar mensajes
        if (e.key === 'Escape') {
            hideAllMessages();
        }
    }
    
    function handleScroll() {
        // Efecto parallax para el avatar
        if (elements.rhinoAvatar) {
            const scrollY = window.scrollY;
            const parallaxValue = scrollY * 0.1;
            elements.rhinoAvatar.style.transform = `translateY(${parallaxValue}px) scale(1.1)`;
        }
    }
    
    function handleResize() {
        // Recalcular posición del avatar en resize
        updateRhinoPosition();
    }
    
    // ===== ANIMACIONES =====
    function startAnimations() {
        // Animación de flotación continua
        startFloatingAnimation();
        
        // Animación de parpadeo ocasional
        startBlinkAnimation();
        
        // Cambiar expresiones periódicamente
        startExpressionCycle();
        
        // Movimiento aleatorio suave
        startRandomMovement();
    }
    
    function startFloatingAnimation() {
        if (elements.rhinoAvatar) {
            elements.rhinoAvatar.style.animation = `
                float ${config.animationSpeed}ms ease-in-out infinite
            `;
        }
        
        // Añadir keyframes si no existen
        if (!document.querySelector('#floatAnimation')) {
            const style = document.createElement('style');
            style.id = 'floatAnimation';
            style.textContent = `
                @keyframes float {
                    0%, 100% { transform: translateY(0) rotate(0deg); }
                    25% { transform: translateY(-10px) rotate(2deg); }
                    50% { transform: translateY(-5px) rotate(0deg); }
                    75% { transform: translateY(-10px) rotate(-2deg); }
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    function startBlinkAnimation() {
        setInterval(() => {
            if (!state.isAnimating && Math.random() > 0.7) {
                blink();
            }
        }, 5000);
    }
    
    function startExpressionCycle() {
        const expressions = ['neutral', 'happy', 'determined', 'protective'];
        let index = 0;
        
        setInterval(() => {
            if (!state.isAnimating) {
                changeExpression(expressions[index]);
                index = (index + 1) % expressions.length;
            }
        }, 10000);
    }
    
    function startRandomMovement() {
        setInterval(() => {
            if (!state.isAnimating && elements.rhinoAvatar) {
                const x = (Math.random() * config.movementRange * 2) - config.movementRange;
                const y = (Math.random() * config.movementRange * 2) - config.movementRange;
                
                elements.rhinoAvatar.style.transition = 'transform 2s ease';
                elements.rhinoAvatar.style.transform = `
                    translate(${x}px, ${y}px) 
                    rotate(${x * 0.1}deg)
                `;
                
                setTimeout(() => {
                    if (elements.rhinoAvatar) {
                        elements.rhinoAvatar.style.transition = '';
                        elements.rhinoAvatar.style.transform = '';
                    }
                }, 2000);
            }
        }, 8000);
    }
    
    // ===== INTERACCIONES =====
    function initInteractions() {
        // Interacción con secciones específicas
        initSectionInteractions();
        
        // Interacción con formulario
        initFormInteraction();
        
        // Interacción con botones de acción
        initActionButtons();
    }
    
    function initSectionInteractions() {
        const sections = {
            seguridad: {
                trigger: document.getElementById('seguridad'),
                message: "¡La seguridad es prioridad! Protegiendo a cada colombiano.",
                expression: 'protective'
            },
            tecnologia: {
                trigger: document.getElementById('tecnologia'),
                message: "Innovación y tecnología para un gobierno eficiente.",
                expression: 'happy'
            },
            propuestas: {
                trigger: document.getElementById('propuestas'),
                message: "Propuestas concretas para transformar Colombia.",
                expression: 'determined'
            }
        };
        
        Object.values(sections).forEach(section => {
            if (section.trigger) {
                const observer = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting && !state.isAnimating) {
                            changeExpression(section.expression);
                            showSpeech(section.message);
                            
                            // Pequeña animación
                            if (elements.rhinoAvatar) {
                                elements.rhinoAvatar.style.animation = 'nod 1s ease';
                                setTimeout(() => {
                                    if (elements.rhinoAvatar) {
                                        elements.rhinoAvatar.style.animation = '';
                                    }
                                }, 1000);
                            }
                        }
                    });
                }, { threshold: 0.5 });
                
                observer.observe(section.trigger);
            }
        });
        
        // Añadir keyframes para nod (asentir)
        if (!document.querySelector('#nodAnimation')) {
            const style = document.createElement('style');
            style.id = 'nodAnimation';
            style.textContent = `
                @keyframes nod {
                    0%, 100% { transform: rotate(0deg); }
                    50% { transform: rotate(5deg); }
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    function initFormInteraction() {
        const form = document.getElementById('contactoForm');
        if (form) {
            const inputs = form.querySelectorAll('input, textarea, select');
            
            inputs.forEach(input => {
                input.addEventListener('focus', () => {
                    changeExpression('happy');
                    showSpeech("¡Excelente que quieras contactarnos!");
                });
                
                input.addEventListener('blur', () => {
                    if (input.checkValidity()) {
                        changeExpression('happy');
                        showSpeech("¡Perfecto!", 1000);
                    }
                });
            });
            
            form.addEventListener('submit', (e) => {
                if (form.checkValidity()) {
                    changeExpression('happy');
                    showSpeech("¡Mensaje enviado! Pronto te contactaremos.", 3000);
                }
            });
        }
    }
    
    function initActionButtons() {
        const actionButtons = document.querySelectorAll('.btn-primary, .btn-secondary');
        
        actionButtons.forEach(button => {
            button.addEventListener('mouseenter', () => {
                if (!state.isAnimating) {
                    changeExpression('determined');
                    
                    // Pequeña animación de aprobación
                    if (elements.rhinoAvatar) {
                        elements.rhinoAvatar.style.transform = 'scale(1.05)';
                    }
                }
            });
            
            button.addEventListener('mouseleave', () => {
                if (elements.rhinoAvatar) {
                    elements.rhinoAvatar.style.transform = '';
                }
            });
            
            button.addEventListener('click', () => {
                changeExpression('happy');
                showSpeech("¡Excelente decisión!", 2000);
            });
        });
    }
    
    // ===== FUNCIONES DE ANIMACIÓN =====
    function changeExpression(expression) {
        state.isAnimating = true;
        
        // Aquí podrías cambiar la imagen del rinoceronte
        // Por ahora, cambiamos el color como ejemplo
        if (elements.rhinoAvatar) {
            switch(expression) {
                case 'happy':
                    elements.rhinoAvatar.style.filter = 'brightness(1.2) saturate(1.2)';
                    break;
                case 'determined':
                    elements.rhinoAvatar.style.filter = 'contrast(1.2)';
                    break;
                case 'protective':
                    elements.rhinoAvatar.style.filter = 'drop-shadow(0 0 10px rgba(255, 200, 87, 0.5))';
                    break;
                default:
                    elements.rhinoAvatar.style.filter = '';
            }
        }
        
        setTimeout(() => {
            state.isAnimating = false;
        }, config.interactionDelay);
    }
    
    function blink() {
        if (elements.rhinoAvatar) {
            state.isAnimating = true;
            
            // Simular parpadeo cambiando la opacidad
            elements.rhinoAvatar.style.opacity = '0.7';
            
            setTimeout(() => {
                if (elements.rhinoAvatar) {
                    elements.rhinoAvatar.style.opacity = '1';
                    state.isAnimating = false;
                }
            }, 100);
        }
    }
    
    function animateClick() {
        if (elements.rhinoAvatar) {
            state.isAnimating = true;
            
            // Animación de pulso
            elements.rhinoAvatar.style.animation = 'pulse 0.5s ease';
            
            setTimeout(() => {
                if (elements.rhinoAvatar) {
                    elements.rhinoAvatar.style.animation = '';
                    state.isAnimating = false;
                }
            }, 500);
            
            // Añadir keyframes para pulse si no existen
            if (!document.querySelector('#pulseAnimation')) {
                const style = document.createElement('style');
                style.id = 'pulseAnimation';
                style.textContent = `
                    @keyframes pulse {
                        0% { transform: scale(1); }
                        50% { transform: scale(1.2); }
                        100% { transform: scale(1); }
                    }
                `;
                document.head.appendChild(style);
            }
        }
    }
    
    // ===== MENSAJES Y SPEECH =====
    function showRandomSpeech() {
        const randomIndex = Math.floor(Math.random() * config.speechBubbles.length);
        const message = config.speechBubbles[randomIndex];
        showSpeech(message, 3000);
    }
    
    function showSpeech(message, duration = 3000) {
        if (elements.speechBubble) {
            // Actualizar mensaje
            if (elements.speechBubble.children[0]) {
                elements.speechBubble.children[0].textContent = message;
            } else {
                elements.speechBubble.textContent = message;
            }
            
            // Posicionar cerca del avatar
            if (elements.rhinoAvatar) {
                const rect = elements.rhinoAvatar.getBoundingClientRect();
                elements.speechBubble.style.left = rect.left + rect.width / 2 + 'px';
                elements.speechBubble.style.bottom = window.innerHeight - rect.top + 'px';
            }
            
            // Mostrar
            elements.speechBubble.style.opacity = '1';
            elements.speechBubble.style.visibility = 'visible';
            
            // Ocultar después de la duración
            setTimeout(() => {
                hideSpeech();
            }, duration);
        }
    }
    
    function hideSpeech() {
        if (elements.speechBubble) {
            elements.speechBubble.style.opacity = '0';
            elements.speechBubble.style.visibility = 'hidden';
        }
    }
    
    function hideAllMessages() {
        hideSpeech();
        if (elements.rhinoTooltip) {
            elements.rhinoTooltip.style.opacity = '0';
            elements.rhinoTooltip.style.visibility = 'hidden';
        }
    }
    
    // ===== DRAG & DROP =====
    function initDragAndDrop() {
        if (!elements.rhinoAvatar) return;
        
        let isDragging = false;
        let startX, startY, initialX, initialY;
        
        elements.rhinoAvatar.style.cursor = 'grab';
        
        elements.rhinoAvatar.addEventListener('mousedown', startDrag);
        elements.rhinoAvatar.addEventListener('touchstart', startDrag);
        
        function startDrag(e) {
            isDragging = true;
            elements.rhinoAvatar.style.cursor = 'grabbing';
            
            const clientX = e.touches ? e.touches[0].clientX : e.clientX;
            const clientY = e.touches ? e.touches[0].clientY : e.clientY;
            
            startX = clientX - elements.rhinoAvatar.offsetLeft;
            startY = clientY - elements.rhinoAvatar.offsetTop;
            
            initialX = elements.rhinoAvatar.offsetLeft;
            initialY = elements.rhinoAvatar.offsetTop;
            
            document.addEventListener('mousemove', drag);
            document.addEventListener('touchmove', drag);
            document.addEventListener('mouseup', stopDrag);
            document.addEventListener('touchend', stopDrag);
            
            e.preventDefault();
        }
        
        function drag(e) {
            if (!isDragging) return;
            
            const clientX = e.touches ? e.touches[0].clientX : e.clientX;
            const clientY = e.touches ? e.touches[0].clientY : e.clientY;
            
            let newX = clientX - startX;
            let newY = clientY - startY;
            
            // Limitar al área de la ventana
            const maxX = window.innerWidth - elements.rhinoAvatar.offsetWidth;
            const maxY = window.innerHeight - elements.rhinoAvatar.offsetHeight;
            
            newX = Math.max(0, Math.min(newX, maxX));
            newY = Math.max(0, Math.min(newY, maxY));
            
            elements.rhinoAvatar.style.left = newX + 'px';
            elements.rhinoAvatar.style.top = newY + 'px';
            elements.rhinoAvatar.style.position = 'fixed';
            elements.rhinoAvatar.style.right = 'auto';
            elements.rhinoAvatar.style.bottom = 'auto';
            
            state.position = { x: newX, y: newY };
        }
        
        function stopDrag() {
            isDragging = false;
            elements.rhinoAvatar.style.cursor = 'grab';
            
            document.removeEventListener('mousemove', drag);
            document.removeEventListener('touchmove', drag);
            document.removeEventListener('mouseup', stopDrag);
            document.removeEventListener('touchend', stopDrag);
            
            // Pequeña animación al soltar
            if (elements.rhinoAvatar) {
                elements.rhinoAvatar.style.transition = 'transform 0.3s ease';
                elements.rhinoAvatar.style.transform = 'scale(1.1)';
                
                setTimeout(() => {
                    if (elements.rhinoAvatar) {
                        elements.rhinoAvatar.style.transition = '';
                        elements.rhinoAvatar.style.transform = '';
                    }
                }, 300);
            }
            
            // Mostrar mensaje
            showSpeech("¡Gracias por moverme! Ahora puedo ver mejor desde aquí.", 2000);
        }
    }
    
    // ===== UTILIDADES =====
    function updateRhinoPosition() {
        if (elements.rhinoAvatar && elements.rhinoAvatar.style.position !== 'fixed') {
            // Restaurar posición original si no está siendo arrastrado
            elements.rhinoAvatar.style.right = '30px';
            elements.rhinoAvatar.style.bottom = '30px';
            elements.rhinoAvatar.style.left = 'auto';
            elements.rhinoAvatar.style.top = 'auto';
        }
    }
    
    function playSound(type) {
        // En una implementación real, aquí cargarías y reproducirías sonidos
        console.log(`🔊 Reproduciendo sonido: ${type}`);
    }
    
    function simulateClick(element) {
        element.style.transform = 'scale(0.95)';
        setTimeout(() => {
            element.style.transform = '';
            element.click();
        }, 100);
    }
    
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
    
    // ===== API PÚBLICA =====
    return {
        init: init,
        showMessage: showSpeech,
        changeExpression: changeExpression,
        animate: animateClick,
        getPosition: () => state.position,
        hideAll: hideAllMessages
    };
})();

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', function() {
    RhinoPoli.init();
    
    // Exponer RhinoPoli globalmente para depuración
    window.RhinoPoli = RhinoPoli;
    
    console.log('🎮 Controles RhinoPolí:');
    console.log('• Click en el avatar para interactuar');
    console.log('• Presiona "R" para activar');
    console.log('• Presiona "ESC" para ocultar mensajes');
    console.log('• Arrastra el avatar para moverlo');
});

// ===== INTEGRACIÓN CON EL SITIO =====
// Función para sincronizar con eventos del sitio
function integrateRhinoWithSite() {
    // Cuando el usuario hace scroll hasta ciertas secciones
    const importantSections = ['#propuestas', '#seguridad', '#tecnologia'];
    
    importantSections.forEach(sectionId => {
        const section = document.querySelector(sectionId);
        if (section) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        // RhinoPolí reacciona cuando entras en secciones importantes
                        setTimeout(() => {
                            RhinoPoli.changeExpression('happy');
                            RhinoPoli.showMessage("¡Esta es una sección importante!");
                        }, 500);
                    }
                });
            }, { threshold: 0.3 });
            
            observer.observe(section);
        }
    });
    
    // Cuando el usuario completa el formulario
    const form = document.getElementById('contactoForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            setTimeout(() => {
                RhinoPoli.changeExpression('happy');
                RhinoPoli.showMessage("¡Gracias por tu mensaje! Pronto te contactaremos.", 4000);
                RhinoPoli.animate();
            }, 1000);
        });
    }
    
    // Cuando el usuario hace clic en CTA importantes
    const importantCTAs = document.querySelectorAll('.btn-primary, .btn-header');
    importantCTAs.forEach(button => {
        button.addEventListener('click', function() {
            RhinoPoli.changeExpression('determined');
            RhinoPoli.animate();
        });
    });
}

// Inicializar integración cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', integrateRhinoWithSite);