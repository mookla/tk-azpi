<script>
window.addEventListener('openKpModal', () => {
    const modal = document.querySelector('.kpModal');
    const overlay = modal?.parentElement;
    if (!modal || !overlay) return;
    modal.classList.add('visible');
    overlay.classList.add('visible');
    document.documentElement.style.overflow = 'hidden';
});
</script>

<template lang="pug">
    div.kpModal
        button.close
            img(src="assets/images/modal_cross.svg", alt="Закрыть").closeIcon
        div.formState
            h2 Запросить КП
            form
                label
                    input(type="text", placeholder="ФИО*", required)
                label
                    input(type="email", placeholder="E-mail*", required)
                label
                    input(type="tel", placeholder="Телефон*", required)
                label
                    textarea(rows="4", placeholder="Ваш комментарий")
                label.checkbox
                    input(type="checkbox", required)
                    div.tick
                        include ../../assets/images/tick.svg
                    span
                        | Согласен на обработку
                        a(href="#") персональных данных
                button.submit Запросить КП
        div.successState
            img(src="assets/images/success.svg", alt="Успех").successIcon
            h2 Спасибо за ваш запрос!
            p Запрос на коммерческое предложение успешно отправлен. Наш специалист свяжется с вами, чтобы уточнить детали.
            button.back Вернуться на сайт
</template>

<style lang="sass" scoped>
    div.kpModal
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
            font-size: 32px
            line-height: 130%
            color: #000
            margin-bottom: 16px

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

        div.formState
            display: block
            opacity: 1
            transition: opacity 0.3s ease

        form
            display: grid
            grid-gap: 15px
            +s(m)
                grid-gap: 10px

            label
                input[type="text"],
                input[type="email"],
                input[type="tel"]
                    width: 100%
                    border: 1px solid rgba(0, 0, 0, 0.2)
                    border-radius: 5px
                    background: #fff
                    padding: 13px 20px
                    font-weight: 400
                    font-size: 14px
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
                &:hover
                    background: #1B2932

            textarea
                width: 100%
                min-height: 100px
                padding: 12px 16px
                border: 1px solid #d0d0d0
                border-radius: 8px
                font-size: 14px
                color: #000
                outline: none
                resize: vertical
                font-family: inherit
                transition: border-color 0.3s
                font-weight: 400
                font-size: 14px
                &::placeholder
                    color: rgba(0, 0, 0, 0.5)
                &:focus
                    border-color: #059d89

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
            div.formState
                display: none

            div.successState
                display: block
                opacity: 1
</style>
