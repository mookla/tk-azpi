<script>
import ProductCard from './ProductCard.vue';

document.querySelectorAll('section.products').forEach(section => {
    const swiperEl = section.querySelector('div.slider div.swiper');
    const navPrev = swiperEl?.closest('div.container').querySelector('div.header div.swiper-navigation div.arrow:first-child');
    const navNext = swiperEl?.closest('div.container').querySelector('div.header div.swiper-navigation div.arrow:last-child');
    const scrollbarEl = swiperEl?.closest('div.container').querySelector('.swiper-scrollbar-custom');

    if (!swiperEl) return;

    new Swiper(swiperEl, {
        slidesPerView: 4,
        spaceBetween: 20,
        watchSlidesProgress: true,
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
</script>

<template lang="pug">
    -
        const products = [
            { name: 'Распылитель форсунки АЗПИ-123', article: 'NS01-10812', price: 'от 14 484 ₽', stock: '124', oem1: 'Bosch: 0 445 110 123', oem2: 'Denso: 095000-1230', analog: 'АЗПИ-123', description: 'Высокоточный элемент топливной системы, обеспечивающий оптимальный расход топлива' },
            { name: 'Форсунка впрыска АЗПИ-200', article: 'NS02-10813', price: 'от 12 890 ₽', stock: '86', oem1: 'Bosch: 0 447 020 321', oem2: 'Siemens: VDO 0281000-321', analog: 'АЗПИ-200', description: 'Топливная форсунка высокого давления для дизельных двигателей' },
            { name: 'Насос топливный АЗПИ-305', article: 'NS03-10814', price: 'от 18 750 ₽', stock: '42', oem1: 'Bosch: 0 445 110 456', oem2: 'Denso: 095000-4560', analog: 'АЗПИ-305', description: 'Топливный насос высокого давления с электронной регулировкой' },
            { name: 'Регулятор давления АЗПИ-150', article: 'NS04-10815', price: 'от 9 320 ₽', stock: '210', oem1: 'Bosch: 0 445 110 789', oem2: 'Continental: CR1 0281000-789', analog: 'АЗПИ-150', description: 'Регулятор давления топлива с обратной подачей' },
            { name: 'Форсунка АЗПИ-410 Common Rail', article: 'NS05-10816', price: 'от 22 100 ₽', stock: '67', oem1: 'Bosch: 0 447 020 654', oem2: 'Denso: 095000-6540', analog: 'АЗПИ-410', description: 'Форсунка системы Common Rail для грузовых автомобилей' },
            { name: 'Топливный фильтр АЗПИ-500', article: 'NS06-10817', price: 'от 5 640 ₽', stock: '340', oem1: 'Bosch: 1 987 432 100', oem2: 'Mann: WK 820/1', analog: 'АЗПИ-500', description: 'Фильтр очистки топлива тонкой фильтрации' },
            { name: 'Сопло форсунки АЗПИ-070', article: 'NS07-10818', price: 'от 3 280 ₽', stock: '520', oem1: 'Bosch: 0 445 110 321', oem2: 'Denso: 095000-3210', analog: 'АЗПИ-070', description: 'Заменитель сопла форсунки для систем впрыска' },
            { name: 'Датчик давления АЗПИ-620', article: 'NS08-10819', price: 'от 7 890 ₽', stock: '155', oem1: 'Bosch: 0 281 000 987', oem2: 'Siemens: VDO 3 000 000 987', analog: 'АЗПИ-620', description: 'Датчик давления топливной рампы с электронным управлением' },
            { name: 'Рампа форсунки АЗПИ-730', article: 'NS09-10820', price: 'от 16 540 ₽', stock: '38', oem1: 'Bosch: 0 445 110 654', oem2: 'Denso: 095000-6540', analog: 'АЗПИ-730', description: 'Топливная рампа с интегрированными форсунками' },
            { name: 'Манжета форсунки АЗПИ-040', article: 'NS10-10821', price: 'от 890 ₽', stock: '1200', oem1: 'Bosch: 0 445 110 111', oem2: 'Denso: 095000-1110', analog: 'АЗПИ-040', description: 'Уплотнительная манжета форсунки из стойкого материала' },
            { name: 'ТНВД АЗПИ-850', article: 'NS11-10822', price: 'от 45 200 ₽', stock: '15', oem1: 'Bosch: 0 445 110 222', oem2: 'Denso: 095000-2220', analog: 'АЗПИ-850', description: 'Топливный насос высокого давления для двигателей Cummins' },
            { name: 'Прокладка форсунки АЗПИ-015', article: 'NS12-10823', price: 'от 450 ₽', stock: '2500', oem1: 'Bosch: 0 445 110 333', oem2: 'Denso: 095000-3330', analog: 'АЗПИ-015', description: 'Теплоустойчивая прокладка форсунки' },
            { name: 'Трубка высокого давления АЗПИ-900', article: 'NS13-10824', price: 'от 4 780 ₽', stock: '95', oem1: 'Bosch: 0 445 110 444', oem2: 'Siemens: VDO 0281000-444', analog: 'АЗПИ-900', description: 'Трубка подачи топлива высокого давления' },
            { name: 'Блок управления форсунками АЗПИ-950', article: 'NS14-10825', price: 'от 32 400 ₽', stock: '8', oem1: 'Bosch: 0 445 110 555', oem2: 'Denso: 095000-5550', analog: 'АЗПИ-950', description: 'Электронный блок управления форсунками Common Rail' },
            { name: 'Комплект ремонта форсунки АЗПИ-180', article: 'NS15-10826', price: 'от 6 350 ₽', stock: '78', oem1: 'Bosch: 0 445 110 666', oem2: 'Denso: 095000-6660', analog: 'АЗПИ-180', description: 'Полный комплект запчастей для ремонта форсунки' }
        ];
    section.products
        div.container
            div.header
                h2= title
                div.swiper-navigation
                    div.arrow: img(src="assets/images/swiper_arrow.svg", alt="Назад")
                    div.arrow: img(src="assets/images/swiper_arrow.svg", alt="Вперед")
            div.slider
                div.swiper
                    div.swiper-wrapper
                        - for (let i = 0; i < slides; i++)
                            div.swiper-slide
                                ProductCard(
                                    name=products[i % products.length].name
                                    article=products[i % products.length].article
                                    price=products[i % products.length].price
                                    stock=products[i % products.length].stock
                                    oem1=products[i % products.length].oem1
                                    oem2=products[i % products.length].oem2
                                    analog=products[i % products.length].analog
                                    description=products[i % products.length].description
                                )
                div.swiper-scrollbar-custom
</template>

<style lang="sass" scoped>
    section.products
        margin-top: 60px
        margin-bottom: 60px
        +s(m)
            margin-top: 50px
            margin-bottom: 50px

        &:hover
            z-index: 1

        div.container
            display: grid
            grid-gap: 20px
            position: relative

        div.header
            display: grid
            grid-template-columns: 1fr max-content
            align-items: center
            grid-gap: 20px
            +s(m)
                grid-template-columns: 1fr

            h2
                font-weight: 500
                font-size: 24px
                color: #000

        div.slider
            display: grid
            position: relative

        div.swiper-navigation
            position: static
            width: auto
            transform: none
            z-index: auto
            pointer-events: auto
            grid-gap: 10px

        div.swiper
            width: 100%
            overflow: visible
            min-width: 0

            div.swiper-slide
                opacity: 1
                transition: opacity 0.3s

            div.swiper-slide:not(.swiper-slide-visible)
                opacity: 0
                pointer-events: none

        div.swiper-scrollbar-custom
            margin-top: 20px
</style>
