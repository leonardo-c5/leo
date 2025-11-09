/**
 * main.js (versión optimizada)
 * Funciones activas:
 *  - Scroll suave
 *  - Manejo de modales
 *  - Menú móvil
 */

const smoothScroll = {
    init: () => {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
        });
    }
};

const modalHandler = {
    open: (modalSelector) => {
        const modal = document.querySelector(modalSelector);
        if (modal) modal.style.display = 'flex';
    },
    close: (modal) => {
        if (modal) modal.style.display = 'none';
    }
};

const eventDelegator = {
    handleGlobalClick: (event) => {
        const target = event.target;

        // --- Cerrar modal al hacer clic fuera o en botón de cierre ---
        const modal = target.closest('.modal');
        const isModalCloseBtn = target.closest('[data-modal-close]');
        if (modal && (target === modal || isModalCloseBtn)) {
            modalHandler.close(modal);
            return;
        }

        // --- Abrir imágenes de galería en modal (si aún existe) ---
        const galleryItem = target.closest('.gallery-item');
        if (galleryItem) {
            const img = galleryItem.querySelector('img');
            const galleryModal = document.getElementById('galleryModal');
            if (galleryModal && img) {
                document.getElementById('modalImage').src = img.src;
                document.getElementById('modalImage').alt = img.alt;
                modalHandler.open(`#${galleryModal.id}`);
            }
            return;
        }

        // --- Menú móvil ---
        const mobileMenuButton = target.closest('button.md\\:hidden');
        if (mobileMenuButton) {
            const menu = document.getElementById('mobile-menu');
            if (menu) {
                menu.classList.toggle('hidden');
                menu.classList.toggle('flex');
            }
            return;
        }
    }
};

// --- Inicialización global ---
document.addEventListener('DOMContentLoaded', () => {
    smoothScroll.init();
    document.addEventListener('click', eventDelegator.handleGlobalClick);
});
