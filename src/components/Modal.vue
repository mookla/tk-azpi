<script>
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
</script>

<script setup>
import KpModal from './modals/KpModal.vue'
import ReviewModal from './modals/ReviewModal.vue'
import QuickBuyModal from './modals/QuickBuyModal.vue'
</script>

<template lang="pug">
    div.overlay(data-modal="kp")
        KpModal
    div.overlay(data-modal="review")
        ReviewModal
    div.overlay(data-modal="quickbuy")
        QuickBuyModal
</template>

<style lang="sass" scoped>
div.overlay
    position: fixed
    top: 0
    left: 0
    width: 100%
    height: 100%
    z-index: 10000
    display: none
    align-items: center
    justify-content: center
    background: rgba(0, 0, 0, 0.5)
    padding: 20px

    &.visible
        display: flex
</style>
