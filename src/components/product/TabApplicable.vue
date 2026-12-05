<script>

</script>

<template lang="pug">
    div.applicable-page
        h2 Применимость
        p.subtitle Проверьте совместимость детали с вашей техникой перед оформлением заказа.
        div.search
            input.search-input(type="text", placeholder="Поиск по марке, модели или OEM-номеру")
            button.find-btn 
                img(src="assets/images/search.svg")
                span Найти
        table.applicable
            thead
                tr
                    th Марка техники
                    th Модели
                    th Двигатель / исполнение
            tbody
                tr
                    td КАМАЗ
                    td 65115, 65116, 65117
                    td Евро-4
                tr
                    td МАЗ
                    td 6430, 5440
                    td Евро-4
                tr
                    td МТЗ
                    td 82.1, 1221
                    td По каталогу
                tr
                    td ЯМЗ
                    td 7511, 236
                    td По каталогу
</template>

<style lang="sass" scoped>
    div.applicable-page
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
            margin-bottom: 30px
            +f(12px, 15px)
            +s(m)
                margin-bottom: 20px

        div.search
            display: grid
            grid-template-columns: 1fr max-content
            gap: 12px
            margin-bottom: 30px
            max-width: 660px
            +s(m)
                gap: 0px

            input.search-input
                height: 48px
                padding: 0 16px
                background: #FFFFFF
                border-radius: 5px
                &::placeholder
                    color: #778493
            button.find-btn
                display: grid
                align-items: center
                justify-items: center
                padding: 0 40px
                height: 48px
                background: #059d89
                color: #fff
                border-radius: 5px
                font-weight: 500
                font-size: 16px
                letter-spacing: 0.01em
                cursor: pointer
                transition: all 0.3s
                +s(m)
                    width: 48px
                    padding: 0

                &:hover
                    background: #1B2932

                img
                    display: none
                    +s(m)
                        display: block

                span
                    +s(m)
                        display: none

        table.applicable
            width: 100%
            border-collapse: collapse
            background: white
            border-radius: 5px
            overflow: clip
            thead
                tr
                    th
                        vertical-align: top
                        padding: 13px 18px
                        text-align: left
                        font-weight: 500
                        color: #000
                        background: #EDF2F7
                        +f(12px, 15px)
                        +s(m)
                            padding: 15px

            tbody
                tr
                    td
                        vertical-align: top
                        padding: 13px 18px
                        text-align: left
                        font-weight: 400
                        color: #000
                        +f(12px, 15px)
                        +s(m)
                            padding: 15px

                        &:not(:last-child)
                            border-right: 1px solid #e0e0e0
                    
                    &:nth-child(2n - 1)
                        td
                            background: #fafbfc
</style>
