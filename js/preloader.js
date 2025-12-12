// Preloader personalizado
class Preloader {
    constructor() {
        this.preloader = document.querySelector('.preloader');
        this.rhinoLoader = document.querySelector('.rhino-loader');
        this.minimumTime = 1500; // Tiempo mínimo de carga
        this.startTime = Date.now();
    }
    
    init() {
        if (!this.preloader) return;
        
        // Asegurar que el preloader esté visible inicialmente
        this.preloader.style.display = 'flex';
        this.preloader.style.opacity = '1';
        
        // Iniciar animación del rinoceronte
        this.startRhinoAnimation();
        
        // Esperar a que todo cargue
        window.addEventListener('load', () => {
            this.handleLoadComplete();
        });
        
        // Timeout de seguridad
        setTimeout(() => {
            this.hide();
        }, 5000);
    }
    
    startRhinoAnimation() {
        if (!this.rhinoLoader) return;
        
        // Animación del cuerpo del rinoceronte
        const rhinoBody = this.rhinoLoader.querySelector('.rhino-body');
        if (rhinoBody) {
            rhinoBody.style.animation = 'breathe 2s ease-in-out infinite';
        }
        
        // Animación del cuerno
        const rhinoHorn = this.rhinoLoader.querySelector('.rhino-horn');
        if (rhinoHorn) {
            rhinoHorn.style.animation = 'glow 1.5s ease-in-out infinite';
        }
        
        // Añadir estilos de animación
        this.addAnimationStyles();
    }
    
    addAnimationStyles() {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes breathe {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.05); }
            }
            
            @keyframes glow {
                0%, 100% { 
                    transform: scale(1);
                    filter: brightness(1);
                }
                50% { 
                    transform: scale(1.1);
                    filter: brightness(1.5);
                }
            }
            
            .preloader {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: var(--primary-dark);
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 9999;
                transition: opacity 0.5s ease;
            }
            
            .rhino-loader {
                text-align: center;
            }
            
            .rhino-body {
                width: 100px;
                height: 60px;
                background: var(--primary-yellow);
                border-radius: 50%;
                margin: 0 auto 20px;
                position: relative;
            }
            
            .rhino-horn {
                width: 20px;
                height: 30px;
                background: linear-gradient(to top, #FF9800, #FFC857);
                border-radius: 50%;
                position: absolute;
                top: -15px;
                left: 50%;
                transform: translateX(-50%);
            }
        `;
        document.head.appendChild(style);
    }
    
    handleLoadComplete() {
        const elapsedTime = Date.now() - this.startTime;
        const remainingTime = Math.max(0, this.minimumTime - elapsedTime);
        
        setTimeout(() => {
            this.hide();
        }, remainingTime);
    }
    
    hide() {
        if (!this.preloader) return;
        
        // Animación de desvanecimiento
        this.preloader.style.opacity = '0';
        
        setTimeout(() => {
            this.preloader.style.display = 'none';
            
            // Iniciar animaciones del sitio
            this.startSiteAnimations();
        }, 500);
    }
    
    startSiteAnimations() {
        // Iniciar partículas
        if (typeof initParticles === 'function') {
            initParticles();
        }
        
        // Iniciar animaciones de scroll
        if (typeof initScrollEffects === 'function') {
            initScrollEffects();
        }
        
        // Mostrar mensaje de bienvenida
        setTimeout(() => {
            if (window.RhinoPoli && typeof window.RhinoPoli.showMessage === 'function') {
                window.RhinoPoli.showMessage("¡Bienvenido a la campaña de Wilson Collazos!", 3000);
            }
        }, 1000);
    }
}

// Inicializar preloader cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    const preloader = new Preloader();
    preloader.init();
});