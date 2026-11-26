# Vibrant QR — free QR & barcode utilities

A static-export Next.js project. QR creation, image QR decoding and barcode generation run in the browser. No accounts or backend database are included.

## Run locally
1. Install Node.js 20 LTS or newer.
2. Extract this ZIP and open a terminal in the `vibrant-qr` folder.
3. Run `npm install`.
4. Run `npm run dev` and open http://localhost:3000.
5. Before deployment, run `npm run build` and resolve any errors.

## Deploy on Vercel
1. Upload the project files (contents of this folder, not the ZIP) to a GitHub repository.
2. Import that repository into Vercel.
3. Framework preset: Next.js. Build command: `npm run build`. Output directory: `out` (static export).
4. Deploy. Do not add custom commands unless Vercel requests them.
5. After the deployment, set the environment variable `NEXT_PUBLIC_SITE_URL` to your canonical HTTPS site URL (for example your actual Vercel URL or custom domain), then redeploy. The generated sitemap and robots file use this variable.

## Before Google Search Console / AdSense
- Confirm the site loads over HTTPS and test all tools on desktop and mobile.
- Set `NEXT_PUBLIC_SITE_URL` to the exact canonical site URL and redeploy.
- Replace the placeholder email `contact@vibrantqr.com` in the Contact page, Privacy Policy and Terms with an email address you actually control.
- Review and edit the policy pages so they accurately reflect your hosting, analytics, cookies and advertising setup. These starter policies are not legal advice.
- Publish original helpful content, not copied or thin pages. Do not claim tools/features that are not implemented.
- Search Console: verify ownership using the method offered by Google; submit `/sitemap.xml`; inspect the homepage and policy URLs.
- AdSense: apply only after the site, policies, content, navigation and tools are complete and truthful. Approval and indexing are not guaranteed.

## Included working features
- QR types: URL/text, Wi-Fi, email, phone, SMS, WhatsApp, Instagram, UPI, Maps link, contact card.
- QR colors and PNG size options; content-copy action.
- QR image scanner for uploaded images.
- Browser-based barcode generation via BWIP-JS; accepted data depends on each format.

The tool directory includes informational ideas, not separate implementations for every listed QR/barcode concept. Dynamic QR analytics, file hosting, camera scanning, batch generation and payment processing are not included.
