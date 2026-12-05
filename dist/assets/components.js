// Компонент: src\components\ProductCard.vue
(function() { 
const props = {
    name: { type: String, default: 'Распылитель форсунки АЗПИ-123' },
    article: { type: String, default: 'NS01-10812' },
    price: { type: String, default: 'от 14 484 ₽' },
    stock: { type: String, default: '124' },
    oem1: { type: String, default: 'Bosch: 0 445 110 123' },
    oem2: { type: String, default: 'Denso: 095000-1230' },
    analog: { type: String, default: 'АЗПИ-123' },
    description: { type: String, default: 'Высокоточный элемент топливной системы, обеспечивающий оптимальный расход топлива' }
};

document.querySelectorAll('.product_card').forEach(card => {
    const quickBuyBtn = card.querySelector('button:last-child');
    if (!quickBuyBtn) return;

    const nameEl = card.querySelector('h3');
    const articleEl = card.querySelector('[data-article]');
    const priceEl = card.querySelector('span.price');
    const imgEl = card.querySelector('div.preview img');

    quickBuyBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        window.dispatchEvent(new CustomEvent('openQuickBuy', {
            detail: {
                name: nameEl?.textContent?.trim() || '',
                article: articleEl?.dataset.article || '',
                price: priceEl?.textContent?.trim() || '',
                img: imgEl?.src || ''
            }
        }));
    });
});

// Избранное и сравнение: клик включает/выключает активное состояние
document.querySelectorAll('.product_card .controls > div').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        btn.classList.toggle('active');
    });
});
 })();

// Компонент: src\components\ProductSwiper.vue
(function() { 
document.querySelectorAll('section.products').forEach(section => {
    const swiperEl = section.querySelector('div.slider div.swiper');
    const navPrev = swiperEl?.closest('div.container').querySelector('div.header div.swiper-navigation div.arrow:first-child');
    const navNext = swiperEl?.closest('div.container').querySelector('div.header div.swiper-navigation div.arrow:last-child');
    const scrollbarEl = swiperEl?.closest('div.container').querySelector('.swiper-scrollbar-custom');

    if (!swiperEl) return;

    new Swiper(swiperEl, {
        slidesPerView: 4,
        spaceBetween: 20,
        navigation: {
            prevEl: navPrev,
            nextEl: navNext
        },
        scrollbar: {
            el: scrollbarEl,
            draggable: true,
        },
        breakpoints: {
            0: {
                slidesPerView: 2,
                spaceBetween: 15
            },
            640: {
                slidesPerView: 2,
                spaceBetween: 15
            },
            960: {
                slidesPerView: 3,
                spaceBetween: 15
            },
            1280: {
                slidesPerView: 4,
                spaceBetween: 20
            }
        }
    });
});
 })();

// Компонент: src\components\modals\KpModal.vue
(function() { 
window.addEventListener('openKpModal', () => {
    const modal = document.querySelector('.kpModal');
    const overlay = modal?.parentElement;
    if (!modal || !overlay) return;
    modal.classList.add('visible');
    overlay.classList.add('visible');
    document.documentElement.style.overflow = 'hidden';
});
 })();

// Компонент: src\components\modals\ReviewModal.vue
(function() { 
let selectedRating = 0;

window.addEventListener('openReview', (e) => {
    const modal = document.querySelector('.reviewModal');
    const overlay = modal?.parentElement;
    if (!modal || !overlay) return;

    const data = e.detail;
    if (data?.name) {
        const productEl = modal.querySelector('span.reviewProduct');
        if (productEl) productEl.textContent = data.name;
    }

    selectedRating = 0;
    const stars = modal.querySelectorAll('.star');
    stars.forEach(s => s.classList.remove('active', 'hover'));

    modal.classList.add('visible');
    overlay.classList.add('visible');
    document.documentElement.style.overflow = 'hidden';
});

const stars = document.querySelectorAll('.reviewModal .star');
stars.forEach((star, index) => {
    star.addEventListener('click', () => {
        selectedRating = index + 1;
        stars.forEach((s, i) => {
            s.classList.toggle('active', i < selectedRating);
        });
    });

    star.addEventListener('mouseenter', () => {
        stars.forEach((s, i) => {
            s.classList.toggle('hover', i <= index);
        });
    });

    star.addEventListener('mouseleave', () => {
        stars.forEach(s => s.classList.remove('hover'));
    });
});

const uploadArea = document.querySelector('.reviewModal .uploadArea');
const uploadInput = document.querySelector('.reviewModal .uploadInput');

uploadArea?.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('dragover');
});

uploadArea?.addEventListener('dragleave', () => {
    uploadArea.classList.remove('dragover');
});

uploadArea?.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
    if (e.dataTransfer?.files?.length) {
        uploadArea.classList.add('hasFile');
    }
});

uploadInput?.addEventListener('change', () => {
    if (uploadInput.files?.length) {
        uploadArea.classList.add('hasFile');
    }
});
 })();

// Компонент: src\components\modals\QuickBuyModal.vue
(function() { 
window.addEventListener('openQuickBuy', (e) => {
    const modal = document.querySelector('.quickBuyModal');
    const overlay = modal?.parentElement;
    if (!modal || !overlay) return;

    const data = e.detail;
    if (data) {
        const nameEl = modal.querySelector('span.productName');
        const articleEl = modal.querySelector('span.articleText');
        const priceEl = modal.querySelector('span.productPrice');
        const imgEl = modal.querySelector('img.productImg');
        const articleIcon = modal.querySelector('.articleIcon');
        if (nameEl) nameEl.textContent = data.name || '';
        if (articleEl) articleEl.textContent = data.article || '';
        if (priceEl) priceEl.textContent = data.price || '';
        if (imgEl) imgEl.src = data.img || '';
        if (articleIcon) articleIcon.dataset.article = data.article || '';
    }

    modal.classList.add('visible');
    overlay.classList.add('visible');
    document.documentElement.style.overflow = 'hidden';
});
 })();

// Компонент: src\components\Modal.vue
(function() { 
const allModals = document.querySelectorAll('.kpModal, .quickBuyModal, .reviewModal');

allModals.forEach(modal => {
    const overlay = modal.parentElement;
    const closeBtn = modal.querySelector('button.close');
    const backBtn = modal.querySelector('button.back');
    const form = modal.querySelector('form');

    function closeModal() {
        modal.classList.remove('visible', 'success');
        overlay.classList.remove('visible');
        document.documentElement.style.overflow = '';
        if (form) form.reset();
    }

    closeBtn?.addEventListener('click', closeModal);
    backBtn?.addEventListener('click', closeModal);

    overlay?.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('visible')) {
            closeModal();
        }
    });

    const submitBtn = modal.querySelector('button.submit');
    submitBtn?.addEventListener('click', (e) => {
        e.preventDefault();
        if (form && !form.checkValidity()) {
            form.reportValidity();
            return;
        }
        modal.classList.add('success');
    });
});


 })();

// Компонент: src\Layout.vue
(function() { 
// Копирование артикула в буфер обмена при клике на иконку с data-article
document.addEventListener('click', (e) => {
    const copyBtn = e.target.closest('[data-article]');
    if (!copyBtn) return;

    const article = copyBtn.dataset.article;
    if (!article) return;

    e.preventDefault();
    e.stopPropagation();

    navigator.clipboard.writeText(article).then(() => {
        copyBtn.classList.add('copied');
        clearTimeout(copyBtn.copyTimer);
        copyBtn.copyTimer = setTimeout(() => {
            copyBtn.classList.remove('copied');
        }, 1500);
    });
});
 })();