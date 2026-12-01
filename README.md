# ZA & Imani Auto Parts

Static website for ZA & Imani Auto Parts: a catalogue of car parts (headlights, bumpers, bonnets, front-ends) with "Enquire on WhatsApp" buttons.

No build step: open `index.html` in a browser, or upload the folder to any web host.

## Files

- `index.html`: the page
- `css/style.css`: styles, including the three colour options (`data-palette` red / yellow / blue)
- `js/products.js`: **all products and contact details**; edit this file to add or change parts
- `js/main.js`: filters, search, photo viewer, WhatsApp links
- `images/products/`: full-size product photos (max 1400px)
- `images/thumbs/`: smaller copies used on the product cards (max 720px)

## Adding a part

1. Add the photo to `images/products/` and a smaller copy to `images/thumbs/` with the same file name.
2. Copy a block in `js/products.js` and change the details.

## Before going live

- Replace the sample phone, WhatsApp number, email, address and hours in `SITE` in `js/products.js`.
- Replace the placeholder logo (the inline SVG in the header of `index.html`).
- Pick a colour option, set it on `<html data-palette="...">`, and delete the colour preview switcher block in `index.html` and its CSS/JS.
- Confirm parts marked `check: true` in `js/products.js` with the client.
