// ===== SISTEMA DE DONACIONES =====
document.addEventListener('DOMContentLoaded', function() {
    initDonaciones();
});

function initDonaciones() {
    const formDonacion = document.getElementById('formDonacion');
    const montoInput = document.getElementById('montoDonacion');
    const montoBtns = document.querySelectorAll('.monto-btn');
    
    if (!formDonacion) return;
    
    // Botones de monto rápido
    montoBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remover clase active de todos
            montoBtns.forEach(b => b.classList.remove('active'));
            
            // Agregar active al clickeado
            this.classList.add('active');
            
            // Si no es "Otro monto", establecer valor
            if (!this.classList.contains('personalizado')) {
                const monto = this.dataset.monto;
                montoInput.value = monto;
                formatCurrencyInput(montoInput);
            } else {
                montoInput.value = '';
                montoInput.focus();
            }
        });
    });
    
    // Formatear input de monto
    montoInput.addEventListener('input', function() {
        formatCurrencyInput(this);
        
        // Actualizar botones
        const currentValue = parseInt(this.value.replace(/\D/g, '') || 0);
        montoBtns.forEach(btn => {
            if (!btn.classList.contains('personalizado')) {
                const btnMonto = parseInt(btn.dataset.monto);
                btn.classList.toggle('active', btnMonto === currentValue);
            }
        });
    });
    
    // Validar formulario
    formDonacion.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateDonacionForm()) {
            processDonacion();
        }
    });
    
    // Formatear como moneda
    function formatCurrencyInput(input) {
        let value = input.value.replace(/\D/g, '');
        
        if (value) {
            value = parseInt(value).toLocaleString('es-CO');
            input.value = value;
        }
    }
    
    // Validar formulario
    function validateDonacionForm() {
        let isValid = true;
        const errors = [];
        
        // Validar monto mínimo
        const montoValue = parseInt(montoInput.value.replace(/\D/g, '') || 0);
        if (montoValue < 10000) {
            errors.push('El monto mínimo de donación es $10.000 COP');
            isValid = false;
        }
        
        // Validar cédula
        const cedula = document.getElementById('cedulaDonante').value;
        if (!/^\d{6,10}$/.test(cedula)) {
            errors.push('La cédula debe contener entre 6 y 10 dígitos');
            isValid = false;
        }
        
        // Validar email
        const email = document.getElementById('emailDonante').value;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            errors.push('Por favor ingresa un email válido');
            isValid = false;
        }
        
        // Mostrar errores si hay
        if (errors.length > 0) {
            showDonacionErrors(errors);
        }
        
        return isValid;
    }
    
    // Mostrar errores
    function showDonacionErrors(errors) {
        // Remover errores previos
        document.querySelectorAll('.error-donacion').forEach(el => el.remove());
        
        errors.forEach(error => {
            const errorDiv = document.createElement('div');
            errorDiv.className = 'error-donacion';
            errorDiv.style.cssText = `
                background: rgba(230, 57, 70, 0.1);
                color: #E63946;
                padding: 10px 15px;
                border-radius: 8px;
                margin: 10px 0;
                border: 1px solid rgba(230, 57, 70, 0.3);
                animation: slideInDown 0.3s ease-out;
            `;
            errorDiv.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${error}`;
            formDonacion.prepend(errorDiv);
        });
        
        // Agregar animación si no existe
        if (!document.querySelector('#slideInDown')) {
            const style = document.createElement('style');
            style.id = 'slideInDown';
            style.textContent = `
                @keyframes slideInDown {
                    from {
                        transform: translateY(-10px);
                        opacity: 0;
                    }
                    to {
                        transform: translateY(0);
                        opacity: 1;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    // Procesar donación
    function processDonacion() {
        const submitBtn = formDonacion.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        // Mostrar estado de carga
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Procesando...';
        submitBtn.disabled = true;
        
        // Simular procesamiento (en producción sería conexión real)
        setTimeout(() => {
            // Mostrar mensaje de éxito
            showDonacionSuccess();
            
            // Resetear formulario
            formDonacion.reset();
            montoBtns.forEach(btn => btn.classList.remove('active'));
            
            // Restaurar botón
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 2000);
    }
    
    // Mostrar éxito
    function showDonacionSuccess() {
        const monto = montoInput.value || '0';
        const metodo = document.getElementById('metodoPago').value;
        
        const successMsg = document.createElement('div');
        successMsg.className = 'success-donacion';
        successMsg.style.cssText = `
            background: linear-gradient(135deg, rgba(42, 157, 143, 0.9), rgba(58, 155, 155, 0.9));
            color: white;
            padding: 25px;
            border-radius: 15px;
            text-align: center;
            margin: 20px 0;
            border: 2px solid var(--accent-teal);
            animation: slideInUp 0.5s ease-out;
            box-shadow: var(--shadow-lg);
        `;
        
        let instrucciones = '';
        if (metodo === 'transferencia') {
            instrucciones = `
                <div class="instrucciones-transferencia" style="background: rgba(255,255,255,0.1); padding: 15px; border-radius: 8px; margin: 15px 0;">
                    <h5><i class="fas fa-university"></i> Instrucciones para transferencia:</h5>
                    <p>1. Realiza la transferencia a la cuenta Bancolombia 123-456789-00</p>
                    <p>2. Envía el comprobante a wilcoabocc83124@yahoo.es</p>
                    <p>3. Te enviaremos un certificado de donación en 24 horas</p>
                </div>
            `;
        }
        
        successMsg.innerHTML = `
            <div style="font-size: 3rem; margin-bottom: 15px; color: var(--primary-yellow);">
                <i class="fas fa-heart-circle-check"></i>
            </div>
            <h4 style="color: var(--primary-yellow); margin-bottom: 10px;">¡Donación Exitosa!</h4>
            <p style="margin-bottom: 10px;">Gracias por tu contribución de <strong>$${monto} COP</strong></p>
            <p style="margin-bottom: 15px;">Tu apoyo es fundamental para construir una Colombia mejor.</p>
            ${instrucciones}
            <p><small><i class="fas fa-envelope"></i> Enviaremos un recibo a tu correo electrónico</small></p>
        `;
        
        formDonacion.parentNode.insertBefore(successMsg, formDonacion.nextSibling);
        
        // Remover mensaje después de 8 segundos
        setTimeout(() => {
            successMsg.style.animation = 'slideOutDown 0.5s ease-out';
            setTimeout(() => {
                successMsg.remove();
            }, 500);
        }, 8000);
    }
}