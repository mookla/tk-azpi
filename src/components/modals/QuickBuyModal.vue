<script>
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
</script>

<template lang="pug">
    div.quickBuyModal
        button.close
            img(src="assets/images/modal_cross.svg", alt="Закрыть").closeIcon
        div.buyState
            h2 Купить в 1 клик
            div.product
                img.productImg(src="", alt="").productThumb
                div.productInfo
                    span.productName
                    span.productArticle
                        span.articleIcon(data-article="")
                            include ../../assets/images/copy_2.svg
                        div.subtext
                            span Артикул: 
                            span.articleText
                span.productPrice
            form
                label
                    input(type="text", placeholder="ФИО*", required)
                label
                    input(type="tel", placeholder="Телефон*", required)
                label.checkbox
                    input(type="checkbox", required)
                    div.tick
                        include ../../assets/images/tick.svg
                    span
                        | Согласен на обработку
                        a(href="#") персональных данных
                button.submit Отправить заявку
        div.successState
            img(src="assets/images/success.svg", alt="Успех").successIcon
            h2 Спасибо за ваш запрос!
            p Запрос успешно отправлен. Наш специалист свяжется с вами в ближайшее время.
            button.back Вернуться на сайт
</template>

<style lang="sass" scoped>
    div.quickBuyModal
        display: none
        background: #fff
        border-radius: 16px
        padding: 40px 30px
        max-width: 600px
        width: 100%
        position: relative
        max-height: 90vh
        overflow-y: auto
        border-radius: 12px
        +s(m)
            padding: 30px 20px

        &.visible
            display: block

        h2
            font-weight: 500
            line-height: 130%
            color: #000
            margin-bottom: 16px
            +f(24px, 32px)

        button.close
            position: absolute
            top: 30px
            right: 30px
            background: none
            border: none
            cursor: pointer
            padding: 0
            transition: opacity 0.3s
            +s(m)
                top: 20px
                right: 20px

            &:hover
                opacity: 0.6

            img.closeIcon
                width: 20px
                height: 20px
                +s(m)
                    width: 11px
                    height: 11px

        div.buyState
            display: block
            opacity: 1
            transition: opacity 0.3s ease

        div.product
            position: relative
            display: grid
            align-items: start
            grid-template-columns: max-content 1fr max-content
            grid-gap: 15px
            margin-bottom: 30px
            +s(m)
                margin-bottom: 15px
                grid-gap: 12px
                padding-left: calc(76px + 15px)
            +s(s)
                grid-template-columns: 1fr

            img.productImg
                width: 76px
                height: 76px
                border-radius: 8px
                background: #F9F9F9
                object-fit: contain
                +s(m)
                    position: absolute
                    top: 0
                    left: 0

            div.productInfo
                display: grid
                grid-gap: 12px

                span.productName
                    font-weight: 500
                    font-size: 16px
                    line-height: 130%
                    color: #000
                    opacity: 0.8

                span.productArticle
                    display: grid
                    grid-auto-flow: column
                    grid-auto-columns: max-content
                    align-items: center
                    grid-gap: 5px
                    font-weight: 400
                    font-size: 14px
                    color: #778493

                    .articleIcon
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


            span.productPrice
                font-weight: 600
                font-size: 20px
                color: #000

        form
            display: grid
            grid-gap: 15px
            +s(m)
                grid-gap: 10px

            label
                input[type="text"],
                input[type="tel"]
                    width: 100%
                    border: 1px solid rgba(0, 0, 0, 0.2)
                    border-radius: 5px
                    background: #fff
                    padding: 13px 20px
                    +s(m)
                        padding: 11px 15px
                    &::placeholder
                        color: rgba(0, 0, 0, 0.5)

                &.checkbox
                    cursor: pointer
                    display: grid
                    align-items: center
                    grid-template-columns: max-content 1fr
                    grid-gap: 10px
                    font-size: 13px
                    color: #666

                    input
                        display: none
                        &:checked + div.tick
                            background: #1B2932

                    div.tick
                        display: grid
                        align-items: center
                        justify-items: center
                        border: 1px solid #00000066
                        border-radius: 5px
                        width: 20px
                        height: 20px

                        img
                            width: 12px
                            height: 12px

                    span
                        font-size: 13px
                        color: #666
                        a
                            color: #01579b
                            text-decoration: underline
                            &:hover
                                text-decoration: none

            button.submit
                height: 48px
                width: max-content
                background: #01579b
                border: none
                border-radius: 5px
                font-weight: 500
                font-size: 14px
                line-height: 130%
                color: #fff
                cursor: pointer
                transition: background 0.3s
                margin-top: 10px
                padding: 11px 26px
                +s(m)
                    height: 40px
                &:hover
                    background: #1B2932

        div.successState
            display: none
            text-align: center
            opacity: 0
            transition: opacity 0.3s ease

            img.successIcon
                width: 64px
                height: 64px
                margin-bottom: 24px
                +s(m)
                    width: 80px
                    height: 80px
                    margin-bottom: 30px

            h2
                margin-bottom: 12px

            p
                font-size: 14px
                color: #888
                text-align: center
                line-height: 1.5
                margin-bottom: 24px
                +s(m)
                    margin-bottom: 30px

            button.back
                width: 100%
                height: 48px
                background: #01579b
                border: none
                border-radius: 8px
                color: #fff
                font-weight: 500
                font-size: 14px
                cursor: pointer
                transition: background 0.3s
                +s(m)
                    height: 44px
                &:hover
                    background: #1B2932

        &.success
            div.buyState
                display: none

            div.successState
                display: block
                opacity: 1
</style>
