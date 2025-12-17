// ==============================================
// proyectos.js
// JAVASCRIPT ESPECÍFICO PARA PROYECTOS.HTML
// ==============================================

// INICIALIZAR CUANDO EL DOCUMENTO ESTÉ LISTO
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 proyectos.js - Iniciando página de proyectos...');
    
    // 1. ACTUALIZAR AÑO EN FOOTER
    updateYear();
    
    // 2. ANIMAR BARRAS DE PROGRESO
    animateProgressBars();
    
    // 3. AGREGAR EFECTOS A LAS TARJETAS
    setupProjectCards();
    
    // 4. CONFIGURAR FILTROS (si los agregas después)
    setupFilters();
    
    // 5. CONFIGURAR MENÚ MÓVIL (usando funciones de script.js)
    setupMobileMenu();
    
    console.log('✅ proyectos.js - Configuración completada');
});

// 1. ACTUALIZAR AÑO EN FOOTER
function updateYear() {
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// 2. ANIMAR BARRAS DE PROGRESO
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress-fill');
    
    if (progressBars.length === 0) return;
    
    // Observar cuando las barras sean visibles
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.style.width;
                
                // Resetear a 0 para animación
                entry.target.style.width = '0%';
                
                // Animar al ancho real después de un pequeño delay
                setTimeout(() => {
                    entry.target.style.width = width;
                    entry.target.style.transition = 'width 1.5s cubic-bezier(0.4, 0, 0.2, 1)';
                }, 300);
                
                // Dejar de observar
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Observar cada barra
    progressBars.forEach(bar => observer.observe(bar));
}

// 3. EFECTOS EN TARJETAS DE PROYECTOS
function setupProjectCards() {
    const projectCards = document.querySelectorAll('.project-item');
    
    if (projectCards.length === 0) return;
    
    // Animación de entrada
    projectCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        
        // Delay escalonado
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 200);
    });
    
    // Efecto hover mejorado
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-12px)';
            this.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 8px 25px rgba(0,0,0,0.08)';
        });
    });
}

// 4. CONFIGURAR FILTROS (si decides agregarlos después)
function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectItems = document.querySelectorAll('.project-item');
    
    if (filterButtons.length === 0 || projectItems.length === 0) return;
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Quitar clase active de todos
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Agregar active al clickeado
            this.classList.add('active');
            
            // Obtener filtro
            const filter = this.getAttribute('data-filter');
            
            // Aplicar filtro
            filterProjects(filter, projectItems);
            
            // Mostrar notificación
            showNotification(`Mostrando: ${this.textContent.trim()}`, 'info');
        });
    });
}

function filterProjects(filter, projects) {
    projects.forEach(project => {
        const category = project.getAttribute('data-category');
        
        if (filter === 'all' || filter === category) {
            // Mostrar con animación
            project.style.display = 'block';
            setTimeout(() => {
                project.style.opacity = '1';
                project.style.transform = 'translateY(0)';
            }, 100);
        } else {
            // Ocultar con animación
            project.style.opacity = '0';
            project.style.transform = 'translateY(20px)';
            setTimeout(() => {
                project.style.display = 'none';
            }, 300);
        }
    });
}

// 5. CONFIGURAR MENÚ MÓVIL (compatible con script.js)
function setupMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.getElementById('mainNav');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (!menuToggle || !mainNav) return;
    
    // Toggle menú
    menuToggle.addEventListener('click', function() {
        this.classList.toggle('active');
        mainNav.classList.toggle('active');
        document.body.style.overflow = mainNav.classList.contains('active') ? 'hidden' : '';
    });
    
    // Cerrar menú al hacer clic en enlace
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                menuToggle.classList.remove('active');
                mainNav.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });
}

// FUNCIÓN DE NOTIFICACIONES
function showNotification(message, type = 'info') {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = 'project-notification';
    
    // Icono según tipo
    let icon = 'ℹ️';
    let color = '#3498db';
    
    if (type === 'success') {
        icon = '✅';
        color = '#2ecc71';
    } else if (type === 'error') {
        icon = '❌';
        color = '#e74c3c';
    }
    
    notification.innerHTML = `
        <span class="notification-icon">${icon}</span>
        <span class="notification-text">${message}</span>
        <button class="notification-close">&times;</button>
    `;
    
    // Estilos
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${color};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 8px 25px rgba(0,0,0,0.2);
        display: flex;
        align-items: center;
        gap: 1rem;
        z-index: 9999;
        animation: slideInRight 0.4s ease;
        max-width: 400px;
    `;
    
    // Agregar al DOM
    document.body.appendChild(notification);
    
    // Botón cerrar
    notification.querySelector('.notification-close').addEventListener('click', function() {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    });
    
    // Auto-remover después de 4 segundos
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }
    }, 4000);
    
    // Agregar animaciones CSS si no existen
    addNotificationAnimations();
}

function addNotificationAnimations() {
    if (!document.getElementById('notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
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
}

// SCROLL SUAVE PARA ENLACES INTERNOS
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        // Solo para enlaces internos
        if (href !== '#' && href.startsWith('#')) {
            e.preventDefault();
            
            const targetId = href;
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerHeight = document.getElementById('main-header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// DETECTAR ERRORES DE IMÁGENES
document.querySelectorAll('.project-image img').forEach(img => {
    img.addEventListener('error', function() {
        // Reemplazar imagen rota con un placeholder
        this.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="250" viewBox="0 0 400 250"><rect width="400" height="250" fill="%232c3e50"/><text x="200" y="125" font-family="Arial" font-size="20" fill="white" text-anchor="middle" dominant-baseline="middle">Imagen del proyecto</text></svg>';
        console.warn(`⚠️ Imagen no encontrada: ${this.alt}`);
    });
});