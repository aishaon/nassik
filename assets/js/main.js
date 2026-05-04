document.addEventListener('DOMContentLoaded', function() {
    initLanguageToggle();
    initCartSidebar();
    initMobileMenu();
    initScrollEffects();
    initFaqToggle();
});

let currentLang = document.documentElement.lang || 'en';

function initLanguageToggle() {
    const toggleBtn = document.getElementById('langToggle');
    if (toggleBtn) {
        updateToggleButton(toggleBtn);
        toggleBtn.addEventListener('click', function() {
            currentLang = currentLang === 'bn' ? 'en' : 'bn';
            document.documentElement.lang = currentLang;
            updateToggleButton(this);
            updateAllContent();
        });
    }
    updateAllContent();
}

function updateToggleButton(btn) {
    btn.textContent = currentLang === 'en' ? 'বাংলা' : 'EN';
}

function updateAllContent() {
    document.querySelectorAll('[data-bn][data-en]').forEach(el => {
        el.textContent = el.getAttribute('data-' + currentLang);
    });

    document.querySelectorAll('[data-bn-alt][data-en-alt]').forEach(el => {
        el.placeholder = el.getAttribute('data-' + currentLang + '-alt');
    });

    document.querySelectorAll('[data-bn-title][data-en-title]').forEach(el => {
        el.title = el.getAttribute('data-' + currentLang + '-title');
    });
}

function initCartSidebar() {
    const cartBtn = document.getElementById('cartBtn');
    const cartClose = document.getElementById('cartClose');
    const cartSidebar = document.getElementById('cartSidebar');

    if (cartBtn && cartSidebar) {
        cartBtn.addEventListener('click', (e) => {
            e.preventDefault();
            cartSidebar.classList.remove('translate-x-full');
            cartSidebar.classList.add('translate-x-0');
        });
    }

    if (cartClose && cartSidebar) {
        cartClose.addEventListener('click', () => {
            cartSidebar.classList.add('translate-x-full');
            cartSidebar.classList.remove('translate-x-0');
        });
    }

    document.querySelectorAll('.addToCart').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const card = this.closest('.product-card');
            if (card) {
                const name = card.querySelector('.product-name, h3')?.textContent || 'Product';
                const price = card.querySelector('.product-price, .text-green-600.font-bold')?.textContent || '৳0';
                addToCart(name, price);
            }
        });
    });
}

function addToCart(name, price) {
    const cartItems = document.getElementById('cartItems');
    const emptyMsg = cartItems?.querySelector('p');
    
    if (emptyMsg) emptyMsg.style.display = 'none';

    const item = document.createElement('div');
    item.className = 'flex justify-between items-center p-3 border-b border-gray-100';
    item.innerHTML = `
        <div>
            <p class="font-medium text-sm">${name}</p>
            <p class="text-green-600 text-sm">${price}</p>
        </div>
        <button class="remove-item text-red-500 hover:text-red-700 text-sm">
            <i class="fas fa-times"></i>
        </button>
    `;

    item.querySelector('.remove-item').addEventListener('click', function() {
        item.remove();
        updateCartCount();
        if (document.querySelectorAll('#cartItems > div').length === 0) {
            if (emptyMsg) emptyMsg.style.display = 'block';
        }
    });

    cartItems?.appendChild(item);
    updateCartCount();

    const cartSidebar = document.getElementById('cartSidebar');
    if (cartSidebar) {
        cartSidebar.classList.remove('translate-x-full');
        cartSidebar.classList.add('translate-x-0');
    }
}

function updateCartCount() {
    const countEl = document.getElementById('cartCount');
    const items = document.querySelectorAll('#cartItems > div');
    if (countEl) countEl.textContent = items.length;
}

function initMobileMenu() {
    const menuBtn = document.getElementById('mobileMenuBtn');
    const menuClose = document.getElementById('mobileMenuClose');
    const mobileMenu = document.getElementById('mobileMenu');

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.remove('hidden');
        });
    }

    if (menuClose && mobileMenu) {
        menuClose.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    }
}

function initScrollEffects() {
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('shadow-lg');
            } else {
                navbar.classList.remove('shadow-lg');
            }
        });
    }

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

function initFaqToggle() {
    document.querySelectorAll('.faq-toggle').forEach(btn => {
        btn.addEventListener('click', function() {
            const content = this.nextElementSibling;
            const icon = this.querySelector('.fa-chevron-down, .fa-plus, .fa-minus');
            if (content) content.classList.toggle('hidden');
            if (icon) {
                icon.classList.toggle('fa-chevron-down');
                icon.classList.toggle('fa-chevron-up');
            }
        });
    });
}

document.querySelectorAll('.category-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const category = this.dataset.category;
        document.querySelectorAll('.category-btn').forEach(b => {
            b.classList.remove('bg-green-600', 'text-white');
            b.classList.add('hover:bg-gray-100', 'text-gray-700');
        });
        this.classList.add('bg-green-600', 'text-white');
        this.classList.remove('hover:bg-gray-100', 'text-gray-700');

        document.querySelectorAll('.product-card').forEach(card => {
            if (category === 'all' || card.dataset.category === category) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

document.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const input = this.parentElement.querySelector('.qty-input, input[type="text"]');
        if (!input) return;
        let val = parseInt(input.value) || 1;
        if (this.textContent.trim() === '+') val++;
        else if (val > 1) val--;
        input.value = val;
    });
});

document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const target = this.dataset.tab;
        document.querySelectorAll('.tab-btn').forEach(t => {
            t.classList.remove('border-b-2', 'border-green-600', 'text-green-600');
            t.classList.add('text-gray-500');
        });
        this.classList.add('border-b-2', 'border-green-600', 'text-green-600');
        this.classList.remove('text-gray-500');
        
        document.querySelectorAll('.tab-content').forEach(c => c.classList.add('hidden'));
        const tabContent = document.getElementById(target);
        if (tabContent) tabContent.classList.remove('hidden');
    });
});

document.querySelectorAll('.wishlist-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        this.classList.toggle('active');
        const icon = this.querySelector('i');
        if (icon) {
            icon.classList.toggle('far');
            icon.classList.toggle('fas');
            icon.classList.toggle('text-red-500');
        }
    });
});