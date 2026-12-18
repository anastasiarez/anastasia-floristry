# Questions for Anastasia

Everything the site needs from her before launch. Agents: add new questions
here as they come up, and move answered ones to "Answered" with the answer and
date. Never fill a site fact from a guess; it waits here until she confirms.

Ukrainian version for sending to her is at the bottom.

## Open

### Photos (the biggest gap: every photo on the full site is a stand-in)

- [ ] 1 wide, high-quality photo for the top of each page (6 total: home,
      about, services, portfolio, contact, plus the call-to-action band).
- [ ] A portrait of her for the About page.
- [ ] 2 or 3 real weddings for the Portfolio, 3 or more photos each, with the
      venue name, area and season for each, and confirmation the couple agreed
      to be shown.
- [ ] One photo for each package (Signature Weddings, Intimate Celebrations).
- [ ] Original files, not Instagram exports (those are too small).

Sizes: `docs/photo-brief.md`. She drops originals into `incoming/`.

### Facts the site currently states (must be confirmed or corrected)

- [ ] "More than 150 weddings" (About, FAQ). True?
- [ ] Home city. The site assumes Brantford.
- [ ] Public email: `hello@anastasiafloristry.com` or her Gmail? Show a phone
      number, yes or no?
- [ ] Are the guest-count bands still current? Confirmed Dec 2026: full-service
      minimum $5,500, à la carte minimum $1,500. The first band is now shown as
      $5,500–$6,500 for 70 to 80 guests; the other bands are unchanged.
- [ ] "We reply within two business days."
- [ ] "Local growers wherever the season allows."
- [ ] "Arrangements are composted or rehomed after the event."
- [ ] "We avoid single-use floral foam."
- [ ] Booking process: enquiry, call, written proposal, signed agreement and
      deposit. Correct?
- [ ] "Dates book up well ahead, particularly through summer and early
      autumn." True for her?

### Content only she can give

- [ ] 2 or 3 real client quotes, with permission to publish and the name to
      show.
- [ ] Approve the About story (drafted from her old site): rural Ukraine,
      gardens, corporate career, then floristry.

### Setup only she (or Oleh) can do

- [ ] Contact form email: set `RESEND_API_KEY` and `RESEND_FROM` in the Vercel
      project settings (probably not set yet), then send one real test
      enquiry. Until then the form shows "not configured" and logs enquiries
      on the server only. Launch blocker.

### Decisions

- [ ] Brand book says her main clients are wedding planners; the site talks to
      couples. Keep it for couples, or add a section for planners?
- [ ] Estimate emails from the calculator now go to
      hello@anastasiafloristry.com. The contact form still goes to
      floweryoursoul@gmail.com. Should the contact form move there too?

### Price calculator

The calculator at `/price-your-wedding` uses the item prices supplied in
December 2026, the 25% design, delivery, setup and labour fee when the floral
subtotal is $5,500 or more, and an estimate email form. Still to confirm:

- [ ] Do the item prices include the vases, glass and candles named in the
      descriptions, or are those rented separately? The reference calculator
      shows a rental subtotal and rental fee; no rental rule was supplied, so
      those lines are not shown yet.
- [ ] Does the 25% fee apply to the full floral subtotal, including candles and
      bud vases, or only to flowers and installations?
- [ ] Should the estimate add HST or stay labelled "before tax"? The item
      prices, minimums and estimated range are shown before tax; no tax rate
      was supplied and none is calculated.
- [ ] When a range straddles $5,500 (for example $5,400 to $5,600), should the
      25% fee apply? The calculator currently applies it only when the low end
      of the range is at least $5,500.
- [ ] Should the calculator enforce the $1,500 à la carte minimum or the $5,500
      full-service minimum in the total, or show the calculated range with the
      pickup and delivery note? It currently shows the calculated range.
- [ ] The guest-count bands on `/services` and `/faq` now start at $5,500 for
      70 to 80 guests. Are the bands still current, or should the itemized
      calculator replace them?
- [ ] Is there a Zoom or booking link for the secondary call action? No booking
      URL was supplied, so the calculator links to `/contact` as "Arrange a call
      with Anastasia" rather than promising a Zoom booking.
- [ ] Is Intimate Celebrations priced separately? The published pricing covers
      full-service weddings only.

## Answered

(none yet)

---

## Українською (для надсилання)

**Фото** (зараз на сайті всі фото тимчасові):
- 1 широке якісне фото для верху кожної сторінки (6 штук).
- Твій портрет для сторінки «Про мене».
- 2–3 справжні весілля для портфоліо, по 3+ фото, з назвою локації, регіоном і сезоном. Чи погодились пари, щоб їх показували?
- По одному фото для кожного пакету (Signature Weddings, Intimate Celebrations).
- Оригінали файлів, не з Instagram (там замалі).

**Підтверди або виправ, що зараз написано на сайті:**
1. «Понад 150 весіль». Це правда?
2. Твоє місто. Зараз вказано Brantford.
3. Публічна пошта: hello@anastasiafloristry.com чи твій Gmail? Показувати телефон?
4. Чи актуальні діапазони за кількістю гостей? Підтверджено грудень 2026: мінімум повного сервісу $5,500, мінімум à la carte $1,500. Перший діапазон тепер $5,500–6,500 для 70–80 гостей; інші без змін.
5. «Відповідаємо протягом двох робочих днів».
6. «Місцеві фермери, коли дозволяє сезон».
7. «Композиції компостуються або передаються далі після події».
8. «Не використовуємо одноразову флористичну губку».
9. Процес: заявка, дзвінок, письмова пропозиція, договір і завдаток. Так?
10. «Дати бронюються заздалегідь, особливо влітку та на початку осені». Так?

**Тільки ти можеш дати:**
- 2–3 справжні відгуки клієнтів, з дозволом і іменем.
- Затвердити історію «Про мене» (село в Україні, сади, корпоративна робота, потім флористика).

**Калькулятор ціни** (оновлено грудень 2026: ціни на позиції, 25% за дизайн, доставку, монтаж і працю, якщо сума квітів від $5,500; форма для надсилання кошторису):
- Чи входять у ціни вази, скло та свічки, вказані в описах, чи вони орендуються окремо? У референсному калькуляторі є рядки «Rental subtotal» і «Rental fee»; правила оренди немає, тому ці рядки поки не показуються.
- Чи застосовується 25% до всієї суми квітів, включно зі свічками та бутоньєрками, чи лише до квітів та інсталяцій?
- Чи має кошторис додавати HST, чи залишатися з позначкою «before tax»? Ціни позицій, мінімуми та діапазон показані без податку; ставку податку не надано, і він не нараховується.
- Якщо діапазон перетинає $5,500 (наприклад, $5,400–$5,600), чи додавати 25%? Зараз калькулятор додає його, лише коли нижня межа діапазону не менша за $5,500.
- Чи має калькулятор застосовувати мінімум $1,500 для à la carte або $5,500 для повного сервісу до підсумку, чи показувати розрахований діапазон із приміткою про самовивіз і доставку? Зараз показується розрахований діапазон.
- Чи актуальні діапазони за кількістю гостей на `/services` і `/faq`? Перший діапазон тепер починається з $5,500 для 70–80 гостей. Можливо, їх варто замінити калькулятором.
- Чи є посилання для запису на Zoom-дзвінок? Його не надали, тому калькулятор веде на `/contact` із написом «Arrange a call with Anastasia», а не обіцяє Zoom.
- Чи має Intimate Celebrations окрему ціну? Зараз прайс показує лише повний весільний сервіс.

**Рішення:**
- У брендбуку головні клієнти це весільні планувальники, а сайт говорить до пар. Залишаємо для пар чи додаємо розділ для планувальників?
- Заявки з калькулятора тепер надсилаються на hello@anastasiafloristry.com. Контактна форма досі надсилає на floweryoursoul@gmail.com. Перенести контактну форму туди ж?
