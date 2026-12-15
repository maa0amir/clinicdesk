# ClinicDesk landing page

Static single-page site for ClinicDesk, the clinic desk app for a one-doctor clinic.
Served by GitHub Pages from `main` (root): https://maa0amir.github.io/clinicdesk/

## Files
- `index.html` — the landing page
- `privacy.html` — privacy policy, served at `/privacy`
- `style.css`, `main.js` — styles, and the small script (sticky header, reveal on scroll)
- `screen-1..6.webp` — store screenshots, cropped out of the Play bundle's own frames
- `clinicdesk-1.4.apk` — the Android build the download button serves
- `og-image.png` — social preview card (referenced by absolute URL in `index.html`)
- `inter-latin*.woff2` — self-hosted Inter, so the page needs no font CDN

## Updating the site
The source lives at `/downloads/clinicdesk-site/` (with `build.sh`). `dist/` is what gets
pushed and it is a git repo, so an update is:

    cd /downloads/clinicdesk-site && ./build.sh
    cd dist && git add -A && git commit -m "what changed"
    git push https://github.com/maa0amir/clinicdesk.git main

`git push` needs a credential with Contents: read/write on this repo. A fine-grained token
scoped to this repository is saved in the vault as "GitHub token (clinicdesk deploy)";
it expires 14 Jan 2027. Push with it as
`https://x-access-token:<token>@github.com/maa0amir/clinicdesk.git`.

Pages rebuilds on its own in under a minute; no extra step.

## Before the site is announced
- **Support email is a placeholder.** It appears in two places and must be replaced with
  the clinic's real address: the contact section of `index.html` (the `mailto:` link and
  the text of the link) and section 11 of `privacy.html`. The page already tells visitors
  the address is a placeholder; remove that line once it is real.
- The social preview image URL in `index.html` is absolute and tied to
  `maa0amir.github.io/clinicdesk`. If the site moves to its own domain, update
  `og:image`, `og:url` and the canonical paths.
- The download button serves `clinicdesk-1.4.apk` from this repo. When a new build ships,
  replace that file (keep the name or update the three links in `index.html` and
  `privacy.html`) and the size line in the hero if it changes.
