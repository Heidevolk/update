// ===== CONFIGURACIÓN INICIAL =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ Sitio de Wilson Collazos cargado correctamente');
    
    // Inicializar solo las funcionalidades necesarias
    initNavigation();
    initScrollEffects();
    initFormValidation();
    initPropuestasFilter();
    initParticles();
    initAnimations();
    initTheme();
});

// ===== NAVEGACIÓN Y SCROLL (SIMPLIFICADO) =====
function initNavigation() {
    const header = document.getElementById('header');
    
    // Header scroll effect optimizado
    let ticking = false;
    
    function updateHeader() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        ticking = false;
    }
    
    window.addEventListener('scroll', function() {
        if (!ticking) {
            window.requestAnimationFrame(updateHeader);
            ticking = true;
        }
    });
    
    // Smooth scroll para enlaces internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || !targetId) return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                
                const headerHeight = header.offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 10;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== EFECTOS DE SCROLL Y ANIMACIONES OPTIMIZADOS =====
function initScrollEffects() {
    // Observer para animaciones al hacer scroll
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Animación específica para timeline
                if (entry.target.classList.contains('timeline-item')) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateX(0)';
                    }, entry.target.dataset.delay || 0);
                }
            }
        });
    }, observerOptions);
    
    // Elementos a observar
    const animatedElements = document.querySelectorAll(
        '.fade-in, .slide-in-left, .slide-in-right, .scale-in, .timeline-item'
    );
    
    animatedElements.forEach((el, index) => {
        if (el.classList.contains('timeline-item')) {
            el.style.opacity = '0';
            el.style.transform = 'translateX(-20px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            el.dataset.delay = index * 100; // Reducido el delay
        }
        observer.observe(el);
    });
}

// ===== PARTÍCULAS EN HERO - OPTIMIZADO =====
function initParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    // Limpiar partículas existentes
    particlesContainer.innerHTML = '';
    
    const particleCount = 30; // Reducido para mejor performance
    const colors = ['#ed7330', '#55b5b1', '#FFFFFF', '#61438f'];
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Posición aleatoria
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        
        // Tamaño aleatorio (más pequeño)
        const size = Math.random() * 3 + 1;
        
        // Color aleatorio
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        // Animación aleatoria
        const duration = Math.random() * 15 + 10;
        const delay = Math.random() * 3;
        
        // Estilos optimizados
        particle.style.cssText = `
            position: absolute;
            top: ${y}%;
            left: ${x}%;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            border-radius: 50%;
            opacity: ${Math.random() * 0.4 + 0.1};
            animation: floatParticle ${duration}s ease-in-out ${delay}s infinite;
            pointer-events: none;
            will-change: transform;
        `;
        
        particlesContainer.appendChild(particle);
    }
    
    // Añadir estilos de animación solo si no existen
    if (!document.querySelector('#particles-animation')) {
        const style = document.createElement('style');
        style.id = 'particles-animation';
        style.textContent = `
            @keyframes floatParticle {
                0%, 100% {
                    transform: translate(0, 0);
                    opacity: ${Math.random() * 0.3 + 0.1};
                }
                50% {
                    transform: translate(${Math.random() * 30 - 15}px, ${Math.random() * 30 - 15}px);
                    opacity: ${Math.random() * 0.6 + 0.2};
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// ===== FILTRO DE PROPUESTAS - CORREGIDO =====
function initPropuestasFilter() {
    const filterButtons = document.querySelectorAll('.categoria-btn');
    const propuestas = document.querySelectorAll('.propuesta-card');
    const toggleButton = document.getElementById('togglePropuestas');
    const masPropuestas = document.getElementById('masPropuestas');
    
    if (!filterButtons.length || !propuestas.length) return;
    
    // Filtrar por categoría
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remover activo de todos los botones
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Agregar activo al botón clickeado
            this.classList.add('active');
            
            const categoria = this.dataset.categoria;
            
            // Mostrar/ocultar propuestas según categoría
            propuestas.forEach(propuesta => {
                if (categoria === 'todas' || propuesta.dataset.categoria === categoria) {
                    propuesta.style.display = 'block';
                    setTimeout(() => {
                        propuesta.style.opacity = '1';
                        propuesta.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    propuesta.style.opacity = '0';
                    propuesta.style.transform = 'translateY(10px)';
                    setTimeout(() => {
                        propuesta.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
    
    // Toggle para ver más propuestas - CORREGIDO
    if (toggleButton && masPropuestas) {
        let isExpanded = false;
        
        toggleButton.addEventListener('click', function() {
            isExpanded = !isExpanded;
            
            if (isExpanded) {
                masPropuestas.style.maxHeight = masPropuestas.scrollHeight + 'px';
                masPropuestas.style.opacity = '1';
                this.innerHTML = '<i class="fas fa-chevron-up"></i> Ver Menos Propuestas';
                
                // Animar las propuestas adicionales
                const additionalProps = masPropuestas.querySelectorAll('.propuesta-card');
                additionalProps.forEach((prop, index) => {
                    prop.style.opacity = '0';
                    prop.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        prop.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                        prop.style.opacity = '1';
                        prop.style.transform = 'translateY(0)';
                    }, index * 50);
                });
            } else {
                masPropuestas.style.maxHeight = '0';
                masPropuestas.style.opacity = '0';
                this.innerHTML = '<i class="fas fa-list"></i> Ver las 20+ Propuestas Completas';
            }
        });
    }
}

// ===== VALIDACIÓN DE FORMULARIO - MEJORADA =====
function initFormValidation() {
    const contactForm = document.getElementById('contactoForm');
    if (!contactForm) return;
    
    // Crear elemento para mensajes de error global
    const errorContainer = document.createElement('div');
    errorContainer.id = 'form-errors';
    errorContainer.style.cssText = `
        display: none;
        background: rgba(230, 57, 70, 0.1);
        border: 1px solid #E63946;
        border-radius: 8px;
        padding: 15px;
        margin-bottom: 20px;
        color: #E63946;
    `;
    contactForm.prepend(errorContainer);
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validar campos
        const nombre = document.getElementById('nombre');
        const email = document.getElementById('email');
        const ciudad = document.getElementById('ciudad');
        const asunto = document.getElementById('asunto');
        const mensaje = document.getElementById('mensaje');
        
        let isValid = true;
        const errors = [];
        
        // Resetear errores
        clearErrors();
        
        // Validar nombre
        if (!nombre.value.trim()) {
            showError(nombre, 'Por favor ingresa tu nombre completo');
            isValid = false;
            errors.push('Nombre completo es requerido');
        }
        
        // Validar email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email.value.trim()) {
            showError(email, 'Por favor ingresa tu email');
            isValid = false;
            errors.push('Email es requerido');
        } else if (!emailRegex.test(email.value)) {
            showError(email, 'Por favor ingresa un email válido');
            isValid = false;
            errors.push('Email no es válido');
        }
        
        // Validar ciudad
        if (!ciudad.value.trim()) {
            showError(ciudad, 'Por favor ingresa tu ciudad o municipio');
            isValid = false;
            errors.push('Ciudad/Municipio es requerido');
        }
        
        // Validar asunto
        if (!asunto.value) {
            showError(asunto, 'Por favor selecciona un asunto');
            isValid = false;
            errors.push('Asunto es requerido');
        }
        
        // Validar mensaje
        if (!mensaje.value.trim()) {
            showError(mensaje, 'Por favor escribe tu mensaje');
            isValid = false;
            errors.push('Mensaje es requerido');
        } else if (mensaje.value.trim().length < 10) {
            showError(mensaje, 'El mensaje debe tener al menos 10 caracteres');
            isValid = false;
            errors.push('Mensaje muy corto (mínimo 10 caracteres)');
        }
        
        if (!isValid) {
            showGlobalErrors(errors);
            return;
        }
        
        // Si es válido, enviar
        simulateFormSubmit();
    });
    
    function showError(input, message) {
        const formGroup = input.closest('.form-group');
        const error = document.createElement('div');
        error.className = 'error-message';
        error.style.cssText = `
            color: #E63946;
            font-size: 0.85rem;
            margin-top: 5px;
            animation: fadeIn 0.3s ease;
        `;
        error.textContent = message;
        
        formGroup.appendChild(error);
        input.style.borderColor = '#E63946';
    }
    
    function showGlobalErrors(errors) {
        errorContainer.innerHTML = `
            <strong><i class="fas fa-exclamation-triangle"></i> Errores encontrados:</strong>
            <ul style="margin: 10px 0 0 20px;">
                ${errors.map(error => `<li>${error}</li>`).join('')}
            </ul>
        `;
        errorContainer.style.display = 'block';
        
        // Scroll al error
        errorContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    
    function clearErrors() {
        document.querySelectorAll('.error-message').forEach(error => error.remove());
        document.querySelectorAll('.form-group input, .form-group select, .form-group textarea').forEach(input => {
            input.style.borderColor = '';
        });
        errorContainer.style.display = 'none';
    }
    
    function simulateFormSubmit() {
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        // Mostrar estado de carga
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
        submitBtn.disabled = true;
        
        // Simular delay de red
        setTimeout(() => {
            // Mostrar mensaje de éxito
            showSuccessMessage();
            
            // Resetear formulario
            contactForm.reset();
            
            // Restaurar botón
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 1500);
    }
    
    function showSuccessMessage() {
        const successMsg = document.createElement('div');
        successMsg.className = 'success-message';
        successMsg.style.cssText = `
            background: linear-gradient(135deg, #2A9D8F, #3A9B9B);
            color: white;
            padding: 20px;
            border-radius: 10px;
            text-align: center;
            margin-top: 20px;
            animation: fadeInUp 0.5s ease;
        `;
        successMsg.innerHTML = `
            <h4><i class="fas fa-check-circle"></i> ¡Mensaje enviado con éxito!</h4>
            <p>Gracias por contactarme. Te responderé en la mayor brevedad posible.</p>
        `;
        
        const formCard = contactForm.closest('.form-card');
        formCard.appendChild(successMsg);
        
        // Remover mensaje después de 5 segundos
        setTimeout(() => {
            successMsg.style.animation = 'fadeOutDown 0.5s ease';
            setTimeout(() => {
                successMsg.remove();
            }, 500);
        }, 5000);
    }
}

// ===== ANIMACIONES ADICIONALES - OPTIMIZADAS =====
function initAnimations() {
    // Contador animado para stats (si existen)
    const statNumbers = document.querySelectorAll('.stat-number');
    if (statNumbers.length) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const stat = entry.target;
                    const target = parseInt(stat.textContent);
                    const duration = 1500;
                    const step = target / (duration / 16);
                    let current = 0;
                    
                    const timer = setInterval(() => {
                        current += step;
                        if (current >= target) {
                            current = target;
                            clearInterval(timer);
                        }
                        stat.textContent = Math.floor(current) + (stat.textContent.includes('+') ? '+' : '');
                    }, 16);
                    
                    observer.unobserve(stat);
                }
            });
        }, { threshold: 0.5 });
        
        statNumbers.forEach(stat => observer.observe(stat));
    }
    
    // Efecto de aparición para cards optimizado
    const cards = document.querySelectorAll('.propuesta-card, .eje-card, .region-card, .metodo-card');
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 50);
                cardObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        cardObserver.observe(card);
    });
}

// ===== TEMA Y PREFERENCIAS - CORREGIDO =====
// ===== TEMA Y PREFERENCIAS - VERSIÓN CORREGIDA =====
function initTheme() {
    // 1. Verificar si ya existe el botón (evitar duplicados)
    let themeToggle = document.getElementById('themeToggle');
    
    if (!themeToggle) {
        // 2. Crear botón de tema
        themeToggle = document.createElement('button');
        themeToggle.id = 'themeToggle';
        themeToggle.setAttribute('aria-label', 'Cambiar tema claro/oscuro');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        
        // 3. Añadir estilos base
        themeToggle.style.cssText = `
            position: fixed;
            bottom: 110px;
            right: 30px;
            width: 55px;
            height: 55px;
            background: linear-gradient(135deg, var(--secondary-blue), #7a6aa3);
            color: var(--primary-yellow);
            border: 2px solid var(--primary-yellow);
            border-radius: 50%;
            cursor: pointer;
            z-index: 998;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.3rem;
            box-shadow: var(--shadow-lg);
            transition: all var(--transition-medium);
        `;
        
        // 4. Insertar en el DOM
        document.body.appendChild(themeToggle);
    }
    
    // 5. Aplicar tema inicial basado en localStorage o preferencia del sistema
    function applyInitialTheme() {
        const savedTheme = localStorage.getItem('theme');
        
        if (savedTheme === 'light') {
            enableLightTheme();
        } else {
            enableDarkTheme();
        }
    }
    
    // 6. Función para activar tema claro
    function enableLightTheme() {
        document.body.classList.add('light-theme');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        themeToggle.style.background = 'var(--primary-yellow)';
        themeToggle.style.color = 'var(--primary-dark)';
        themeToggle.style.borderColor = 'var(--primary-dark)';
        localStorage.setItem('theme', 'light');
    }
    
    // 7. Función para activar tema oscuro
    function enableDarkTheme() {
        document.body.classList.remove('light-theme');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        themeToggle.style.background = 'linear-gradient(135deg, var(--secondary-blue), #7a6aa3)';
        themeToggle.style.color = 'var(--primary-yellow)';
        themeToggle.style.borderColor = 'var(--primary-yellow)';
        localStorage.setItem('theme', 'dark');
    }
    
    // 8. Evento click para alternar tema
    themeToggle.addEventListener('click', function(e) {
        e.stopPropagation();
        
        if (document.body.classList.contains('light-theme')) {
            enableDarkTheme();
        } else {
            enableLightTheme();
        }
        
        // Añadir efecto visual de clic
        this.style.transform = 'scale(0.9)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
    });
    
    // 9. Efecto hover
    themeToggle.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1) rotate(15deg)';
    });
    
    themeToggle.addEventListener('mouseleave', function() {
        if (!this.style.transform.includes('scale(0.9)')) {
            this.style.transform = 'scale(1) rotate(0deg)';
        }
    });
    
    // 10. Aplicar tema inicial
    applyInitialTheme();
    
    // 11. Añadir estilos CSS para el tema claro
    addLightThemeStyles();
}

// ===== AÑADIR ESTILOS CSS PARA TEMA CLARO =====
function addLightThemeStyles() {
    // Verificar si los estilos ya existen
    if (document.getElementById('light-theme-styles')) return;
    
    const style = document.createElement('style');
    style.id = 'light-theme-styles';
    
    style.textContent = `
        /* ===== TEMA CLARO - ESTILOS COMPLETOS ===== */
        .light-theme {
            background-color: #f8f9fa !important;
            color: #333333 !important;
        }
        
        /* Header en tema claro */
        .light-theme #header {
            background: rgba(255, 255, 255, 0.98) !important;
            backdrop-filter: blur(15px);
            border-bottom: 3px solid var(--primary-yellow);
        }
        
        .light-theme #header.scrolled {
            background: rgba(255, 255, 255, 0.95) !important;
        }
        
        /* Texto en header */
        .light-theme .candidate-name,
        .light-theme .candidate-subtitle {
            color: var(--primary-dark) !important;
        }
        
        /* Secciones */
        .light-theme .section {
            background-color: #ffffff !important;
        }
        
        .light-theme .section-title {
            color: var(--primary-dark) !important;
        }
        
        .light-theme .section-subtitle {
            color: #666666 !important;
        }
        
        /* Cards */
        .light-theme .timeline-card,
        .light-theme .info-card,
        .light-theme .propuesta-card,
        .light-theme .eje-card,
        .light-theme .region-card,
        .light-theme .metodo-card,
        .light-theme .contacto-card,
        .light-theme .form-card,
        .light-theme .info-card-donacion,
        .light-theme .form-card-donacion {
            background: #ffffff !important;
            border: 2px solid #e9ecef !important;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08) !important;
            color: #333333 !important;
        }
        
        /* Texto en cards */
        .light-theme .timeline-card h3,
        .light-theme .info-card h3,
        .light-theme .propuesta-card h3,
        .light-theme .eje-card h3,
        .light-theme .region-card h4,
        .light-theme .contacto-card h3,
        .light-theme .form-card h3 {
            color: var(--primary-dark) !important;
        }
        
        .light-theme .timeline-card p,
        .light-theme .propuesta-card p,
        .light-theme .propuesta-desc,
        .light-theme .propuesta-beneficios li {
            color: #666666 !important;
        }
        
        /* Hero section */
        .light-theme .hero {
            background: linear-gradient(135deg, #f0f2f5, #ffffff) !important;
        }
        
        .light-theme .hero-title {
            color: var(--primary-dark) !important;
        }
        
        .light-theme .hero-subtitle {
            color: #666666 !important;
        }
        
        .light-theme .slogan-container {
            background: rgba(237, 115, 48, 0.1) !important;
            border-left: 4px solid var(--primary-yellow) !important;
        }
        
        .light-theme .slogan {
            color: #333333 !important;
        }
        
        /* Footer */
        .light-theme footer {
            background: linear-gradient(135deg, #ffffff, #f8f9fa) !important;
            border-top: 3px solid var(--primary-yellow);
            color: #333333 !important;
        }
        
        .light-theme .footer-col h4 {
            color: var(--primary-dark) !important;
        }
        
        .light-theme .footer-col li a {
            color: #666666 !important;
        }
        
        .light-theme .footer-col li a:hover {
            color: var(--primary-yellow) !important;
        }
        
        /* Formularios */
        .light-theme .form-group label {
            color: var(--primary-dark) !important;
        }
        
        .light-theme .form-group input,
        .light-theme .form-group select,
        .light-theme .form-group textarea {
            background: #ffffff !important;
            border: 2px solid #dee2e6 !important;
            color: #333333 !important;
        }
        
        .light-theme .form-group input:focus,
        .light-theme .form-group select:focus,
        .light-theme .form-group textarea:focus {
            border-color: var(--primary-yellow) !important;
            background: #ffffff !important;
        }
        
        /* Tags y badges */
        .light-theme .tag,
        .light-theme .value-tag,
        .light-theme .tech-tag-detallada {
            background: rgba(237, 115, 48, 0.1) !important;
            color: var(--primary-dark) !important;
            border: 1px solid rgba(237, 115, 48, 0.3) !important;
        }
        
        /* RhinoPolí */
        .light-theme .rhino-avatar-grande {
            background: linear-gradient(135deg, #ffffff, #f8f9fa) !important;
            border: 3px solid var(--primary-yellow) !important;
        }
        
        .light-theme .rhino-subtitle {
            color: var(--primary-dark) !important;
        }
        
        .light-theme .rhino-eslogan {
            background: rgba(237, 115, 48, 0.1) !important;
            color: #333333 !important;
        }
        
        /* Donaciones */
        .light-theme .metodos-pago {
            background: #ffffff !important;
            border: 2px solid rgba(237, 115, 48, 0.3) !important;
        }
        
        .light-theme .transparencia-info {
            background: rgba(85, 181, 177, 0.1) !important;
            border: 1px solid var(--accent-teal) !important;
        }
        
        /* Timeline */
        .light-theme .timeline::before {
            background: linear-gradient(to bottom, var(--primary-yellow), var(--accent-teal)) !important;
        }
        
        .light-theme .timeline-item::before {
            background: var(--primary-yellow) !important;
            border: 3px solid #ffffff !important;
            box-shadow: 0 0 0 3px var(--primary-yellow) !important;
        }
        
        .light-theme .timeline-year {
            background: var(--primary-yellow) !important;
            color: #ffffff !important;
        }
        
        /* Hover effects */
        .light-theme .propuesta-card:hover,
        .light-theme .eje-card:hover,
        .light-theme .metodo-card:hover {
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.12) !important;
            border-color: var(--primary-yellow) !important;
        }
    `;
    
    document.head.appendChild(style);
}

// ===== MANEJO DE ERRORES =====
window.addEventListener('error', function(e) {
    console.error('❌ Error en la aplicación:', e.error);
    
    // Solo mostrar mensaje de error para errores críticos
    if (e.error && e.error.toString().includes('NetworkError')) {
        showNetworkError();
    }
});

function showNetworkError() {
    // Evitar múltiples mensajes
    if (document.querySelector('.network-error')) return;
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'network-error';
    errorDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #E63946;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        z-index: 9999;
        animation: slideInRight 0.3s ease-out;
        max-width: 300px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    `;
    errorDiv.innerHTML = `
        <strong><i class="fas fa-wifi"></i> Error de conexión</strong>
        <p style="margin: 5px 0 0 0; font-size: 0.9rem;">Verifica tu conexión a internet</p>
    `;
    
    document.body.appendChild(errorDiv);
    
    // Auto-eliminar después de 5 segundos
    setTimeout(() => {
        errorDiv.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            errorDiv.remove();
        }, 300);
    }, 5000);
}

// ===== OPTIMIZACIONES DE PERFORMANCE =====
// Debounce para eventos de scroll y resize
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

// Optimizar imágenes lazy loading
function initLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        }, { rootMargin: '50px' });
        
        document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
    }
}

// ===== INICIALIZACIÓN FINAL =====
window.addEventListener('load', function() {
    console.log('🚀 Aplicación completamente cargada');
    
    // Inicializar lazy loading
    initLazyLoading();
    
    // Añadir estilos de animaciones
    if (!document.querySelector('#animation-styles')) {
        const style = document.createElement('style');
        style.id = 'animation-styles';
        style.textContent = `
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            
            @keyframes fadeInUp {
                from {
                    transform: translateY(20px);
                    opacity: 0;
                }
                to {
                    transform: translateY(0);
                    opacity: 1;
                }
            }
            
            @keyframes fadeOutDown {
                from {
                    transform: translateY(0);
                    opacity: 1;
                }
                to {
                    transform: translateY(20px);
                    opacity: 0;
                }
            }
            
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            @keyframes slideOutRight {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
});

// ===== UTILIDADES GLOBALES =====
// Función para formatear números con separadores
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// Función para copiar al portapapeles
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        // Mostrar notificación de éxito
        const notification = document.createElement('div');
        notification.textContent = 'Copiado al portapapeles';
        notification.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: var(--accent-green);
            color: white;
            padding: 10px 15px;
            border-radius: 5px;
            z-index: 10000;
            animation: fadeInUp 0.3s ease;
        `;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 2000);
    });
}