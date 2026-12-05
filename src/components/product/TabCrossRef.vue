<script>

</script>

<template lang="pug">
    div.crossref-page
        h2 Кросс-коды и взаимозаменяемость
        p.subtitle Сопоставление оригинальных номеров и доступных аналогов.
        div.search
            input.search-input(type="text", placeholder="Введите OEM-номер, например 0 445 120 007")
            button.find-btn 
                img(src="assets/images/search.svg")
                span Найти
        table.crossref
            thead
                tr
                    th Производитель
                    th Оригинальный номер
                    th Аналог / артикул
            tbody
                tr
                    td Bosch
                    td 0 445 120 007
                    td АЗПИ-123
                tr
                    td Denso
                    td 095000-123
                    td АЗПИ-123
                tr
                    td Wuxi Weifu
                    td WF-456
                    td АЗПИ-123
</template>

<style lang="sass" scoped>
    div.crossref-page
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

        table.crossref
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
