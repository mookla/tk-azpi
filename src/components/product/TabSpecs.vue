<template lang="pug">
    div.specs-page
        h2 Технические характеристики
        table.specs
            thead
                tr
                    th Параметр
                    th Значение
            tbody
                tr
                    td Тип
                    td Распылитель форсунки
                tr
                    td Применение
                    td Common Rail
                tr
                    td Совместимость
                    td КАМАЗ Евро-4, МАЗ Евро-4
                tr
                    td Материал
                    td Легированная сталь
                tr
                    td Размеры
                    td Уточняются по спецификации
                tr
                    td Вес
                    td Уточняется по спецификации
</template>

<style lang="sass" scoped>
    div.specs-page
        h2
            font-weight: 500
            font-size: 28px
            color: #000
            margin-bottom: 20px
            +s(m)
                display: none

        table.specs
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
