# ZA & Imani Auto Parts

Static website for ZA & Imani Auto Parts: a catalogue of car parts (headlights, bumpers, bonnets, front-ends) with "Enquire on WhatsApp" buttons.

No build step: open `index.html` in a browser, or upload the folder to any web host.

## Files

Pages:

- `index.html`: Home (hero, shop by category, shop by brand, latest parts)
- `parts.html`: all parts with filters and search. `parts.html#headlights` opens a category, `parts.html#bmw` a brand
- `product.html`: one part, e.g. `product.html#vw-polo-gti-headlight`
- `about.html`: About us
- `contact.html`: contact details and an enquiry form that opens WhatsApp

Shared files:

- `css/style.css`: styles, including the three colour options (`data-palette` red / yellow / blue)
- `js/products.js`: **all products and contact details**; edit this file to add or change parts
- `js/site.js`: header, menu, footer, product cards and WhatsApp links used by every page
- `images/products/`: full-size product photos (max 1400px)
- `images/thumbs/`: smaller copies used on the product cards (max 720px)

## Adding a part

1. Add the photo to `images/products/` and a smaller copy to `images/thumbs/` with the same file name.
2. Copy a block in `js/products.js` and change the details.

## Before going live

- Replace the sample phone, WhatsApp number, email, address and hours in `SITE` in `js/products.js`.
- Replace the placeholder logo (the `LOGO` SVG at the top of `js/site.js`).
- Pick a colour option: keep that palette in `css/style.css`, and delete the colour preview switcher from `js/site.js` and its CSS.
- Review the About us text with the client.
- Confirm parts marked `check: true` in `js/products.js` with the client.
