# Ryvoka

Website for a Houston-based digital studio offering web design, development, SEO, GEO and website care. Built with Astro, TypeScript and custom CSS.

## Local development

Install Node.js 24 and run:

```sh
npm ci
npm run dev
```

Run `npm run build` for type checking and the production build. `npm run preview` serves the generated `dist/` directory locally.

## Structure

- `src/pages/`: static site routes, including portfolio and individual service pages.
- `src/data/site.ts`: business details, service descriptions and project content.
- `src/components/`: reusable presentation components.
- `src/layouts/Base.astro`: shared page structure, metadata and structured data.
- `src/styles/global.css`: custom design and responsive styles.
- `public/`: optimized case study screenshots, brand assets and crawler configuration.
- Local discovery and strategy notes are stored in the project’s `docs/` folder outside the public source repository.

## Launch

Deploy the built `dist/` directory to a static host that serves extensionless URLs (including the existing Ryvoka routes). Site canonicals and sitemap use `https://www.ryvoka.com`. Retain the existing apex-domain redirect and configure the old `/sitemap.xml` URL to redirect to `/sitemap-index.xml` if necessary.

The inquiry page currently prepares an email in the visitor's mail application. To accept direct form submissions in production, copy `.env.example` to `.env`, set `PUBLIC_INQUIRY_ENDPOINT` to a public POST endpoint that accepts the named multipart fields and returns a non-success status for invalid or failed requests, then rebuild. The endpoint must validate submissions, prevent abuse and deliver the message to the studio. Test actual message delivery and ensure the privacy page reflects the configured service. The public email and phone are also available on the contact page.

Confirm service scope, prices and all portfolio content before production deployment. Analytics tracking and verified client performance data can be added once authorized accounts or exports are available.

The portfolio screenshots document Ryvoka's publicly viewable website work. Website source and third-party client visual assets retain their respective ownership.
