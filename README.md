# PrimeCraft Technical Services LLC

A responsive, no-build website and shared review API for PrimeCraft Technical Services in the UAE.

## Run locally

Install Node.js 24 or newer. Run `npm start` from the project directory and open `http://localhost:3000`. The website and review API use built-in Node.js modules; no npm packages are required.

## Deploy

Deploy `server.js` to a Node.js host with a persistent writable volume. Configure `HOST=0.0.0.0`, the host-provided `PORT`, and `DATABASE_PATH` pointing to the persistent volume. Back up the SQLite database regularly. This cannot be deployed as static-only files because shared review publishing needs the API and database. Add the real production domain to the canonical and Open Graph metadata before launch.

## Inquiries

The quote form opens the visitor's default email app with the inquiry addressed to `mqr.rajput@gmail.com`. WhatsApp links open a prefilled message to `+971 56 200 8792`. These browser-based links do not send messages automatically.

Each service card opens a detailed description and five-photo slideshow. `GET /api/reviews` returns saved reviews and `POST /api/reviews` validates and publishes a new review to SQLite. New reviews appear immediately on the site and are shared with all visitors. Review submissions are not emailed; the quote inquiry form remains the email flow.

## Media

Service photography and display fonts are loaded from Unsplash and Google Fonts, so an internet connection is needed to display them. Replace these remote assets with approved company photography before launch if available. The SQLite database is created at `data/reviews.sqlite` by default and should be included in regular backups.