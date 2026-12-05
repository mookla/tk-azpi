<script>
const Swiper = window.Swiper;
if (Swiper) {
    document.querySelectorAll('.product-gallery').forEach(gallery => {
        const mainSwiperEl = gallery.querySelector('.main-swiper.swiper');
        const thumbSwiperEl = gallery.querySelector('.thumb-swiper.swiper');
        const navPrev = gallery.querySelector('.nav-prev');
        const navNext = gallery.querySelector('.nav-next');
        const scrollbarEl = mainSwiperEl?.closest('div.container').querySelector('.swiper-scrollbar-custom');

        if (!mainSwiperEl || !thumbSwiperEl) return;

        new Swiper(mainSwiperEl, {
            slidesPerView: 1,
            spaceBetween: 0,
            navigation: {
                prevEl: navPrev,
                nextEl: navNext,
            },
            scrollbar: {
                el: scrollbarEl,
                draggable: true,
            },
            thumbs: {
                swiper: new Swiper(thumbSwiperEl, {
                    slidesPerView: 3,
                    spaceBetween: 20,
                    freeMode: true,
                    watchSlidesProgress: true,
                }),
            },
        });
    });
}
</script>

<template lang="pug">
    div.product-gallery
        div.tags
            span.in-stock В наличии
            span.import Импортозамещение Bosch
        div.main
            div.main-swiper.swiper
                div.swiper-wrapper
                    div.swiper-slide
                        img(src="assets/images/product.webp", alt="Вид 1")
                    div.swiper-slide
                        img(src="assets/images/product.webp", alt="Вид 2")
                    div.swiper-slide
                        img(src="assets/images/product.webp", alt="Вид 3")
                    div.swiper-slide
                        img(src="assets/images/product.webp", alt="Вид 1")
                    div.swiper-slide
                        img(src="assets/images/product.webp", alt="Вид 2")
                    div.swiper-slide
                        img(src="assets/images/product.webp", alt="Вид 3")
            div.swiper-scrollbar-custom
        div.thumbs
            div.thumbs-wrap
                div.thumb-swiper.swiper
                    div.swiper-wrapper
                        div.swiper-slide
                            img(src="assets/images/product.webp", alt="Вид 1")
                        div.swiper-slide
                            img(src="assets/images/product.webp", alt="Вид 2")
                        div.swiper-slide
                            img(src="assets/images/product.webp", alt="Вид 3")
                        div.swiper-slide
                            img(src="assets/images/product.webp", alt="Вид 1")
                        div.swiper-slide
                            img(src="assets/images/product.webp", alt="Вид 2")
                        div.swiper-slide
                            img(src="assets/images/product.webp", alt="Вид 3")
                div.arrows
                    div.nav-prev: img(src="assets/images/swiper_arrow.svg", alt="Назад")
                    div.nav-next: img(src="assets/images/swiper_arrow.svg", alt="Вперед")
</template>

<style lang="sass" scoped>
    div.product-gallery
        position: relative
        display: grid
        grid-gap: 20px

        div.tags
            position: absolute
            top: 30px
            left: 30px
            display: flex
            flex-wrap: wrap
            gap: 15px
            z-index: 2
            +s(m)
                top: 20px
                left: 00px
            span
                padding: 4px 10px
                border-radius: 4px
                font-weight: 500
                +f(10px, 16px)
                +s(m)
                    padding: 5px
            span.in-stock
                background: #c0e7c0
                color: #107110
            span.import
                background: #ccd8e9
                color: #01579b
        div.main
            position: relative
            display: grid
            width: 100%
            aspect-ratio: 9 / 8
            position: relative
            +s(m)
                width: calc(100% + 30px)
                margin-left: -20px
            div.main-swiper.swiper
                width: 100%
                height: 100%
                border-radius: 8px
                background: white
                overflow: hidden
                div.swiper-slide
                    width: 100%
                    height: 100%
                    display: flex
                    align-items: center
                    justify-content: center
                    padding: 100px
                    img
                        width: 100%
                        height: 100%
                        object-fit: contain
            div.swiper-scrollbar-custom
                position: absolute
                width: calc(100% - 40px)
                left: 20px
                right: 20px
                bottom: 20px
                z-index: 1

        div.thumbs
            display: grid
            +s(m)
                display: none
            div.thumbs-wrap
                display: grid
                margin: 0 80px
                position: relative
            div.arrows
                position: absolute
                top: 50%
                left: -20px
                width: calc(100% + 40px)
                display: grid
                grid-auto-flow: column
                grid-auto-columns: max-content
                justify-content: space-between
                transform: translateY(-50%)
                z-index: 1
                pointer-events: none
            div.nav-prev, div.nav-next
                width: 40px
                height: 40px
                display: grid
                align-items: center
                justify-content: center
                background: #fff
                border-radius: 50%
                cursor: pointer
                z-index: 2
                box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1)
                transition: all 0.3s
                pointer-events: auto

                &:hover
                    box-shadow: 0 5px 30px 0 rgba(0, 0, 0, 0.15)

                img
                    width: 16px
                    height: 16px
                    transform: rotate(0deg)
                +s(m)
                    width: 28px
                    height: 28px
            div.nav-next
                img
                    transform: rotate(180deg)
            div.thumb-swiper.swiper
                width: 100%
                min-width: 0
                div.swiper-slide
                    width: 143px
                    aspect-ratio: 8 / 7
                    border: 2px solid transparent
                    border-radius: 8px
                    cursor: pointer
                    transition: border-color 0.2s
                    background: white
                    overflow: clip
                    &:hover
                        border-color: #059d89
                    &.swiper-slide-thumb-active
                        border-color: #059d89
                    img
                        width: 100%
                        height: 100%
                        object-fit: contain
</style>
