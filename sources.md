# Sources and reference notes

## Business №2

Источник: `businesses_1-49_with_outreach.txt`, строка 2 — Jan Barber Club.

Подтверждённые данные: барбершоп в Москве, Головинское шоссе, 13, стр. 2, Головинский район, телефон `+7 977 266-69-36`, запись через Telegram-бот `https://t.me/JANBarberClub_bot`, рядом с метро «Водный стадион», мужские стрижки и уход.

Не добавлены без подтверждения: цены, график, мастера, отзывы, награды, фотографии работ и гарантии результата.

## Reference audit: VS/Goods

Источник: https://vs-goods.store/

Реально наблюдавшиеся основные блоки сверху вниз:

1. Fixed navigation: Menu, All assets, Account, cart.
2. Full-screen hero `.c-homepage-hero` with dark media, title and CTA.
3. Horizontal product rail `.home-products-push` / `.c-product-cards-slider`.
4. Split highlight `.c-collection-cards-highlight` with active 66% panel and quiet 34% panel.
5. Dark featuring/brand block `.c-featuring-logos`.
6. Grid-backed category selector `.c-categories-push`.
7. Dark free-products rail `.c-free-products-push`.
8. Newsletter/community block `.c-community-push`.
9. Creators marquee `.c-creators-push` with pill links.
10. Footer and contact modal.

Navigation links observed: `/shop/`, `/all-collections/`, `/how-it-works/`, `/about/`, `/showcase/`, `/lifetime/`, `/legal-center/` plus external social links.

## Measured reference tokens

- `Roobert`, mostly weight 500; hero title 30px / 1.25, product title 19px / 1, category title 80px / 1.1 at large screens.
- `--black_900: #222423`, `--grey_700: #f7f5f2`, `--beige: #e8e2d9`, `--pink_300: #f7a4d4`, `--blue_400: #5c8afd`, `--green_200: #79fba1`.
- `--site_padding: 2.4rem`, `--siteMaxSize: 192rem`.
- Main radii: 12px, 24px and pill `99.9rem`.
- Motion easings: `cubic-bezier(.5, 0, 0, 1)`, `cubic-bezier(.19, 1, .22, 1)`, `cubic-bezier(.23, 1, .32, 1)`.

## Motion inventory

- Nav: fixed at 12px; on scroll `.is-scrolled` switches the bar to transparent and left/right surfaces to frosted backgrounds with a 300ms backdrop transition.
- Menu: click trigger; plus rotates 45deg in 400ms, menu items reveal with 440ms `cubic-bezier(.5, 0, 0, 1)` transforms.
- CTA hover: text mask travels ±110% in 1s; replacement copy arrives after 200ms for 440ms.
- Product cards: image hover fades in and scales to 1.05 over 1.5s using ease-out-quint.
- Split cards: active panel expands from about 34% to 66%; background media fades in over 800ms with ease-out-expo.
- Categories: desktop links sit at 20% opacity and rise to 100% on hover; mobile removes the hover treatment.
- Creator pills: continuous linear marquee, 20s on reference; pill hover scale 1.05 over 400ms.

## Placeholder imagery

The four local JPG images in `assets/` are downloaded temporary visual concepts and do not claim to depict Jan Barber Club. Replace them with approved club photos before publication. The mobile hero uses a dedicated portrait crop `assets/hero-barber-mobile.jpg`.
