<script>
let selectedRating = 0;

window.addEventListener('openReview', (e) => {
    const modal = document.querySelector('.reviewModal');
    const overlay = modal?.parentElement;
    if (!modal || !overlay) return;

    const data = e.detail;
    if (data?.name) {
        const productEl = modal.querySelector('span.reviewProduct');
        if (productEl) productEl.textContent = data.name;
    }

    selectedRating = 0;
    const stars = modal.querySelectorAll('.star');
    stars.forEach(s => s.classList.remove('active', 'hover'));

    modal.classList.add('visible');
    overlay.classList.add('visible');
    document.documentElement.style.overflow = 'hidden';
});

const stars = document.querySelectorAll('.reviewModal .star');
stars.forEach((star, index) => {
    star.addEventListener('click', () => {
        selectedRating = index + 1;
        stars.forEach((s, i) => {
            s.classList.toggle('active', i < selectedRating);
        });
    });

    star.addEventListener('mouseenter', () => {
        stars.forEach((s, i) => {
            s.classList.toggle('hover', i <= index);
        });
    });

    star.addEventListener('mouseleave', () => {
        stars.forEach(s => s.classList.remove('hover'));
    });
});

const uploadArea = document.querySelector('.reviewModal .uploadArea');
const uploadInput = document.querySelector('.reviewModal .uploadInput');

uploadArea?.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('dragover');
});

uploadArea?.addEventListener('dragleave', () => {
    uploadArea.classList.remove('dragover');
});

uploadArea?.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
    if (e.dataTransfer?.files?.length) {
        uploadArea.classList.add('hasFile');
    }
});

uploadInput?.addEventListener('change', () => {
    if (uploadInput.files?.length) {
        uploadArea.classList.add('hasFile');
    }
});
</script>

<template lang="pug">
    div.reviewModal
        button.close
            img(src="assets/images/modal_cross.svg", alt="Закрыть").closeIcon
        div.reviewState
            h2 Ваш отзыв о товаре
            span.reviewProduct Распылитель форсунки АЗПИ-123
            div.stars
                span.star(data-value="1")
                    img(src="assets/images/star.svg", alt="1")
                span.star(data-value="2")
                    img(src="assets/images/star.svg", alt="2")
                span.star(data-value="3")
                    img(src="assets/images/star.svg", alt="3")
                span.star(data-value="4")
                    img(src="assets/images/star.svg", alt="4")
                span.star(data-value="5")
                    img(src="assets/images/star.svg", alt="5")
            h3 Вам понравился заказ?
            div.inputs
                textarea.reviewComment(rows="4", placeholder="Комментарий")
                input.reviewInput(type="text", placeholder="Достоинства")
                input.reviewInput(type="text", placeholder="Недостатки")
            h3 Загрузите до 5 фото
            div.uploadArea
                input.uploadInput(type="file", multiple, accept="image/*")
                div.uploadContent
                    img(src="assets/images/upload.svg", alt="")
                    span.uploadText
                        | Нажмите, чтобы загрузить
                        |  или перетащите фото сюда
            button.submit Оставить отзыв
        div.successState
            img(src="assets/images/success.svg", alt="Успех").successIcon
            h2 Спасибо за ваш отзыв!
            p Ваш отзыв успешно отправлен. Мы опубликуем его после проверки.
            button.back Вернуться на сайт
</template>


<style lang="sass" scoped>
    div.reviewModal
        display: none
        background: #fff
        border-radius: 16px
        padding: 40px 30px
        max-width: 600px
        width: 100%
        position: relative
        max-height: 90vh
        overflow-y: auto
        border-radius: 12px
        +s(m)
            padding: 30px 20px

        &.visible
            display: block

        h2
            font-weight: 500
            line-height: 130%
            color: #000
            margin-bottom: 20px
            +f(24px, 32px)

        button.close
            position: absolute
            top: 30px
            right: 30px
            background: none
            border: none
            cursor: pointer
            padding: 0
            transition: opacity 0.3s
            +s(m)
                top: 20px
                right: 20px

            &:hover
                opacity: 0.6

            img.closeIcon
                width: 20px
                height: 20px
                +s(m)
                    width: 11px
                    height: 11px

        div.reviewState
            display: block
            opacity: 1
            transition: opacity 0.3s ease

        span.reviewProduct
            display: block
            font-weight: 400
            line-height: 130%
            color: #000
            opacity: 0.8
            margin-bottom: 30px
            +f(12px, 16px)
            +s(m)
                margin-bottom: 25px

        div.stars
            display: grid
            grid-auto-flow: column
            grid-auto-columns: max-content
            grid-gap: 8px
            margin-bottom: 30px

            span.star
                width: 34px
                height: 34px
                cursor: pointer
                display: flex
                align-items: center
                justify-content: center

                img
                    width: 100%
                    height: 100%
                    opacity: 0.3
                    transition: opacity 0.2s ease

                &.active img,
                &.hover img
                    opacity: 1

        h3
            display: block
            font-weight: 500
            line-height: 130%
            color: #000
            margin-bottom: 16px
            +f(14px, 20px)
            +s(m)
                margin-bottom: 10px

        div.inputs
            display: grid
            grid-gap: 10px
            margin-bottom: 30px
            +s(m)
                margin-bottom: 20px

        textarea.reviewComment
            width: 100%
            min-height: 100px
            padding: 12px 16px
            border: 1px solid #d0d0d0
            border-radius: 8px
            font-size: 14px
            color: #000
            outline: none
            resize: vertical
            font-family: inherit
            transition: border-color 0.3s
            font-weight: 400
            font-size: 14px
            &::placeholder
                color: rgba(0, 0, 0, 0.5)
            &:focus
                border-color: #059d89

        input.reviewInput
            width: 100%
            border: 1px solid rgba(0, 0, 0, 0.2)
            border-radius: 5px
            background: #fff
            padding: 13px 20px
            font-weight: 400
            font-size: 14px
            +s(m)
                padding: 11px 15px
            &::placeholder
                color: rgba(0, 0, 0, 0.5)

        div.uploadArea
            display: grid
            align-items: center
            justify-items: center
            border-radius: 5px
            width: 100%
            height: 120px
            background: #f5f5f5
            position: relative
            margin-bottom: 32px
            +s(m)
                margin-bottom: 20px
            &:hover
                border-color: #059d89
            &.dragover
                border-color: #059d89
                background: #e8f5f3
            &.hasFile
                border-color: #059d89
                background: #e8f5f3

            input.uploadInput
                position: absolute
                top: 0
                left: 0
                width: 100%
                height: 100%
                opacity: 0
                cursor: pointer

            div.uploadContent
                display: grid
                align-items: center
                grid-template-columns: max-content 1fr
                grid-gap: 15px

                svg.uploadIcon
                    width: 36px
                    height: 36px

                span.uploadText
                    font-weight: 400
                    font-size: 18px
                    line-height: 130%
                    color: #778493
                    max-width: 240px
                    +f(12px, 18px)

        button.submit
            cursor: pointer
            width: 100%
            height: 48px
            border-radius: 4px
            padding: 11px 29px
            height: 40px
            background: #01579b
            font-weight: 600
            font-size: 14px
            line-height: 130%
            letter-spacing: 0.01em
            color: #fff
            transition: background 0.3s

            &:hover
                background: #1B2932

        div.successState
            display: none
            text-align: center
            opacity: 0
            transition: opacity 0.3s ease

            img.successIcon
                width: 64px
                height: 64px
                margin-bottom: 24px
                +s(m)
                    width: 80px
                    height: 80px
                    margin-bottom: 30px

            h2
                margin-bottom: 12px

            p
                font-size: 14px
                color: #888
                text-align: center
                line-height: 1.5
                margin-bottom: 24px
                +s(m)
                    margin-bottom: 30px

            button.back
                width: 100%
                height: 48px
                background: #01579b
                border: none
                border-radius: 8px
                color: #fff
                font-weight: 500
                font-size: 14px
                cursor: pointer
                transition: background 0.3s
                +s(m)
                    height: 44px
                &:hover
                    background: #1B2932

        &.success
            div.reviewState
                display: none

            div.successState
                display: block
                opacity: 1
</style>
