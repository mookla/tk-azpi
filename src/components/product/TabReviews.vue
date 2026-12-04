<script>
document.querySelectorAll('.star').forEach(star => {
    star.addEventListener('click', () => {
        const reviewForm = star.closest('.review-form');
        if (!reviewForm) return;
        const stars = reviewForm.querySelectorAll('.star');
        const ratingInput = reviewForm.querySelector('input.rating-value');
        const clickedIndex = Array.from(stars).indexOf(star);
        stars.forEach((s, i) => {
            s.classList.toggle('filled', i <= clickedIndex);
        });
        if (ratingInput) {
            ratingInput.value = clickedIndex + 1;
        }
    });
});

document.querySelectorAll('.show-more-reviews').forEach(btn => {
    btn.addEventListener('click', () => {
        const hidden = btn.closest('.reviews-container').querySelector('.hidden-reviews');
        if (hidden) {
            hidden.classList.toggle('visible');
            btn.textContent = hidden.classList.contains('visible') ? 'Скрыть' : 'Показать ещё 40';
        }
    });
});

const leaveReviewBtn = document.querySelector('.leave-review');
if (leaveReviewBtn) {
    const productPage = document.querySelector('.reviews-page');
    const productTitle = productPage?.closest('section.title')?.querySelector('h1')?.textContent?.trim();
    leaveReviewBtn.addEventListener('click', () => {
        window.dispatchEvent(new CustomEvent('openReview', {
            detail: { name: productTitle }
        }));
    });
}
</script>

<template lang="pug">
    div.reviews-page
        div.reviews-layout
            div.reviews-list
                h2 Отзывы
                div.review
                    div.user
                        span.name Семён
                        div.rating
                            div.stars
                                img(src="assets/images/star.svg")
                                img(src="assets/images/star.svg")
                                img(src="assets/images/star.svg")
                                img(src="assets/images/star.svg")
                                img(src="assets/images/star.svg")
                            span.rating 5
                        span.date 19 октября 2024
                    p.text Подобрали распылитель по OEM-номеру. Деталь подошла, заказ отправили быстро.
                div.review
                    div.user
                        span.name Анна
                        div.rating
                            div.stars
                                img(src="assets/images/star.svg")
                                img(src="assets/images/star.svg")
                                img(src="assets/images/star.svg")
                                img(src="assets/images/star.svg")
                                img(src="assets/images/star.svg")
                            span.rating 5
                        span.date 19 октября 2024
                    p.text Подобрали распылитель по OEM-номеру. Деталь подошла, заказ отправили быстро.
                    div.images
                        div.img-item: img(src="../../assets/images/product.webp", alt="Фото")
                        div.img-item: img(src="../../assets/images/product.webp", alt="Фото")
                        div.img-item: img(src="../../assets/images/product.webp", alt="Фото")
                div.review
                    div.user
                        span.name Анна
                        div.rating
                            div.stars
                                img(src="assets/images/star.svg")
                                img(src="assets/images/star.svg")
                                img(src="assets/images/star.svg")
                                img(src="assets/images/star.svg")
                                img(src="assets/images/star.svg")
                            span.rating 5
                        span.date 19 октября 2024
                    p.text Подобрали распылитель по OEM-номеру. Деталь подошла, заказ отправили быстро.
                    div.images
                        div.img-item: img(src="../../assets/images/product.webp", alt="Фото")
                button.show-more-reviews Показать ещё 40
                div.pagination
                    span.current 1
                    a(href="#") 2
                    a(href="#") 3
                    a(href="#") 4
                    a(href="#") 5
                    span ...
                    a(href="#") 50
                    a(href="#") ›

            div.rating-summary
                div.rating-big
                    span.value 5.0
                    div.rating-row
                        div.stars
                            span.star.filled
                            span.star.filled
                            span.star.filled
                            span.star.filled
                            span.star.filled
                        a(href="#").count 14 отзывов
                button.leave-review Оставить отзыв
                div.rating-bars
                    div.bar-row
                        div.stars
                            span.star.filled
                            span.star.filled
                            span.star.filled
                            span.star.filled
                            span.star.filled
                        a(href="#").count 14 отзывов
                    div.bar-row
                        div.stars
                            span.star.filled
                            span.star.filled
                            span.star.filled
                            span.star.filled
                            span.star
                        a(href="#").count 14 отзывов
                    div.bar-row
                        div.stars
                            span.star.filled
                            span.star.filled
                            span.star.filled
                            span.star
                            span.star
                        a(href="#").count 14 отзывов
                    div.bar-row
                        div.stars
                            span.star.filled
                            span.star.filled
                            span.star
                            span.star
                            span.star
                        a(href="#").count 14 отзывов
                    div.bar-row
                        div.stars
                            span.star.filled
                            span.star
                            span.star
                            span.star
                            span.star
                        a(href="#").count 14 отзывов
</template>

<style lang="sass" scoped>
    div.reviews-page
        div.reviews-layout
            display: grid
            grid-template-columns: 1fr 460px
            grid-gap: 40px
            +s(m)
                grid-template-columns: 1fr
                grid-gap: 30px

            div.reviews-list
                +s(m)
                    order: 2
                    
                h2
                    font-weight: 500
                    font-size: 28px
                    color: #000
                    margin-bottom: 30px
                    +s(m)
                        display: none

                div.review
                    padding-bottom: 30px
                    margin-bottom: 30px
                    border-bottom: 1px solid #e8e8e8
                    +s(m)
                        padding-bottom: 20px
                        margin-bottom: 20px

                    &:last-child
                        border-bottom: unset

                    div.user
                        display: flex
                        align-items: center
                        gap: 20px
                        margin-bottom: 16px
                        +s(m)
                            margin-bottom: 20px

                        span.name
                            font-weight: 500
                            line-height: 130%
                            color: #000
                            +f(16px, 20px)

                        div.rating
                            display: grid
                            grid-auto-flow: column
                            align-items: center
                            grid-gap: 7px

                            div.stars
                                display: grid
                                grid-auto-flow: column
                                grid-auto-columns: max-content
                                grid-gap: 3px

                            span.rating
                                font-weight: 400
                                line-height: 130%
                                color: #000
                                +f(14px, 16px)

                        span.date
                            font-weight: 400
                            line-height: 130%
                            color: #778493
                            +f(14px, 16px)

                    p.text
                        font-weight: 400
                        line-height: 130%
                        color: #000

                    div.images
                        display: flex
                        gap: 15px
                        margin-top: 20px
                        +s(m)
                            gap: 10px

                        div.img-item
                            width: 100px
                            height: 100px
                            border-radius: 5px
                            overflow: hidden
                            background: white
                            padding: 15px
                            +s(m)
                                width: 72px
                                height: 72px
                            img
                                width: 100%
                                height: 100%
                                object-fit: cover

                button.show-more-reviews
                    display: block
                    width: 100%
                    padding: 12px 24px
                    background: #f0f0f0
                    border-radius: 0 0 20px 20px
                    font-weight: 600
                    line-height: 130%
                    color: #000
                    cursor: pointer
                    margin-top: 30px
                    text-align: center
                    +f(12px, 14px)
                    +s(m)
                        margin-top: 20px

                div.pagination
                    display: flex
                    align-items: center
                    gap: 15px
                    margin-top: 40px
                    justify-content: center
                    +s(m)
                        margin-top: 20px
                    span.current
                        font-weight: 600
                        color: #059d89
                        +f(12px, 14px)
                    a
                        font-weight: 600
                        line-height: 130%
                        letter-spacing: 0.01em
                        text-transform: uppercase
                        color: #000
                        text-decoration: none
                        +f(12px, 14px)
                        &:hover
                            color: #059d89
                    span.dots
                        color: #b8b8b8
                        +f(12px, 14px)

            div.rating-summary
                +s(m)
                    order: 1
                div.rating-big
                    margin-bottom: 20px

                    span.value
                        display: block
                        font-weight: 500
                        line-height: 120%
                        color: #000
                        margin-bottom: 10px
                        +f(32px, 40px)
                        +s(m)
                        margin-bottom: 6px

                    div.rating-row
                        display: grid
                        align-items: center
                        grid-template-columns: 1fr max-content
                        margin-bottom: 20px

                        div.stars
                            display: grid
                            grid-auto-flow: column
                            grid-auto-columns: max-content
                            grid-gap: 4px

                            span.star
                                width: 26px
                                height: 26px
                                background: #778493
                                -webkit-mask: url("../../assets/images/star.svg") center / contain no-repeat
                                mask: url("../../assets/images/star.svg") center / contain no-repeat
                                opacity: 0.5
                                &.filled
                                    background: #01579B
                                    opacity: 1

                button.leave-review
                    display: block
                    width: 100%
                    padding: 12px
                    background: #01579b
                    color: #fff
                    border: none
                    border-radius: 5px
                    font-weight: 600
                    font-size: 14px
                    letter-spacing: 0.01em
                    cursor: pointer
                    transition: background 0.3s
                    margin-bottom: 24px
                    &:hover
                        background: #1e3a8a

                div.rating-bars
                    div.bar-row
                        display: flex
                        align-items: center
                        justify-content: space-between
                        margin-bottom: 8px

                        div.stars
                            display: grid
                            grid-auto-flow: column
                            grid-auto-columns: max-content
                            grid-gap: 2px

                            span.star
                                width: 15px
                                height: 15px
                                background: #778493
                                -webkit-mask: url("../../assets/images/star.svg") center / contain no-repeat
                                mask: url("../../assets/images/star.svg") center / contain no-repeat
                                opacity: 0.5
                                &.filled
                                    background: #01579B
                                    opacity: 1

        a.count
            font-weight: 400
            line-height: 130%
            text-decoration: underline
            text-decoration-skip-ink: none
            color: #000
            +f(12px, 14px)
            &:hover
                text-decoration: none
</style>
