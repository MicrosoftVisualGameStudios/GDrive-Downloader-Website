# GDrive Downloader

Static public website and documentation for [GDrive Downloader](https://teltodrive.cv/). HTML, CSS and vanilla JavaScript. No package install, application credentials, build tool or server-side functions required.

## Release status

**NOT PRODUCTION-READY.** The backend source includes migration 0004 and a daily transfer-history job. Deployment has not been verified. The static website cannot run this cleanup. Review the OAuth consent screen separately from this public branding change. The public name is **GDrive Downloader** and the domain remains `teltodrive.cv`.

## Project boundary

The public guides reflect the v1.5.4 application source. Deployment, quotas and enabled providers vary. The main route uses Telegram MTProto, Cloudflare Workers, Durable Objects, D1 and the Google Drive API. Optional routes require separate setup. Edit static tutorials in tutorials/<slug>/index.html and update the landing cards, article links and sitemap together. Search uses the card text and keywords.

GitHub Pages hosts only the informational site. Keep it in a separate website repository. Leave the existing Workers deployment, routes, credentials, bindings, databases and OAuth redirect URIs unchanged.

## Local preview

Run `python3 -m http.server 3000` in this directory or use any static HTTP server. Visit http://localhost:3000/ and open /tutorials/, /tutorials/google/, /privacy-policy/, /terms/ and /404.html directly. Python has its own missing-page response. Test an actual missing path on GitHub Pages.

- HTML files are directly editable. Keep the shared navigation and footer consistent on every page.
- Shared styles and interactions live in assets/css/style.css and assets/js/main.js. Tutorial pages also load tutorials.css and tutorials.js from those directories. Search terms are stored on each landing card.
- Assets include local SVGs, the Open Graph image in assets/images/social.jpg and Inter with its license in assets/fonts/LICENSE.txt. Update the social image when changing the hero.
- The project uses directory URLs. Opening files directly via file URLs will not reproduce deployment behavior.

## Privacy placeholders and source verification

The privacy draft reflects the supplied backend source, including the drive.file scope, temporary chunk buffers, D1 token storage, AES-256-GCM protection of tokens and MTProto secrets, and the daily 100-row cleanup limit. The 30-day rule applies only to completed and failed transfer history. Old records without a reliable terminal date receive a grace period starting at migration.

Before publication, verify the deployed schema and scheduler, separate retention for configuration, credentials, Durable Objects, logs and backups, deletion request handling, operator access and Google Limited Use compliance. Resolve all bracketed notes in privacy-policy/index.html, remove draft wording after review, and replace every [Contact email] in all four HTML files. Keep backend source, private configuration and credentials out of this repository.

## Publish from GitHub

1. Resolve the privacy and contact items above before public release. Use a dedicated GitHub repository, with a public Pages site accessible without sign-in. A public repository works on GitHub Free.
2. Extract the archive. Put the **contents** of `teltodrive-website/` at the root of the repository's `main` branch. Include hidden files. The publishing root must contain `index.html`, `404.html`, `privacy-policy/`, `terms/`, `assets/`, `CNAME`, `.nojekyll`, `.gitignore`, `robots.txt`, `sitemap.xml` and `README.md`. Do not upload the ZIP as the site. Review all tracked files before pushing. All published files are public.
3. Verify domain ownership as described below. In **repository Settings → Pages → Build and deployment**, choose **Deploy from a branch**, then **main** and **/(root)**. Save. Check the Pages deployment under **Actions**. The empty .nojekyll file bypasses Jekyll processing. No build command, package installation or runtime is required.
4. Under **Settings → Pages → Custom domain**, enter `teltodrive.cv` and save if it is not already set. Confirm that the uppercase file `CNAME` at the publishing root contains only `teltodrive.cv`. Keep that file in future deployments. Configure the domain in GitHub before pointing traffic at Pages.
5. Apply the DNS settings below manually. Wait for GitHub's DNS check and certificate provisioning, enable HTTPS and complete the release checklist.

## Verify ownership

Replace `OWNER` everywhere below with the GitHub login of the user or organization owning the website repository. It is independent of the repository name.

For recommended domain takeover protection, open **GitHub account Settings → Pages → Add a domain**. For an organization use **Organization Settings → Pages**. Enter `teltodrive.cv`. Copy the generated TXT host and value into the active DNS zone. Return to this same settings page, click **Verify**, confirm the verified status and retain the TXT record. This step is separate from repository DNS checks. No universal TXT value is required for basic Pages routing. Add a Google verification record only if Google requests it, using the exact value it issues. Keep existing verification records.

## Manual DNS at ola.cv

Use the DNS record editor for `teltodrive.cv` at ola.cv if its DNS service is authoritative. Check with `dig +short NS teltodrive.cv`. If another service manages the active zone, edit records there. **Keep existing nameservers unchanged.** Use the default TTL or 3600 seconds. These are relative host names. If the editor requires full names, use `teltodrive.cv` for @ and append `.teltodrive.cv` once to the other names.

| Type | Host | Target or value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | `OWNER.github.io` |
| TXT for GitHub ownership verification | `_github-pages-challenge-OWNER` | Unique value from the owner’s GitHub Pages settings |

The www target is the owner's GitHub Pages hostname, without a protocol, repository path or slash. Use a final dot only if the DNS editor requires an absolute target. The www DNS record and the repository CNAME file serve different purposes.

Inspect existing A, AAAA, ALIAS and forwarding settings at the apex and any records on www before changing them. Replace only conflicting former website routing records. Stale IPv6 records can send visitors elsewhere. A CNAME cannot coexist with other records at www. Leave mail, verification and backend records intact. If the apex or www currently serves a Worker, callback or another application, resolve that routing conflict with its operator before switching traffic. Avoid wildcard DNS records. If restrictive CAA records are present, confirm they permit letsencrypt.org.

## DNS and HTTPS checks

Allow up to 24 hours for DNS propagation and certificate availability. In a terminal with dig, substitute the real owner name in the TXT query.

```sh
dig +short A teltodrive.cv
dig +short AAAA teltodrive.cv
dig +short CNAME www.teltodrive.cv
dig +short TXT _github-pages-challenge-OWNER.teltodrive.cv
```

Expect the four IPv4 addresses above in any order, no stale IPv6 targets, the owner’s github.io hostname and the issued challenge if configured. Under **repository Settings → Pages**, check for successful DNS validation. When the certificate is ready, select **Enforce HTTPS**. If unavailable, check for conflicting DNS, CAA restrictions or pending provisioning. Inspect the browser certificate for the correct host and valid dates.

```sh
curl -IL http://teltodrive.cv/
curl -IL https://www.teltodrive.cv/
curl -I https://teltodrive.cv/
curl -I https://teltodrive.cv/privacy-policy/
curl -I https://teltodrive.cv/terms/
curl -I https://teltodrive.cv/missing/nested/page/
```

Both alternate host or protocol requests should end at the HTTPS apex. All public pages should return 200. The missing path should return 404 with the styled error page. The custom 404 uses paths from the domain root for arbitrary nested URLs.

## Release checklist

- [ ] Resolve all privacy notes and contact placeholders. Review the policy against the deployed application.
- [ ] Push only the static website to main and confirm the GitHub Pages deployment succeeds.
- [ ] Verify domain ownership, save the custom domain, update the website DNS records manually and confirm DNS status.
- [ ] Enable Enforce HTTPS and verify redirects, certificate and 404 behavior.
- [ ] In a signed-out private window, check the three links below, mobile navigation, motion controls and legal navigation. Confirm /robots.txt and /sitemap.xml are public.
- [ ] Use the final public URLs for the corresponding Google Auth Platform branding fields after review. Do not use these pages as OAuth callbacks. Publication does not guarantee Google OAuth verification.

| Google field | Public URL |
| --- | --- |
| Homepage | https://teltodrive.cv/ |
| Privacy Policy | https://teltodrive.cv/privacy-policy/ |
| Terms of Service | https://teltodrive.cv/terms/ |

GitHub documentation covers [custom domain DNS](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site), [domain verification](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages) and [HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https).
