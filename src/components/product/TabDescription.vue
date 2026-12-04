<template lang="pug">
    div.description-page
        p Распылитель АЗПИ-123 предназначен для установки в форсунки топливных систем Common Rail. Деталь обеспечивает точное дозирование и распыление топлива, помогая поддерживать стабильную работу двигателя. Перед покупкой рекомендуется проверить совместимость по OEM-номеру.

        h2 Ключевые особенности
        div.features
            div.feature-item
                div.number 01
                div.content
                    span.title Точная геометрия распылителя
                    span.text Для правильной работы топливной системы
            div.feature-item
                div.number 02
                div.content
                    span.title Износостойкий материал
                    span.text Легированная сталь
            div.feature-item
                div.number 03
                div.content
                    span.title Подбор по кросс-кодам
                    span.text Сверка с номерами Bosch и Denso

        h2 Сценарии использования
        ul.use-cases
            li Плановое обслуживание и ремонт форсунок Common Rail
            li Замена изношенного или повреждённого распылителя
            li Подбор аналога по оригинальному номеру
</template>

<style lang="sass" scoped>
    div.description-page
        p
            opacity: 0.8
            margin-bottom: 30px
            max-width: 900px
            +s(m)
                margin-bottom: 20px

        h2
            font-weight: 600
            color: #000
            margin-bottom: 20px
            +f(15px, 21px)
            +s(m)
                margin-bottom: 15px

        div.features
            display: grid
            grid-template-columns: repeat(3, 1fr)
            grid-gap: 20px
            margin-bottom: 30px
            +s(m)
                grid-template-columns: 1fr
                grid-gap: 10px
                margin-bottom: 20px

            div.feature-item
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

        h2
            margin-bottom: 15px

        ul.use-cases
            list-style: none
            padding: 0
            margin: 0
            display: grid
            grid-gap: 10px
            li
                position: relative
                padding-left: 15px
                font-weight: 400
                font-size: 16px
                line-height: 130%
                color: #778493
                +f(12px, 16px)
                +s(m)
                    padding-left: 10px

                &:before
                    content: ''
                    position: absolute
                    left: 0
                    top: 0.5em
                    width: 5px
                    height: 5px
                    border-radius: 50%
                    background: #778493
                    +s(m)
                        width: 3px
                        height: 3px
</style>
