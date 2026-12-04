<script>
const docsPage = document.querySelector('.docs-page')
const swiperEl = docsPage?.querySelector('div.swiper')
const scrollbarEl = docsPage?.querySelector('.swiper-scrollbar-custom')

let docsSwiper = null

function initDocsSwiper() {
    if (docsSwiper) {
        docsSwiper.update()
        return
    }

    docsSwiper = new Swiper(swiperEl, {
        slidesPerView: 4,
        spaceBetween: 20,
        scrollbar: {
            el: scrollbarEl,
            draggable: true,
        },
        breakpoints: {
            0: {
                slidesPerView: 2,
                spaceBetween: 15,
            },
            960: {
                slidesPerView: 4,
                spaceBetween: 20,
            },
        },
    })
}

if (swiperEl && scrollbarEl) {
    // Таб скрыт через display: none, поэтому инициализируем слайдер при появлении.
    const observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) {
            initDocsSwiper()
        }
    })

    observer.observe(swiperEl)
}
</script>

<template lang="pug">
    div.docs-page
        div.container
            h2 Документация и инструкции
            p.subtitle Файлы для ознакомления и скачивания.
            div.slider
                div.swiper
                    div.swiper-wrapper
                        div.swiper-slide
                            div.document
                                img(src="../../assets/images/document.svg", alt="Документ").icon
                                span.title Каталог продукции
                                div.download
                                    a(href="#").icon
                                        include ../../assets/images/document_download.svg
                                    span.size 0.64 МБ
                        div.swiper-slide
                            div.document
                                img(src="../../assets/images/document.svg", alt="Документ").icon
                                span.title Инструкция по установке
                                div.download
                                    a(href="#").icon
                                        include ../../assets/images/document_download.svg
                                    span.size 0.64 МБ
                        div.swiper-slide
                            div.document
                                img(src="../../assets/images/document.svg", alt="Документ").icon
                                span.title Сертификат соответствия
                                div.download
                                    a(href="#").icon
                                        include ../../assets/images/document_download.svg
                                    span.size 0.64 МБ
                        div.swiper-slide
                            div.document
                                img(src="../../assets/images/document.svg", alt="Документ").icon
                                span.title Сертификат соответствия
                                div.download
                                    a(href="#").icon
                                        include ../../assets/images/document_download.svg
                                    span.size 0.64 МБ
                div.swiper-scrollbar-custom
</template>

<style lang="sass" scoped>
    div.docs-page

        div.container
            display: grid
            h2
                font-weight: 500
                font-size: 28px
                color: #000
                margin-bottom: 20px
                +s(m)
                    display: none

            p.subtitle
                font-weight: 400
                font-size: 15px
                color: #778493
                margin-bottom: 20px

            div.slider
                display: grid
                div.swiper
                    width: 100%
                    min-width: 0
                    overflow: hidden
                    div.swiper-slide
                        div.document
                            display: grid
                            grid-template-rows: max-content 1fr max-content
                            min-height: 268px
                            background: white
                            border-radius: 16px
                            padding: 30px 20px
                            +s(m)
                                min-height: 220px
                                padding: 20px 15px
                                border-radius: 6px
                            img.icon
                               margin-bottom: 30px
                            span.title
                                font-weight: 500
                                font-size: 18px
                                color: #191a29
                                +f(12px, 18px)
                            div.download
                                display: grid
                                align-items: center
                                grid-auto-flow: column
                                grid-auto-columns: max-content
                                justify-content: space-between
                                a.icon
                                    display: grid
                                    align-items: center
                                    justify-items: center
                                    border-radius: 10px
                                    width: 34px
                                    height: 34px
                                    background: #f5f9ff
                                    transition: all 0.5s
                                    +s(m)
                                        border-radius: 6px
                                    &:hover
                                        background: #1B2932
                                        svg
                                            path
                                                stroke: white

                                    svg
                                        path
                                            transition: all 0.5s
                                span.size
                                    color: #191a29
                                    opacity: 0.5
                div.swiper-scrollbar-custom
                    margin-top: 20px
</style>
