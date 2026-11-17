# Edom Kitchen · ኤዶም ማዕድ

Website for Edom Kitchen — a 24-hour Ethiopian restaurant in Bole Bulbula,
40/60 Condominium, Block 10, Addis Ababa. Tel 0911 338 928.

Static site. No build step, no dependencies — open `index.html` and it runs.

## Changing a price or a dish

Everything on the menu lives in **`menu-data.js`** and nowhere else.
Find the dish, change the number after `p:`, save, upload. Example:

    { en:'Kitfo', am:'ክትፎ', p:1500 },

`en` is the English name, `am` the Amharic name, `p` the price in ETB.
`nEn` / `nAm` are the small italic notes ("lamb", "bottle", "twice a week").

## Files

| File | What it is |
|---|---|
| `index.html` | The whole site — markup, styles and app in one file |
| `menu-data.js` | All 62 dishes and both house specials. **Edit this for prices.** |
| `logo-nav.png` | Horizontal EDOM lockup, forest green — site header |
| `logo-ivory.png` | Stacked EDOM lockup, warm ivory — footer |
| `emblem-ivory.png` / `emblem-green.png` | Pot-and-steam emblem |
| `share.png` | 1200×630 image shown when the link is shared |
| `404.html` | Sends stray URLs back to the homepage |

## The site

Four views on one page: `#home`, `#menu`, `#about`, `#contact`.
Bilingual English / አማርኛ with the switch in the top bar.
Cart posts the order to WhatsApp on 0911 338 928. No payment is taken.

## Brand

Forest green `#1F3A2E` · warm ivory `#F6EFE0` · terracotta `#B5573A` · gold `#C9A063`
Poppins · Lora · Noto Sans Ethiopic
