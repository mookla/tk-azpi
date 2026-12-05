<script>
document.querySelectorAll('.read-more-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const desc = btn.closest('.description');
        if (!desc) return;
        const text = desc.querySelector('.desc-text');
        const isExpanded = btn.classList.toggle('expanded');
        text.classList.toggle('expanded', isExpanded);
        btn.textContent = isExpanded ? 'Свернуть' : 'Читать далее';
    });
});

// Кнопки сравнения и избранного: клик переключает активное состояние и текст
document.querySelectorAll('.info .compare, .info .favourite').forEach(btn => {
    btn.addEventListener('click', () => {
        const isActive = btn.classList.toggle('active');
        const label = btn.querySelector('span');
        if (label) {
            label.textContent = isActive ? label.dataset.active : label.dataset.default;
        }
    });
});

const info = document.querySelector('.info');
if (info) {
    const productName = info.querySelector('h1')?.textContent?.trim();
    const articleEl = info.querySelector('.article span:last-child');
    const article = articleEl?.textContent?.trim();
    const priceEl = info.querySelector('span.price');
    const price = priceEl?.textContent?.trim();

    const quickBuyBtn = info.querySelector('.info .buttons .secondary');
    if (quickBuyBtn && quickBuyBtn.textContent?.includes('Купить в 1 клик')) {
        quickBuyBtn.addEventListener('click', () => {
            window.dispatchEvent(new CustomEvent('openQuickBuy', {
                detail: {
                    name: productName,
                    article: article,
                    price: price,
                    img: 'assets/images/product.webp'
                }
            }));
        });
    }
}
</script>

<template lang="pug">
    div.info
        h1 Распылитель форсунки АЗПИ-123
        div.meta
            div.in-stock 
                span В наличии на складе в Барнауле
                b 124 шт
            h1 Распылитель форсунки АЗПИ-123
            div.article
                span.copy-icon(data-article="NS01-10812")
                    include ../../assets/images/copy_2.svg
                span Арт:
                span NS01-10812
            div.compare 
                include ../../assets/images/compare.svg
                span(data-default="В сравнение", data-active="В сравнении") В сравнение
            div.favourite 
                include ../../assets/images/favourite.svg
                span(data-default="В избранное", data-active="В избранном") В избранное
        div.description
            span.title Описание
            p.desc-text Распылитель АЗПИ-123 предназначен для установки в форсунки топливных систем Common Rail. Деталь обеспечивает точное дозирование и распыление топлива, помогая поддерживать стабильную работу двигателя. Перед покупкой рекомендуется проверить совместимость по OEM-номеру. Распылитель АЗПИ-123 предназначен для установки в форсунки топливных систем Common Rail. Деталь обеспечивает точное дозирование и распыление топлива, помогая поддерживать стабильную работу двигателя. Перед покупкой рекомендуется проверить совместимость по OEM-номеру.
            div.read-more-btn 
                span Читать далее
                img(src="assets/images/more_arrow.svg")
        div.oem
            span.title ОЕМ-номера/кросс-коды:
            div.list
                span.item Bosch: 0 445 110 123
                span.item Denso: 095000-1230
            div.analog
                img(src="assets/images/analog_arrow.svg", alt="Аналог")
                span Аналог: #[a(href="#") АЗПИ-123], #[a(href="#") Wuxi Weifu WF-456]
            a.catalog-pdf(href="#")
                img(src="assets/images/download_doc.svg", alt="Скачать").icon
                div
                    span.text Скачать каталог (PDF)
                    span.size 15.80 МБ
                img(src="assets/images/download_doc_arrow.svg", alt="Скачать").arrow
        div.price
            span.title Цена
            span.price от 12 500 ₽
        div.buttons
            button.primary
                img(src="assets/images/cart.svg", alt="В корзину")
                span В корзину
            button.secondary Купить в 1 клик
            button.third(onclick="window.dispatchEvent(new CustomEvent('openKpModal'))") Запросить КП
            button.third Получить консультацию
</template>

<style lang="sass" scoped>
    div.info
        h1
            font-weight: 500
            margin-bottom: 16px
            +f(20px, 32px)
            +s(m)
                display: none

        div.meta
            display: flex
            align-items: center
            gap: 15px
            margin-bottom: 20px
            flex-wrap: wrap
            padding-bottom: 20px
            border-bottom: 1px solid #E0E0E0
            +s(m)
                display: grid
                grid-template-areas: 'Compare Favourite' 'Title Title' 'Article Article' 'Stock Stock'
                grid-template-columns: max-content 1fr
                grid-gap: 15px

            h1
                grid-area: Title
                display: none
                margin-bottom: unset
                +s(m)
                    display: block

            div.in-stock
                grid-area: Stock
                color: #107110
                font-weight: 500
                font-size: 14px
                &:before
                    content: ''
                    display: inline-block
                    vertical-align: middle
                    width: 5px
                    height: 5px
                    border-radius: 50%
                    background: #107110
                    margin-right: 4px
                    margin-top: -2px
                b
                    font-weight: 400
                    font-size: 14px
                    line-height: 130%
                    color: #000
                    &::before
                        content: '  |  '

            div.article
                grid-area: Article
                display: flex
                align-items: center
                gap: 5px
                span
                    font-weight: 400
                    font-size: 14px
                    color: #778493
                .copy-icon
                    display: inline-flex
                    align-items: center
                    width: 19px
                    height: 19px
                    color: #778493
                    cursor: pointer
                    transition: color 0.3s

                    &:hover
                        color: #1B2932

                    &.copied
                        color: #059d89

            div.compare
                grid-area: Compare

            div.favourite
                grid-area: Favourite

            div.compare, div.favourite
                display: flex
                align-items: center
                gap: 6px
                font-size: 14px
                color: #778493
                cursor: pointer
                transition: color 0.3s
                &:hover
                    color: #059d89
                &.active
                    color: #059d89

                svg
                    width: 19px
                    height: 19px
        div.description
            display: grid
            margin-bottom: 30px
            max-width: 540px
            span.title
                font-weight: 500
                line-height: 130%
                letter-spacing: 0.01em
                text-transform: uppercase
                color: #778493
                margin-bottom: 10px
                +f(12px, 14px)
                +s(m)
                    margin-bottom: 8px

            p.desc-text
                display: -webkit-box
                -webkit-line-clamp: 5
                -webkit-box-orient: vertical
                opacity: 0.8
                overflow: hidden
                +f(12px, 16px)

                &.expanded
                    -webkit-line-clamp: unset

            div.read-more-btn
                cursor: pointer
                display: grid
                grid-auto-flow: column
                grid-auto-columns: max-content
                align-items: center
                grid-gap: 9px
                margin-top: 10px
                font-weight: 600
                line-height: 130%
                letter-spacing: 0.01em
                text-align: right
                text-decoration: underline
                text-decoration-skip-ink: none
                color: #059d89
                +f(12px, 14px)
                +s(m)
                    margin-top: 5px
                &:hover
                    text-decoration: none
        div.oem
            margin-bottom: 20px
            padding-bottom: 20px
            border-bottom: 1px solid #E0E0E0
            span.title
                font-weight: 500
                color: #778493
                text-transform: uppercase
                margin-bottom: 10px
                display: grid
                +f(12px, 14px)
                +s(m)
                    margin-bottom: 8px

            div.list
                display: flex
                flex-wrap: wrap
                gap: 4px
                margin-bottom: 8px
                +s(m)
                    margin-bottom: 5px
                span.item
                    display: flex
                    align-items: center
                    gap: 4px
                    font-weight: 400
                    color: #000
                    +f(12px, 16px)
                    &:not(:last-child)
                        &::after
                            content: ''
                            display: block
                            width: 3px
                            height: 3px
                            border-radius: 3px
                            background: black
            div.analog
                display: flex
                align-items: center
                gap: 7px
                span
                    font-weight: 500
                    color: #01579b
                a
                    text-decoration: underline
                    &:hover
                        text-decoration: none
            a.catalog-pdf
                display: grid
                grid-template-columns: max-content 1fr max-content
                align-items: center
                grid-gap: 8px
                border: 1px solid #000
                border-radius: 5px
                max-width: 320px
                padding: 10px
                padding-left: 15px
                padding-right: 20px
                border: 1px solid #00000020
                margin-top: 20px
                +s(m)
                    width: 100%
                    max-width: 360px
                div
                    display: grid
                    grid-gap: 2px
                    img.arrow
                        align-self: center
                    span.text
                        font-weight: 500
                        font-size: 14px
                        line-height: 130%
                        text-decoration: underline
                        text-decoration-skip-ink: none
                        color: #000
                    span.size
                        font-weight: 400
                        font-size: 12px
                        line-height: 130%
                        color: #778493

        div.price
            display: grid
            margin-bottom: 16px
            +s(m)
                margin-bottom: 30px
            span.title
                font-weight: 500
                font-size: 14px
                color: #778493
            span.price
                font-weight: 600
                color: #000
                +f(24px, 34px)

        div.buttons
            display: grid
            grid-template-columns: repeat(2, 1fr)
            grid-gap: 15px
            +s(m)
                grid-gap: 10px
            +s(s)
                grid-template-columns: 1fr

            button
                cursor: pointer
                display: flex
                align-items: center
                justify-content: center
                height: 50px
                gap: 8px
                font-weight: 500
                line-height: 130%
                letter-spacing: 0.01em
                border-radius: 5px
                transition: all 0.3s
                +f(12px, 16px)
                +s(m)
                    height: 40px

                img
                    width: 24px
                    height: 24px

            button.primary
                background: #059d89
                color: #fff
                &:hover
                    background: #1B2932
            button.secondary,
            button.third
                border: 1px solid #059d89
                color: #059d89
                &:hover
                    background: #059d89
                    color: #fff
            button.third
                border: 1px solid #01579b
                color: #01579b
                &:hover
                    background: #01579b
</style>
