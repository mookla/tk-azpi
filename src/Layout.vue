<script setup>
import Header from 'components/Header.vue'
import Footer from 'components/Footer.vue'
import Modal from 'components/Modal.vue'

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
</script>

<template lang="pug">
	doctype html
	html(lang="ru")
		head
			meta(charset="UTF-8")
			meta(name="viewport" content="width=device-width, initial-scale=1")
			meta(name="description" content=description)
			link(rel="stylesheet", href="https://cdn.jsdelivr.net/npm/swiper@12/swiper-bundle.min.css")
			script(defer, src="https://cdn.jsdelivr.net/npm/swiper@12/swiper-bundle.min.js")
			title= title

			if head
				!= head

		body
			Header
			main
				!= content
			Footer
			Modal
</template>