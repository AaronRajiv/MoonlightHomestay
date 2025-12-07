// FUNCTION TO SWITCH PAGES
function showPage(pageId) {
    // 1. Hide all pages
    const pages = document.querySelectorAll('.page-section');
    pages.forEach(page => {
        page.classList.add('hidden');
        page.classList.remove('block');
    });

    // 2. Show the selected page
    const activePage = document.getElementById(pageId);
    if (activePage) {
        activePage.classList.remove('hidden');
        activePage.classList.add('block');
        // Re-trigger animation
        activePage.classList.remove('animate-fade-in');
        void activePage.offsetWidth; // Trigger reflow
        activePage.classList.add('animate-fade-in');
    }

    // 3. Update the Navigation Line
    const links = document.querySelectorAll('.nav-link');
    links.forEach(link => {
        link.classList.remove('text-primary', 'font-bold');
        link.querySelector('span').classList.remove('w-full');
        link.querySelector('span').classList.add('w-0');
    });
    
    const activeLink = document.getElementById('link-' + pageId);
    if(activeLink) {
        activeLink.classList.add('text-primary', 'font-bold');
        activeLink.querySelector('span').classList.remove('w-0');
        activeLink.querySelector('span').classList.add('w-full');
    }

    // 4. Scroll to top instantly
    window.scrollTo(0, 0);

    // 5. Close mobile menu if open
    const navMenu = document.getElementById('mobile-menu-overlay');
    if(!navMenu.classList.contains('hidden')) {
        navMenu.classList.add('hidden');
        navMenu.classList.remove('flex');
    }
}

// TOGGLE MOBILE MENU
function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu-overlay');
    if (menu.classList.contains('hidden')) {
        menu.classList.remove('hidden');
        menu.classList.add('flex');
    } else {
        menu.classList.add('hidden');
        menu.classList.remove('flex');
    }
}

// WHATSAPP FUNCTION
function openWhatsapp(room = '') {
    const phone = "919876543210";
    let text = "Hi, I am interested in booking a stay.";
    if (room) {
        text = `Hi, I am interested in checking availability for the *${room}*.`;
    }
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank');
}

// --- LIGHTBOX (PHOTO ZOOM) FUNCTIONALITY ---
function setupLightbox() {
    // 1. Create the Modal HTML dynamically
    if (!document.getElementById('lightbox-modal')) {
        const modal = document.createElement('div');
        modal.id = 'lightbox-modal';
        // Tailwind classes for a fixed, full-screen, semi-transparent black overlay
        modal.className = 'fixed inset-0 z-[60] flex items-center justify-center bg-black/90 opacity-0 pointer-events-none transition-opacity duration-300';
        modal.innerHTML = `
            <div class="relative max-w-5xl w-full p-4 flex justify-center">
                <img id="lightbox-img" src="" alt="Full View" class="max-h-[85vh] max-w-full object-contain rounded-lg shadow-2xl transform scale-95 transition-transform duration-300">
                <button onclick="closeLightbox()" class="absolute -top-10 right-4 text-white text-4xl hover:text-accent transition">&times;</button>
            </div>
        `;
        document.body.appendChild(modal);
        
        // Close when clicking outside the image
        modal.addEventListener('click', (e) => {
            if (e.target === modal || e.target.closest('.max-w-5xl') === null) {
                closeLightbox();
            }
        });
        
        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeLightbox();
        });
    }

    // 2. Add click events to all images inside .gallery-container
    // Note: I added the class 'gallery-container' to the photo grids in HTML
    const images = document.querySelectorAll('.gallery-container img');
    images.forEach(img => {
        img.addEventListener('click', () => {
            openLightbox(img.src);
        });
    });
}

function openLightbox(src) {
    const modal = document.getElementById('lightbox-modal');
    const img = document.getElementById('lightbox-img');
    
    img.src = src;
    
    // Show modal
    modal.classList.remove('opacity-0', 'pointer-events-none');
    modal.classList.add('opacity-100', 'pointer-events-auto');
    
    // Zoom in animation
    setTimeout(() => {
        img.classList.remove('scale-95');
        img.classList.add('scale-100');
    }, 10);
}

function closeLightbox() {
    const modal = document.getElementById('lightbox-modal');
    const img = document.getElementById('lightbox-img');
    
    // Hide modal
    modal.classList.remove('opacity-100', 'pointer-events-auto');
    modal.classList.add('opacity-0', 'pointer-events-none');
    
    // Zoom out animation
    img.classList.remove('scale-100');
    img.classList.add('scale-95');
}

// Initialize Lightbox when the page loads
document.addEventListener('DOMContentLoaded', () => {
    setupLightbox();
});