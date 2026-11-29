# motovanta-store
MotoVanta - Global Motorcycle Gadgets &amp; Accessories


## Amazon Associates marketplace setup

MotoVanta now includes a regional Amazon marketplace selector for the six requested markets:
United States (US), Canada (CA), Brazil (BR), Italy (IT), Saudi Arabia (SA), and United Arab Emirates (AE).

Before affiliate links can earn commissions:
1. Apply separately to the relevant Amazon Associates program(s) and obtain the exact tracking ID for each approved marketplace.
2. Open `config.js` and enter each exact ID in `AMAZON_AFFILIATE.TRACKING_IDS` (for example, `US: "yourstore-20"`). Leave unavailable IDs as empty strings.
3. Save and redeploy the site.

The selector remembers the visitor's chosen marketplace. Existing Amazon product URLs are redirected to the selected marketplace domain and receive that market's tracking ID when configured. Non-Amazon partner links are not changed. This does not create product ASINs, Amazon accounts, tracking IDs, or product availability. The site uses ordinary affiliate links; no Amazon Product Advertising API is included.
