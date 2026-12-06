# Launch: point healmedllc.com (IONOS) at the Vercel site

Keeps IONOS as registrar and DNS host, so **the 4 healmedllc.com mailboxes keep working**. Only the website records change. Don't switch nameservers to Vercel.

Time: ~30 minutes of clicking, then up to 1 hour (sometimes longer) for DNS and SSL.

---

## 0. Before you touch DNS

1. **Push the code.** Batches 2 and 3 are only on your laptop (`main` is ahead of `origin/main`). healmedllc.vercel.app is still showing the pre-batch-2 build. After your visual pass: `git push origin main`, wait for the Vercel deploy, check healmedllc.vercel.app.
2. **Vercel env vars (Project → Settings → Environment Variables → Production):**
   - `NEXT_PUBLIC_SITE_URL` = `https://healmedllc.com` (canonical URLs, sitemap, OG all depend on it)
   - `RESEND_API_KEY`, `CONTACT_TO_EMAIL` = `info@healmedllc.com`, `CONTACT_FROM_EMAIL` = `website@healmedllc.com`
   - `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` (real keys, not the test ones)
   - `BLOB_READ_WRITE_TOKEN` (Vercel → Storage → Blob → connect to project)
   - Redeploy after saving.
3. **Screenshot the current IONOS DNS page** (Domains & SSL → healmedllc.com → ⋮ → DNS). Note the current A record IP. That's your rollback.
4. **IONOS Backups tab** on fwg_site: make a backup of the WordPress site.
5. Do **not** click "Uninstall website" and do **not** cancel the "WordPress Hosting Grow" contract. Check under Menu → Email first which contract the 4 mailboxes belong to. Decide about the contract only after the new site has run for a few weeks.

## 1. Add the domain in Vercel

Vercel → healmedllc project → Settings → Domains:
1. Add `healmedllc.com`. Accept the suggestion to add `www.healmedllc.com` and set **www → redirect to healmedllc.com** (the code expects apex as primary).
2. Vercel now shows "Invalid configuration" with the exact values to use. Keep this tab open. Expect:
   - apex: **A record**, an IP like `216.198.79.1` (older projects show `76.76.21.21`). Use whatever your card says.
   - www: **CNAME**, something like `xxxxxxxx.vercel-dns-017.com` (or `cname.vercel-dns.com`).

## 2. Free the domain from the IONOS WordPress project

While healmedllc.com is attached to the managed WordPress project, IONOS locks its website records.
1. IONOS → Web Projects → **fwg_site** → Settings → **Domain** row → **⋮** menu.
2. Choose **Change domain** (or Disconnect). Best option: move the WordPress project to a subdomain like `old.healmedllc.com`, so the old site stays reachable as a fallback for a few weeks. If it only offers a temporary IONOS address, that's fine too.
3. If the menu is greyed out, use IONOS chat support: "Please disconnect healmedllc.com from my WordPress Hosting project fwg_site so I can point the A record to an external server. Keep the email and DNS at IONOS."

## 3. Change the DNS at IONOS

Menu → **Domains & SSL** → ⋮ next to healmedllc.com → **DNS**.

| Type | Host name | Points to | Action |
|---|---|---|---|
| A | @ (leave empty) | the IP from Vercel | **Edit** the existing A record (only one A record is allowed on the main domain) |
| AAAA | @ | (IONOS IPv6) | **Delete** it. Vercel doesn't serve IPv6 for external DNS, and a leftover AAAA splits traffic and can block SSL |
| A / AAAA | www | (IONOS) | **Delete** if present |
| CNAME | www | the CNAME from Vercel | **Add**. No `https://`, no trailing dot. If IONOS says the subdomain doesn't exist: Domains & SSL → ⋮ → Manage subdomains → Create `www`, then add the CNAME |
| CAA | @ | | Only if a CAA record exists: **add** `0 issue "letsencrypt.org"` (Vercel's certificates come from Let's Encrypt) |

**Leave alone:** MX records, the SPF TXT record (`v=spf1 ...ionos...`), `autodiscover` CNAME, any DKIM/`_domainkey` records. Those are the mailboxes.

Heal365 portal: in the **Heal365** Vercel project, add `heal365.healmedllc.com` the same way, then at IONOS add `CNAME heal365 → <value Vercel shows>`.

## 4. Email sending for the website forms (Resend)

1. Resend → Domains → Add `healmedllc.com`.
2. Add the records Resend shows at IONOS DNS (a DKIM TXT on `resend._domainkey`, and an MX + SPF TXT on the `send` subdomain). They sit on subdomains, so they don't touch the mailbox MX or SPF.
3. Optional but good: `TXT _dmarc` → `v=DMARC1; p=none; rua=mailto:info@healmedllc.com` if there isn't one already.
4. Wait for "Verified" in Resend.

## 5. Turnstile

Cloudflare → Turnstile → the HEAL widget → Hostnames: add `healmedllc.com` and `www.healmedllc.com`. Otherwise the forms fail on the real domain.

## 6. Check

- Vercel Domains shows **Valid configuration** for both, padlock issued (minutes to an hour).
- `https://healmedllc.com` loads the new site; `https://www.healmedllc.com` redirects to it.
- Old URLs redirect: `/services` → `/service`, `/product/hoodie` → `/shop`, `/cart` → `/shop`.
- `https://healmedllc.com/robots.txt` allows crawling; `https://healmedllc.vercel.app/robots.txt` disallows (batch 3 §10.4).
- Send each form once (contact, offer with a photo, service, stock check). The email lands in info@.
- Send a normal email to info@healmedllc.com from Gmail and reply from it. Mailboxes still work.
- Heal365: `https://heal365.healmedllc.com` loads the sign-in page.

**Rollback:** set the A record back to the old IP from your screenshot, reconnect the domain to fwg_site.

## 7. After launch (SEO)

1. **Google Search Console** → Add property → Domain → `healmedllc.com` → it gives a TXT record → add it at IONOS DNS → Verify.
2. Submit `https://healmedllc.com/sitemap.xml`. Use URL Inspection → Request indexing on Home, Asset Disposition, the three service pages and Heal365.
3. Bing Webmaster Tools → import from Search Console (2 minutes).
4. Google Business Profile for HEAL at the Sacramento address, website = healmedllc.com, category "Medical equipment supplier". Ask Ahmed to verify it.
5. Old WordPress demo products (hoodies, beanies, `/product/...`) are indexed under healmedllc.com today. The redirects send them to `/shop`; Search Console will drop them over a few weeks.
