<template lang="pug">
    div.payment-page
        h2 Оплата и доставка
        table.delivery
            thead
                tr
                    th Служба доставки
                    th Стоимость доставки
                    th Срок доставки
            tbody
                tr.row--first
                    td Самовывоз
                    td 0 ₽
                    td от 1 дня
                tr.row--second
                    td Доставка собственным транспортом
                    td 0 ₽ (при заказе товаров на сумму более 25 000 ₽)
                    td от 5 дней
                tr.row--first
                    td Срочная доставка ТК
                    td Рассчитывается индивидуально
                    td от 1 дня

        div.info-grid
            div.info-card
                div.number 01
                div.content
                    span.title Оплата
                    span.text Безналичный расчёт, работа по тендеру и индивидуальные условия оплаты.
            div.info-card
                div.number 02
                div.content
                    span.title Сроки поставки
                    span.text Со склада в Барнауле — ориентировочно 1–3 дня. Срок подтверждается менеджером.
            div.info-card
                div.number 03
                div.content
                    span.title Доставка по России
                    span.text СДЭК, Деловые Линии, ПЭК. Доступность способов зависит от региона.
            div.info-card
                div.number 04
                div.content
                    span.title Самовывоз
                    span.text Самовывоз со склада в Москве по предварительному согласованию.
</template>

<style lang="sass" scoped>
    div.payment-page
        h2
            font-weight: 500
            font-size: 28px
            color: #000
            margin-bottom: 20px
            +s(m)
                display: none

        table.delivery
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

        div.info-grid
            display: grid
            grid-template-columns: repeat(2, 1fr)
            grid-gap: 20px
            +s(s)
                grid-template-columns: 1fr
                grid-gap: 10px

            div.info-card
                display: grid
                grid-template-columns: max-content 1fr
                align-items: center
                gap: 16px
                padding: 20px
                background: white
                border-radius: 12px
                +s(m)
                    padding: 15px

                div.number
                    display: grid
                    align-items: center
                    justify-items: center
                    width: 36px
                    height: 36px
                    border-radius: 50%
                    background: #eaf1f7
                    font-weight: 600
                    text-align: center
                    color: #778493
                    +f(14px, 16px)

                div.content
                    display: grid
                    grid-gap: 5px
                    span.title
                        font-weight: 500
                        color: #000
                        +f(14px, 16px)
                    span.text
                        font-weight: 400
                        color: #778493
                        +f(12px, 14px)
</style>
