<script>
import TabDescription from './TabDescription.vue';
import TabSpecs from './TabSpecs.vue';
import TabApplicable from './TabApplicable.vue';
import TabCrossRef from './TabCrossRef.vue';
import TabDocs from './TabDocs.vue';
import TabPayment from './TabPayment.vue';
import TabReviews from './TabReviews.vue';

const tabsContainer = document.querySelector('.tabs');
if (!tabsContainer) return;

tabsContainer.querySelectorAll('.tabs-header .tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const container = btn.closest('.tabs');
        if (!container) return;

        const target = btn.dataset.tab;
        const targetContent = container.querySelector(`.tab-content#${target}`);

        container.querySelectorAll('.tabs-header .tab-btn').forEach(b => b.classList.remove('active'));
        container.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));

        btn.classList.add('active');
        if (targetContent) targetContent.classList.add('active');
    });
});

tabsContainer.querySelectorAll('.tab-content > .tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const container = btn.closest('.tabs');
        if (!container) return;

        const target = btn.dataset.tab;
        const targetContent = container.querySelector(`.tab-content#${target}`);
        const isActive = targetContent.classList.contains('active');

        container.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));

        if (!isActive) {
            btn.classList.add('active');
            if (targetContent) targetContent.classList.add('active');
        }
    });
});
</script>

<template lang="pug">
    section.tabs
        div.container
            div.tabs
                div.tabs-header
                    div.tab-btn(data-tab="description").active Описание
                    div.tab-btn(data-tab="specs") Характеристики
                    div.tab-btn(data-tab="applicable") Применимость
                    div.tab-btn(data-tab="crossref") Кросс-коды
                    div.tab-btn(data-tab="docs") Документация
                    div.tab-btn(data-tab="payment") Оплата и доставка
                    div.tab-btn(data-tab="reviews") Отзывы
                div.tab-contents
                    div.tab-content#description.active
                        div.tab-btn(data-tab="description")
                            span.accordion-title Описание
                            img(src="assets/images/tab_accordion_arrow.svg")
                        div.tab-content-inner
                            div.wrap
                                TabDescription
                    div.tab-content#specs
                        div.tab-btn(data-tab="specs")
                            span.accordion-title Характеристики
                            img(src="assets/images/tab_accordion_arrow.svg")
                        div.tab-content-inner
                            div.wrap
                                TabSpecs
                    div.tab-content#applicable
                        div.tab-btn(data-tab="applicable")
                            span.accordion-title Применимость
                            img(src="assets/images/tab_accordion_arrow.svg")
                        div.tab-content-inner
                            div.wrap
                                TabApplicable
                    div.tab-content#crossref
                        div.tab-btn(data-tab="crossref")
                            span.accordion-title Кросс-коды
                            img(src="assets/images/tab_accordion_arrow.svg")
                        div.tab-content-inner
                            div.wrap
                                TabCrossRef
                    div.tab-content#docs
                        div.tab-btn(data-tab="docs")
                            span.accordion-title Документация
                            img(src="assets/images/tab_accordion_arrow.svg")
                        div.tab-content-inner
                            div.wrap
                                TabDocs
                    div.tab-content#payment
                        div.tab-btn(data-tab="payment")
                            span.accordion-title Оплата и доставка
                            img(src="assets/images/tab_accordion_arrow.svg")
                        div.tab-content-inner
                            div.wrap
                                TabPayment
                    div.tab-content#reviews
                        div.tab-btn(data-tab="reviews")
                            span.accordion-title Отзывы
                            img(src="assets/images/tab_accordion_arrow.svg")
                        div.tab-content-inner
                            div.wrap
                                TabReviews
</template>

<style lang="sass" scoped>
    section.tabs
        margin-top: 60px
        +s(m)
            margin-top: 30px
            
        div.container
            div.tabs-header
                width: 100%
                display: grid
                grid-auto-flow: column
                grid-auto-columns: max-content
                justify-content: space-between
                gap: 20px
                border-bottom: 1px solid rgba(0,0,0,0.2)
                margin-bottom: 30px
                +s(m)
                    display: none

                div.tab-btn
                    padding-bottom: 18px
                    font-weight: 400
                    font-size: 16px
                    color: #778493
                    cursor: pointer
                    border-bottom: 2px solid transparent
                    transition: all 0.3s
                    white-space: nowrap
                    &:hover
                        color: #01579b
                    &.active
                        font-weight: 600
                        border-bottom-color: #01579b
                        color: #01579b

            div.tab-content
                display: none
                +s(m)
                    display: grid
                    border-bottom: 1px solid rgba(0,0,0,0.2)
                    &:first-child
                        border-top: 1px solid rgba(0,0,0,0.2)
                    
                div.tab-btn
                    cursor: pointer
                    display: none
                    grid-template-columns: 1fr max-content
                    align-items: center
                    padding: 20px 0
                    font-weight: 400
                    font-size: 14px
                    line-height: 130%
                    letter-spacing: 0.01em
                    color: #778493
                    +s(m)
                        display: grid

                div.tab-content-inner
                    display: grid
                    grid-template-rows: 1fr
                    transition: grid-template-rows 0.3s ease
                    +s(m)
                        grid-template-rows: 0fr

                    div.wrap
                        overflow: hidden
                        & > div
                            padding-bottom: 20px

                &.active
                    display: block
                    +s(m)
                        div.tab-btn
                            font-weight: 600
                            font-size: 14px
                            line-height: 130%
                            letter-spacing: 0.01em
                            color: #01579b
                        div.tab-content-inner
                            grid-template-rows: 1fr

</style>
