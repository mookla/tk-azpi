<template lang="pug">
    section.catalog-info
        div.container
            h1 Разновидности датчиков предельного уровня

            p.description В каталоге представлены запасные части и комплектующие для дизельных двигателей и топливных систем. Здесь вы можете подобрать продукцию для обслуживания, ремонта и восстановления работоспособности оборудования. Мы предлагаем широкий ассортимент продукции для различных моделей и типов техники. Для удобного поиска используйте артикулы, OEM-номера и кросс-коды производителей.

            h2 Преимущества сотрудничества
            ul
                li
                    span.title Гарантия качества
                    span.text Проверенная продукция от надёжных поставщиков
                li
                    span.title Удобная доставка
                    span.text Отправка заказов по всей территории России
                li
                    span.title Помощь специалистов
                    span.text Консультации по подбору и совместности запчастей

            h2 Как подобрать подходящую деталь?
            ol.steps
                li Определите наименование необходимой запчасти
                li Уточните артикул или OEM-номер
                li Проверьте совместимость с оборудованием
                li Оформите заказ или отправьте запрос менеджеру

            h2 Основные характеристики
            table.specs
                thead
                    tr
                        th Параметр
                        th Значение
                tbody
                    tr
                        td Тип продукции
                        td Запасные части
                    tr
                        td Назначение
                        td Дизельные двигатели
                    tr
                        td Производитель
                        td АЗПИ
                    tr
                        td Совместимость
                        td По каталожному номеру
</template>

<style lang="sass" scoped>
    section.catalog-info
        margin-top: 60px
        margin-bottom: 60px
        +s(m)
            margin-top: 50px
            margin-bottom: 50px

        h1
            font-weight: 500
            line-height: 130%
            color: #000
            margin-bottom: 16px
            +f(24px, 32px)

        h2
            font-weight: 500
            line-height: 130%
            color: #000
            margin-bottom: 16px
            margin-top: 30px
            +f(18px, 24px)

        ul
            display: grid
            grid-gap: 10px
            li
                position: relative
                display: grid
                & > *:first-child
                    margin-left: 30px
                &::before
                    content: ''
                    display: block
                    width: 5px
                    height: 5px
                    background: black
                    border-radius: 50%
                    position: absolute
                    top: 0.5em
                    left: 10px
                span.title
                    font-weight: 500
                    font-size: 18px
                    line-height: 130%
                    color: #000
                    +f(16px, 18px)

        ol
            li
                list-style-type: decimal
                list-style-position: inside

        table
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
