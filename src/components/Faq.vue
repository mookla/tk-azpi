<script>
document.querySelectorAll('section.faq div.item').forEach(item => {
    item.addEventListener('click', event => {
        item.classList.toggle('open')
    })
});
</script>

<template lang="pug">
    section.faq
        div.container
            h2 Часто задаваемые вопросы

            div.list

                div.item
                    div.header
                        span.question Как узнать, подходит ли запчасть для моей техники?
                        img(src="assets/images/accordion_arrow.svg").toggle

                    div.answer
                        div.inner
                            div.text
                                p В каталоге представлены запасные части и комплектующие для дизельных двигателей и топливных систем. Здесь вы можете подобрать продукцию для обслуживания, ремонта и восстановления работоспособности оборудования.

                div.item
                    div.header
                        span.question Можно ли заказать товар, которого нет в наличии?
                        img(src="assets/images/accordion_arrow.svg").toggle

                    div.answer
                        div.inner
                            div.text
                                p Вся продукция имеет сертификаты соответствия и паспорта качества. Подлинность каждой детали подтверждается документацией производителя.

                div.item
                    div.header
                        span.question Как осуществляется доставка?
                        img(src="assets/images/accordion_arrow.svg").toggle

                    div.answer
                        div.inner
                            div.text
                                p Отправка заказов осуществляется по всей территории России. Доставка выполняется транспортными компаниями-партнёрами в зависимости от региона и выбранного тарифа.

</template>

<style lang="sass" scoped>
    section.faq
        margin-top: 60px
        margin-bottom: 60px

        div.container
            display: grid
            grid-gap: 10px

        h2
            font-weight: 500
            font-size: 24px
            line-height: 130%
            color: #000

        div.list
            display: grid
            grid-gap: 10px

        div.item
            cursor: pointer
            border-radius: 5px
            padding: 15px 20px
            background: white
            &.open
                div.answer
                    grid-template-rows: 1fr

        div.header
            display: grid
            align-items: center
            grid-template-columns: 1fr max-content

        span.question
            font-weight: 500
            font-size: 18px
            line-height: 130%
            color: #000
        div.answer
            font-weight: 400
            font-size: 16px
            line-height: 130%
            color: #000
            display: grid
            grid-template-rows: 0fr
            transition: grid-template-rows 0.5s
        div.inner
            overflow: hidden
            div.text
                padding-top: 10px
        
</style>
