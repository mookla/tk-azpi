<script>
import ProductSwiper from '../components/ProductSwiper.vue';
import ProductTabs from '../components/product/ProductTabs.vue';
import ProductInfo from '../components/product/ProductInfo.vue';
import ProductGallery from '../components/product/ProductGallery.vue';
</script>

<template lang="pug">
    section.title
        div.container
            div.breadcrumbs
                a(href="#") Главная
                a(href="#") Каталог
                a(href="#") АЗПИ
                a(href="#") Система впрыска Common Rail
                a(href="#") ТНВД
                span Распылитель форсунки АЗПИ-123

    section.product
        div.container
            ProductGallery
            ProductInfo

    ProductTabs

    ProductSwiper(title="С этим товаром покупают", slides=5)
    ProductSwiper(title="Похожие товары", slides=3)
</template>

<style lang="sass" scoped>
    section.title
        margin-top: 32px
        margin-bottom: 40px
        +s(m)
            margin-top: 25px
            margin-bottom: 25px

        div.container
            display: grid
            grid-gap: 30px
            +s(m)
                grid-gap: 20px

            div.breadcrumbs
                display: flex
                flex-wrap: wrap
                gap: 10px
                +s(m)
                    gap: 5px
                a
                    color: #b8b8b8
                    transition: color 0.3s
                    &::after
                        content: '/'
                        padding-left: 10px
                        color: #b8b8b8 !important
                    &:hover
                        color: #01579b
                span
                    color: #01579b
            h1
                font-weight: 500
                font-size: 40px
                color: #000
                +f(36px, 40px)

    section.product
        margin-bottom: 60px
        +s(m)
            margin-bottom: 30px
        div.container
            display: grid
            grid-template-columns: minmax(auto, 620px) 1fr
            grid-gap: 30px
            align-items: start
            +s(l)
                grid-template-columns: repeat(2, 1fr)
            +s(m)
                grid-template-columns: 1fr
                grid-gap: 20px

</style>
