<script>
const slider = document.querySelector('.slider');
if (!slider) return;

const fill = document.querySelector('.slider-fill');
const thumbs = document.querySelectorAll('.slider-thumb');
const priceMin = document.getElementById('price-min');
const priceMax = document.getElementById('price-max');

const MIN = 0;
const MAX = 50000;
const STEP = 100;

let minVal = MIN;
let maxVal = MAX;
let activeThumb = null;

function formatPrice(value) {
    return value.toLocaleString('ru-RU') + ' ₽';
}

function updateSlider() {
    const minPercent = ((minVal - MIN) / (MAX - MIN)) * 100;
    const maxPercent = ((maxVal - MIN) / (MAX - MIN)) * 100;

    fill.style.left = minPercent + '%';
    fill.style.width = (maxPercent - minPercent) + '%';

    thumbs.forEach(thumb => {
        const handle = thumb.dataset.handle;
        const percent = handle === 'min' ? minPercent : maxPercent;
        thumb.style.left = percent + '%';
    });
}

function handleThumbMove(e) {
    e.preventDefault();
    const rect = slider.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    let percent = (clientX - rect.left) / rect.width;
    percent = Math.max(0, Math.min(1, percent));

    const value = Math.round(percent * (MAX - MIN) / STEP) * STEP + MIN;

    if (activeThumb.dataset.handle === 'min') {
        minVal = Math.min(value, maxVal - STEP);
    } else {
        maxVal = Math.max(value, minVal + STEP);
    }

    priceMin.value = minVal;
    priceMax.value = maxVal;
    updateSlider();
}

function handleThumbEnd() {
    if (activeThumb) {
        activeThumb.classList.remove('active');
        activeThumb = null;
    }
    document.removeEventListener('mousemove', handleThumbMove);
    document.removeEventListener('mouseup', handleThumbEnd);
    document.removeEventListener('touchmove', handleThumbMove);
    document.removeEventListener('touchend', handleThumbEnd);
}

thumbs.forEach(thumb => {
    function startDrag(e) {
        e.preventDefault();
        activeThumb = thumb;
        activeThumb.classList.add('active');
        document.addEventListener('mousemove', handleThumbMove);
        document.addEventListener('mouseup', handleThumbEnd);
        document.addEventListener('touchmove', handleThumbMove, { passive: false });
        document.addEventListener('touchend', handleThumbEnd);
    }

    thumb.addEventListener('mousedown', startDrag);
    thumb.addEventListener('touchstart', startDrag, { passive: false });
});

priceMin.addEventListener('input', () => {
    let val = parseInt(priceMin.value) || MIN;
    val = Math.max(MIN, Math.min(val, maxVal - STEP));
    val = Math.round(val / STEP) * STEP;
    minVal = val;
    priceMin.value = val;
    updateSlider();
});

priceMax.addEventListener('input', () => {
    let val = parseInt(priceMax.value) || MAX;
    val = Math.max(minVal + STEP, Math.min(val, MAX));
    val = Math.round(val / STEP) * STEP;
    maxVal = val;
    priceMax.value = val;
    updateSlider();
});

updateSlider();

const btn = document.getElementById('show-more-btn');
const wrapper = document.getElementById('more-filters');
if (btn && wrapper) {
    btn.addEventListener('click', () => {
        const isOpen = wrapper.classList.toggle('open');
        btn.textContent = isOpen ? 'Скрыть' : 'Показать ещё 10';
    });
}


const filterCross = document.querySelector('div.filter button.close')
const filterOpen = document.querySelector('section.products div.container div.sorts div.filter')
const filterContent = document.querySelector('section.products div.container > div.filter')
filterCross.addEventListener('click', event => { filterContent.classList.remove('opened') })
filterOpen.addEventListener('click', event => { filterContent.classList.add('opened') })
</script>

<template lang="pug">
    mixin checkbox(name, text)
        label.checkbox
            input(type="checkbox", :name="name")
            div.tick
                include ../../assets/images/tick.svg
            span= text

    div.filter
        button.close
            img(src="assets/images/modal_cross.svg", alt="Закрыть").closeIcon
        div.title
            span Найдено 135 товаров
        div.categories
            h4 Категория
            a(href="#")
                img(src="assets/images/back_arrow.svg")
                span Все категории
            a(href="#")
                img(src="assets/images/back_arrow.svg")
                span Система впрыска Common Rail
            a(href="#").unknown
                span ТНВД
        div.group_main
            +checkbox('stock', 'Товары в наличии')
            +checkbox('new', 'Новинки')
            +checkbox('discount', 'По акции')
        div.price
            h4 Цена, ₽
            div.price-inputs
                div.input-wrapper
                    span.prefix от
                    input#price-min(type="number", min="0", step="100", value="0")
                div.input-wrapper
                    span.prefix до
                    input#price-max(type="number", min="0", step="100", value="50000")
            div.slider-container
                div.slider
                    div.slider-track
                        div.slider-fill
                    div.slider-thumb(data-handle="min")
                    div.slider-thumb(data-handle="max")
        div.group
            h4 По применимости
            +checkbox('use', 'КАМАЗ')
            +checkbox('use', 'МАЗ')
            +checkbox('use', 'МТЗ')
            +checkbox('use', 'ГАЗ')
            div.more(id="more-filters")
                div.inner
                    +checkbox('use', 'ЗИЛ')
                    +checkbox('use', 'УРАЛ')
                    +checkbox('use', 'КАМАЗ-Мастер')
                    +checkbox('use', 'БелАЗ')
                    +checkbox('use', 'ЧЗ')
            span.more-btn(id="show-more-btn") Показать ещё 10
        div.group
            h4 По бренду
            +checkbox('brand', 'АЗПИ')
            +checkbox('brand', 'Wuxi Weifu')
            +checkbox('brand', 'Mashida')
            +checkbox('brand', 'YANGZHOU WEIYE')
        div.group
            h4 По типу техники
            +checkbox('type', 'Грузовые')
            +checkbox('type', 'Сельхоз')
            +checkbox('type', 'Спецтехника')
            +checkbox('type', 'Пассажирские')
        div.group
            h4 Оригинальность
            +checkbox('type', 'Оригинал')
            +checkbox('type', 'Аналог')
        button Показать 1000 товаров
</template>

<style lang="sass" scoped>
    div.filter
        position: relative
        display: grid
        grid-gap: 20px
        transition: opacity 0.3s
        +s(l)
            position: fixed
            top: 0
            left: 0
            background: white
            z-index: 10
            padding: 25px 20px
            width: 100%
            height: 100%
            overflow-y: auto
            opacity: 0
            pointer-events: none

        &.opened
            opacity: 1
            pointer-events: auto

        button.close
            position: absolute
            top: 20px
            right: 20px
            background: none
            border: none
            cursor: pointer
            padding: 0
            display: none
            transition: opacity 0.3s
            +s(m)
                display: block

            &:hover
                opacity: 0.6

            img.closeIcon
                width: 20px
                height: 20px

        div.title
            max-height: 20px
            font-weight: 600
            font-size: 18px
            line-height: 130%
            color: #000
            +s(m)
                display: none
        h4
            font-weight: 500
            font-size: 15px
            color: #000
            margin-bottom: 5px

        & > *
            max-width: 300px
            +s(l)
                max-width: unset

        div.categories
            display: grid
            grid-gap: 10px
            border-top: 1px solid rgba(0,0,0,0.2)
            border-bottom: 1px solid rgba(0,0,0,0.2)
            padding-top: 20px
            padding-bottom: 20px
            +s(m)
                border-top: unset
                &::before
                    content: 'Фильтр'
                    font-weight: 500
                    font-size: 20px
                    line-height: 130%
                    color: #1b2745
                    margin-bottom: 10px
            h4
                margin-bottom: 5px
            a
                display: grid
                align-items: center
                grid-template-columns: max-content 1fr
                grid-gap: 10px
            a.unknown
                border-radius: 5px
                width: 100%
                height: 38px
                background: #eceef1
                padding: 10px 15px
                font-weight: 500
                font-size: 14px
                color: #000
                margin-left: 14px
        div.group_main
            display: grid
            grid-gap: 15px
            span
                font-weight: 500
                font-size: 14px
                line-height: 130%
                color: #000
        div.group
            display: grid
            grid-gap: 10px
            div.more
                display: grid
                grid-gap: 10px
                grid-template-rows: 0fr
                transition: grid-template-rows 0.3s ease
                &.open
                    grid-template-rows: 1fr
                    & + span.more-btn
                        margin-top: 5px
                div.inner
                    overflow: hidden
                    display: grid
                    grid-gap: 10px
            span.more-btn
                display: block
                margin-top: -5px
                font-weight: 600
                font-size: 12px
                line-height: 130%
                letter-spacing: 0.01em
                text-decoration: underline
                text-decoration-skip-ink: none
                color: #059d89
                cursor: pointer

        div.price
            display: grid
            grid-gap: 10px

            h4
                margin-bottom: 0

            div.price-inputs
                display: flex
                align-items: center
                gap: 7px

                div.input-wrapper
                    position: relative
                    flex: 1

                    span.prefix
                        position: absolute
                        left: 12px
                        top: 50%
                        transform: translateY(-50%)
                        color: #b8b8b8
                        pointer-events: none
                        user-select: none
                        font-size: 14px
                        color: #000
                        opacity: 0.4

                    input
                        width: 100%
                        height: 38px
                        padding: 0 12px
                        padding-left: 34px
                        background: #eceef1
                        border-radius: 8px
                        font-size: 14px
                        color: #000
                        transition: border-color 0.3s

                        &:focus
                            outline: none
                            border-color: #059d89

            div.slider-container
                position: relative
                height: 40px
                padding: 0 5px

                div.slider
                    position: relative
                    height: 1px
                    margin-top: 12px

                    div.slider-track
                        position: absolute
                        width: 100%
                        height: 1px
                        background: #e8e8e8
                        border-radius: 3px
                        overflow: visible

                    div.slider-fill
                        position: absolute
                        height: 100%
                        background: #059d89
                        border-radius: 3px
                        transition: left 0.1s ease, width 0.1s ease

                    div.slider-thumb
                        position: absolute
                        width: 13px
                        height: 13px
                        background: #059D89
                        border-radius: 50%
                        top: 50%
                        transform: translate(-50%, -50%)
                        cursor: grab
                        z-index: 2
                        transition: box-shadow 0.2s

                        &:hover
                            box-shadow: 0 0 0 4px rgba(5, 157, 137, 0.2)

                        &:active
                            cursor: grabbing
                            box-shadow: 0 0 0 6px rgba(5, 157, 137, 0.3)

                        &.active
                            box-shadow: 0 0 0 6px rgba(5, 157, 137, 0.3)
        button
            border-radius: 5px
            height: 44px
            background: #01579b
            font-weight: 600
            font-size: 14px
            line-height: 130%
            letter-spacing: 0.01em
            color: #fff
            cursor: pointer
            transition: all 0.3s

            &:hover
                background: #1B2932
</style>
