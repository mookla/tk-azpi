<script>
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
</script>

<template lang="pug">
    a(href="").product_card
        div.preview
            div.tags
                span.hit Хит
                span.new Новинка
                span.import Импортозамещение Bosch
            div.controls
                div.favourite
                    include ../assets/images/favourite.svg
                div.compare
                    include ../assets/images/compare.svg
            img(src="assets/images/product.webp", alt=name)
        h3= name
        div.article
            span= 'Арт: ' + article
            span.copy-icon(data-article=article)
                include ../assets/images/copy.svg
        div.description
            div.oem
                span ОЕМ-номера/кросс-коды:
                div.list
                    span.item= oem1
                    span.item= oem2
                div.analog 
                    img(src="assets/images/analog_arrow.svg", alt="Аналог: " + analog)
                    span= 'Аналог: ' + analog
            span.description= description
        span.price= price
        div.in-stock 
            span В наличии на складе в Барнауле
            b 124 шт
        div.buttons
            button 
                img(src="assets/images/cart.svg", alt="В корзину")
                span В корзину
            button
                span Купить в 1 клик
</template>

<style lang="sass" scoped>
    a.product_card
        display: flex
        flex-direction: column
        height: 100%
        padding: 20px
        padding-bottom: 15px
        border-radius: 20px
        background: #fff
        +s(m)
            padding: 15px
            border-radius: 15px

        div.preview
            position: relative
            width: 100%
            height: 200px
            margin-bottom: 20px
            box-sizing: border-box
            +s(m)
                height: 120px
                margin-bottom: 15px

            div.tags
                position: absolute
                top: 0
                left: 0
                display: flex
                flex-wrap: wrap
                gap: 10px
                z-index: 1
                +s(m)
                    gap: 5px

                span
                    display: grid
                    align-items: center
                    justify-items: center
                    border-radius: 4px
                    padding: 3px 5px
                    font-weight: 500
                    font-size: 10px
                span.hit
                    background: #1e85e4
                    color: #fff
                span.new
                    background: #c0e7c0
                    color: #107110
                span.import
                    background: #ccd8e9
                    color: #01579b
            div.controls
                position: absolute
                top: 0
                right: 0
                display: grid
                grid-gap: 5px
                z-index: 1
                div
                    cursor: pointer
                    display: grid
                    align-items: center
                    justify-items: center
                    border: 1px solid #b8b8b833
                    border-radius: 5px
                    width: 30px
                    height: 30px
                    transition: all 0.3s
                    +s(m)
                        width: 20px
                        height: 20px
                    svg
                        opacity: 0.5
                        transition: opacity 0.3s
                    &:hover
                        border-color: #059D89
                    &.active
                        background: #059d89
                        border-color: #059d89
                        color: #fff
                        svg
                            opacity: 1
            img
                position: absolute
                top: 0
                left: 0
                width: 100%
                height: 100%
                object-fit: contain
        h3
            margin-bottom: 5px
            font-weight: 500
            color: #000
        div.article
            display: flex
            align-items: center
            gap: 5px
            margin-bottom: 14px
            +s(m)
                margin-bottom: unset
            span
                font-weight: 400
                line-height: 130%
                color: #b8b8b8
                +f(10px, 12px)

            .copy-icon
                display: inline-flex
                align-items: center
                color: #b8b8b8
                cursor: pointer
                transition: color 0.3s

                &:hover
                    color: #1B2932

                &.copied
                    color: #059d89
        div.description
            // max-height: 0
            // overflow: hidden
            // opacity: 0
            transition: max-height 0.4s ease, opacity 0.3s ease
            margin-top: 10px
            margin-bottom: 16px
            +s(m)
                margin-bottom: 10px

            div.oem
                display: grid
                grid-gap: 5px
                border-top: 1px solid #b8b8b84d
                border-bottom: 1px solid #b8b8b84d
                padding-top: 10px
                padding-bottom: 16px
                margin-bottom: 10px
                +s(m)
                    grid-gap: 3px
                    padding-top: 8px
                    padding-bottom: 8px
                    margin-bottom: 8px
                span
                    font-size: 12px
                    color: #b8b8b8
                    +s(m)
                        font-size: 10px

                div.list
                    display: flex
                    flex-wrap: wrap
                    gap: 4px
                    +s(s)
                        flex-direction: column

                    span.item
                        display: flex
                        align-items: center
                        gap: 4px
                        font-size: 12px
                        color: #000
                        &:not(:last-child)
                            &::after
                                content: ''
                                display: block
                                width: 3px
                                height: 3px
                                border-radius: 3px
                                background: black
                                +s(s)
                                    display: none
                div.analog 
                    display: flex
                    align-items: center
                    gap: 7px
                    +s(m)
                        gap: 3px
                    span
                        font-weight: 500
                        color: #01579b
                        +f(10px, 12px)

            span.description
                color: #000
                +f(10px, 12px)

        &:hover
            div.description
                max-height: 300px
                opacity: 1
        span.price
            display: grid
            margin-top: auto
            margin-bottom: 4px
            font-weight: 600
            color: #000
            +f(14px, 20px)

        div.in-stock
            color: #107110
            font-weight: 500
            padding-bottom: 20px
            margin-bottom: 15px
            border-bottom: 1px solid #b8b8b84d
            +f(10px, 12px)
            +s(m)
                padding-bottom: 8px
                margin-bottom: 10px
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
                font-size: inherit
                line-height: 130%
                color: #b8b8b8
                &::before
                    content: '  |  '
                    color: inherit

        div.buttons
            display: grid
            grid-template-columns: repeat(2, 1fr)
            grid-gap: 10px
            +s(s)
                grid-template-columns: 1fr

            button:first-child
                cursor: pointer
                display: flex
                align-items: center
                justify-content: center
                gap: 5px
                border-radius: 5px
                height: 40px
                background: #059d89
                transition: all 0.5s
                +s(m)
                    height: 35px

                span
                    font-weight: 500
                    letter-spacing: 0.01em
                    color: #fff
                    +f(12px, 14px)

                img
                    +s(m)
                        width: 14px
                        height: 14px

                &:hover
                    background: #1B2932

            button:last-child
                cursor: pointer
                border: 1px solid #059d89
                border-radius: 5px
                height: 40px
                transition: all 0.5s
                +s(m)
                    height: 35px

                span
                    font-weight: 500
                    letter-spacing: 0.01em
                    color: #059d89
                    +f(12px, 14px)

                &:hover
                    background: #059d89
                    span
                        color: #fff
</style>