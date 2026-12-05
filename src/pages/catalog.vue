<script>
import ProductCard from '../components/ProductCard.vue';
import ProductSwiper from '../components/ProductSwiper.vue';
import CatalogInfo from '../components/catalog/CatalogInfo.vue';
import Faq from '../components/Faq.vue';
import CatalogFilter from '../components/catalog/CatalogFilter.vue';

// Селект
document.querySelectorAll('.select').forEach(select => {
    const selected = select.querySelector('.selected_item')
    const list = select.querySelector('.select_list')
    const input = select.querySelector('input[type="hidden"]')

    selected.addEventListener('click', e => {
        e.stopPropagation()

        // закрываем остальные
        document.querySelectorAll('.select.opened').forEach(item => {
            if (item !== select) {
                item.classList.remove('opened')
            }
        })

        select.classList.toggle('opened')
    })

    list.querySelectorAll('span').forEach(option => {
        option.addEventListener('click', () => {
            selected.querySelector('span').textContent = option.textContent
            input.value = option.dataset.value
            list.querySelectorAll('span').forEach(item => {
                item.classList.remove('active')
            })
            option.classList.add('active')
            select.classList.remove('active')
            select.classList.remove('opened')
        })
    })
})

// Сортировка: клик добавляет активный класс, повторный клик отражает иконку по вертикали
document.querySelectorAll('.sort-choice .item').forEach(item => {
    item.addEventListener('click', () => {
        if (item.classList.contains('active')) {
            // второй клик по активному элементу — меняем направление сортировки
            item.classList.toggle('reversed')
        } else {
            document.querySelectorAll('.sort-choice .item').forEach(el => {
                el.classList.remove('active', 'reversed')
            })
            item.classList.add('active')
        }
    })
})

// закрываем селект при клике вне его области
document.addEventListener('click', e => {
    if (!e.target.closest('.select')) {
        document.querySelectorAll('.select.opened').forEach(item => {
            item.classList.remove('opened')
        })
    }
})
</script>

<template lang="pug">
    section.title
        div.container
            div.breadcrumbs
                a(href="#") Главная
                a(href="#") Каталог
                a(href="#") АЗПИ
                a(href="#") Система впрыска Common Rail
                span ТНВД
            h1(data-count="135 товаров") Система впрыска Common Rail
    section.products
        div.container
            CatalogFilter
            div.wrap
                div.sorts
                    div.sort-select
                        img(src="assets/images/sort.svg")
                        div.select
                            input(type="hidden" name="sort" value="popular")

                            div.selected_item
                                span по популярности

                            div.select_list
                                div.select_overflow
                                    div.select_wrap
                                        span(data-value="popular").active по популярности
                                        span(data-value="cheap") сначала дешевле
                                        span(data-value="expensive") сначала дороже
                                        span(data-value="new") по новизне
                    div.sort-choice
                        b Сортировать по:
                        div.item
                            span популярности
                            img(src="assets/images/sort.svg")
                        div.item
                            span новизне
                            img(src="assets/images/sort.svg")
                        div.item
                            span алфавиту
                            img(src="assets/images/sort.svg")
                        div.item
                            span наличию на складе
                            img(src="assets/images/sort.svg")
                        div.item.active
                            span цене
                            img(src="assets/images/sort.svg")
                    div.filter
                        img(src="assets/images/filter.svg")
                        span Фильтры
                div.list
                    ProductCard(name='Распылитель форсунки АЗПИ-123', article='NS01-10812', price='от 14 484 ₽', stock='124', oem1='Bosch: 0 445 110 123', oem2='Denso: 095000-1230', analog='АЗПИ-123', description='Высокоточный элемент топливной системы, обеспечивающий оптимальный расход топлива')
                    ProductCard(name='Форсунка впрыска АЗПИ-200', article='NS02-10813', price='от 12 890 ₽', stock='86', oem1='Bosch: 0 447 020 321', oem2='Siemens: VDO 0281000-321', analog='АЗПИ-200', description='Топливная форсунка высокого давления для дизельных двигателей')
                    ProductCard(name='Насос топливный АЗПИ-305', article='NS03-10814', price='По запросу', stock='42', oem1='Bosch: 0 445 110 456', oem2='Denso: 095000-4560', analog='АЗПИ-305', description='Топливный насос высокого давления с электронной регулировкой')
                    ProductCard(name='Регулятор давления АЗПИ-150', article='NS04-10815', price='от 9 320 ₽', stock='210', oem1='Bosch: 0 445 110 789', oem2='Continental: CR1 0281000-789', analog='АЗПИ-150', description='Регулятор давления топлива с обратной подачей')
                    ProductCard(name='Форсунка АЗПИ-410 Common Rail', article='NS05-10816', price='от 22 100 ₽', stock='67', oem1='Bosch: 0 447 020 654', oem2='Denso: 095000-6540', analog='АЗПИ-410', description='Форсунка системы Common Rail для грузовых автомобилей')
                    ProductCard(name='Топливный фильтр АЗПИ-500', article='NS06-10817', price='от 5 640 ₽', stock='340', oem1='Bosch: 1 987 432 100', oem2='Mann: WK 820/1', analog='АЗПИ-500', description='Фильтр очистки топлива тонкой фильтрации')
                    ProductCard(name='Сопло форсунки АЗПИ-070', article='NS07-10818', price='от 3 280 ₽', stock='520', oem1='Bosch: 0 445 110 321', oem2='Denso: 095000-3210', analog='АЗПИ-070', description='Заменитель сопла форсунки для систем впрыска')
                    ProductCard(name='Датчик давления АЗПИ-620', article='NS08-10819', price='от 7 890 ₽', stock='155', oem1='Bosch: 0 281 000 987', oem2='Siemens: VDO 3 000 000 987', analog='АЗПИ-620', description='Датчик давления топливной рампы с электронным управлением')
                    ProductCard(name='Рампа форсунки АЗПИ-730', article='NS09-10820', price='от 16 540 ₽', stock='38', oem1='Bosch: 0 445 110 654', oem2='Denso: 095000-6540', analog='АЗПИ-730', description='Топливная рампа с интегрированными форсунками')
                    ProductCard(name='Манжета форсунки АЗПИ-040', article='NS10-10821', price='от 890 ₽', stock='1200', oem1='Bosch: 0 445 110 111', oem2='Denso: 095000-1110', analog='АЗПИ-040', description='Уплотнительная манжета форсунки из стойкого материала')
                    ProductCard(name='ТНВД АЗПИ-850', article='NS11-10822', price='от 45 200 ₽', stock='15', oem1='Bosch: 0 445 110 222', oem2='Denso: 095000-2220', analog='АЗПИ-850', description='Топливный насос высокого давления для двигателей Cummins')
                    ProductCard(name='Прокладка форсунки АЗПИ-015', article='NS12-10823', price='от 450 ₽', stock='2500', oem1='Bosch: 0 445 110 333', oem2='Denso: 095000-3330', analog='АЗПИ-015', description='Теплоустойчивая прокладка форсунки')
                    //- ProductCard(name='Трубка высокого давления АЗПИ-900', article='NS13-10824', price='от 4 780 ₽', stock='95', oem1='Bosch: 0 445 110 444', oem2='Siemens: VDO 0281000-444', analog='АЗПИ-900', description='Трубка подачи топлива высокого давления')
                    //- ProductCard(name='Блок управления форсунками АЗПИ-950', article='NS14-10825', price='от 32 400 ₽', stock='8', oem1='Bosch: 0 445 110 555', oem2='Denso: 095000-5550', analog='АЗПИ-950', description='Электронный блок управления форсунками Common Rail')
                    //- ProductCard(name='Комплект ремонта форсунки АЗПИ-180', article='NS15-10826', price='от 6 350 ₽', stock='78', oem1='Bosch: 0 445 110 666', oem2='Denso: 095000-6660', analog='АЗПИ-180', description='Полный комплект запчастей для ремонта форсунки')
                div.nav
                    button.show-more-reviews Показать ещё 40
                    div.pagination
                        span.current 1
                        a(href="#") 2
                        a(href="#") 3
                        a(href="#") 4
                        a(href="#") 5
                        span ...
                        a(href="#") 50
                        a(href="#") ›
    ProductSwiper(title="Похожее оборудование", slides=8)
    ProductSwiper(title="Просмотренные товары", slides=3)
    CatalogInfo
    Faq
</template>

<style lang="sass" scoped>
    section.title
        margin-top: 30px
        margin-bottom: 40px
        +s(m)
            margin-bottom: 20px

        div.container
            display: grid
            grid-gap: 30px
            +s(m)
                grid-gap: 20px

            div.breadcrumbs
                display: flex
                flex-wrap: wrap
                gap: 10px
                +s(m)
                    gap: 5px
                a
                    color: #b8b8b8
                    transition: color 0.3s
                    &::after
                        content: '/'
                        padding-left: 10px
                        color: #b8b8b8 !important
                    &:hover
                       color: #01579b
                span
                    color: #01579b
            h1
                font-weight: 500
                font-size: 40px
                color: #000
                +f(36px, 40px)
                line-height: 110%
                &::after
                    content: attr(data-count)
                    font-weight: 400
                    font-size: 14px
                    line-height: 110%
                    color: #b8b8b8
                    padding-left: 10px
                    display: none
                    +s(l)
                        display: inline
    

    section.products
        div.container
            display: grid
            align-items: start
            grid-template-columns: repeat(4, 1fr)
            grid-gap: 20px
            +s(l)
                grid-template-columns: 1fr

            div.wrap
                grid-column: 2 / 5
                +s(l)
                    grid-column: auto

            div.list
                display: grid
                grid-template-columns: repeat(3, 1fr)
                grid-auto-rows: max-content
                grid-gap: 20px
                +s(m)
                    grid-template-columns: repeat(2, 1fr)
                    grid-gap: 15px

            div.sorts
                display: grid
                grid-template-columns: max-content max-content
                justify-content: space-between
                align-items: center
                margin-bottom: 20px
                div.sort-select
                    display: none
                    grid-auto-flow: column
                    grid-auto-columns: max-content
                    align-items: center
                    grid-gap: 10px
                    font-weight: 400
                    font-size: 12px
                    line-height: 130%
                    color: #000
                    +s(m)
                        display: grid

                    div.select
                        position: relative
                        z-index: 2

                        div.selected_item
                            cursor: pointer
                            display: grid
                            grid-template-columns: repeat(2, max-content)
                            align-items: center
                            grid-gap: 7px
                            svg
                                transition: all 0.5s

                        div.select_list
                            position: absolute
                            top: 100%
                            left: 0
                            width: max-content
                            display: grid
                            grid-template-rows: 0fr
                            transition: grid-template-rows 0.5s
                            box-shadow: 0 9px 19px 0 rgba(186, 186, 186, 0.1), 0 35px 35px 0 rgba(186, 186, 186, 0.09), 0 79px 47px 0 rgba(186, 186, 186, 0.05), 0 140px 56px 0 rgba(186, 186, 186, 0.01), 0 219px 61px 0 rgba(186, 186, 186, 0)
                            div.select_overflow
                                overflow: hidden
                                div.select_wrap
                                    display: grid
                                    grid-gap: 18px
                                    padding: 20px 15px
                                    background: white

                                    span
                                        cursor: pointer
                                        opacity: 0.7
                                        &:hover
                                            opacity: 1
                                        &.active
                                            font-weight: 600
                                            opacity: 1

                        &.opened
                            div.selected_item
                                svg
                                    transform: rotate(180deg)
                            div.select_list
                                grid-template-rows: 1fr

                        &.border
                            div.selected_item
                                grid-template-columns: 1fr max-content
                                border: 1px solid #200a0a33
                                padding: 15px
                                +s(m)
                                    padding-top: 12px
                                    padding-bottom: 12px
                            div.select_list
                                width: 100%
                            &.opened
                                div.selected_item
                                    border: 1px solid black
                            &:hover
                                div.selected_item
                                    border: 1px solid black

                div.sort-choice
                    display: flex
                    align-items: center
                    gap: 15px
                    border-bottom: 1px solid rgba(0,0,0,0.2)
                    padding-bottom: 16px
                    +s(m)
                        display: none
                    b
                        font-weight: 400
                        font-size: 18px
                        line-height: 130%
                        color: #000
                    div.item
                        cursor: pointer
                        display: grid
                        grid-auto-flow: column
                        grid-auto-columns: max-content
                        align-items: center
                        grid-gap: 5px
                        span
                            font-weight: 400
                            font-size: 18px
                            line-height: 130%
                            color: #000
                            opacity: 0.5
                        img
                            display: none
                            transition: transform 0.3s
                        &.active
                            span
                                font-weight: 500
                                color: #01579b
                                opacity: 1
                            img
                                display: block
                        &.reversed
                            img
                                transform: scaleY(-1)
                div.filter
                    cursor: pointer
                    display: none
                    grid-auto-flow: column
                    grid-auto-columns: max-content
                    align-items: center
                    grid-gap: 10px
                    font-weight: 400
                    font-size: 12px
                    line-height: 130%
                    color: #000
                    +s(m)
                        display: grid

            div.nav
                button.show-more-reviews
                    display: block
                    width: 100%
                    padding: 12px 24px
                    background: #f0f0f0
                    border-radius: 0 0 20px 20px
                    font-weight: 600
                    line-height: 130%
                    color: #000
                    cursor: pointer
                    margin-top: 20px
                    text-align: center
                    +f(12px, 14px)
                    +s(m)
                        margin-top: 15px

                div.pagination
                    display: flex
                    align-items: center
                    gap: 15px
                    margin-top: 40px
                    justify-content: center
                    +s(m)
                        margin-top: 20px
                    span.current
                        font-weight: 600
                        color: #059d89
                        +f(12px, 14px)
                    a
                        font-weight: 600
                        line-height: 130%
                        letter-spacing: 0.01em
                        text-transform: uppercase
                        color: #000
                        text-decoration: none
                        +f(12px, 14px)
                        &:hover
                            color: #059d89
                    span.dots
                        color: #b8b8b8
                        +f(12px, 14px)
                    
</style>