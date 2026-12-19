# Aksun International website

Static HTML/CSS/JS site. No build step is needed to run it: open `index.html` or upload the folder to any static host.

## Updating content
- Company details (address, WhatsApp number, email, form endpoint): `assets/js/config.js`
- Products, categories, brand partners, specs, product photos, blog articles: `assets/js/data.js`
- Page copy: edit `build.py`, then run `python3 build.py` to regenerate the six HTML files.
- Real photographs: put files in `assets/products/` and set `image: "assets/products/name.jpg"` on the product. Until then a built-in illustration is shown.

## Before launch
1. Set `SITE.formEndpoint` (Formspree, Web3Forms, Getform or a CRM webhook) and/or `SITE.email`. With neither, the form is disabled and offers WhatsApp instead.
2. Add the official email. The reference site shows WhatsApp only (+91 95449 72247).
3. Confirm the export-market list; the reference site notes it is still to be confirmed.
4. Publish the blog articles, then set each entry's `url` and `date` in `data.js`.
5. Add verified specifications and real photographs for products.
