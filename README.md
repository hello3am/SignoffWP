# SignoffWP website preview

This frontend snapshot comes from the signed-in SignoffWP preview on 16 December 2026. It includes the English, Simplified Chinese and Traditional Chinese homepages, plus Download, Checkout Preview, Privacy, Terms and Refund.

## Run locally

```sh
python3 -m http.server 4173 --bind 127.0.0.1 --directory site
```

Open [http://127.0.0.1:4173/](http://127.0.0.1:4173/).

## Hosted preview

[GitHub Pages](https://hello3am.github.io/SignoffWP/) publishes the `site/` directory after each push to `main`.

## Edit the styles

- [Shared design tokens and components](site/styles/design.css)
- [Homepage layouts and pricing](site/styles/home.css)
- [Shared download and legal page styles](site/styles/standard-pages.css)
- [Checkout preview styles](site/styles/checkout-preview.css)

The page markup and interaction scripts come from the deployed Astro frontend. The checkout preview reads the selected plan from the URL and shows a local message on submit. The plugin download points to signoffwp.com. Cloudflare services are omitted from the local preview.
