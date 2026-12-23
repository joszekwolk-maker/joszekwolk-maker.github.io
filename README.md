# Portfolio website

A site for pitching web work to small businesses. It is plain HTML, CSS and JavaScript, so there is nothing to install or build.

- `index.html`: your own page
- `demo/`: Big Pecan, a made-up home services company (four pages)
- `flyer.html`: a one-page flyer to print; `404.html`: shown for broken links
- `assets/img/share.jpg`: the picture people see when you text them the link
- `assets/config.js`: your email, phone and form address
- `assets/site.css`, `assets/demo.css`: the two designs
- `assets/sketch.js`, `assets/sketch.css`: the hand-drawn pictures and how they move
- `assets/motion.js`: the 3D scroll scenes on the main page
- `assets/img/`: artwork

## See it

Double-click `index.html`. To test it through a local web address instead:

    powershell -ExecutionPolicy Bypass -File .\serve.ps1

## Before you show it to anyone

Read the process and question sections in `index.html` and change anything you don't want to promise. Your contact details are in `assets/config.js`; your prices are in `index.html`.

With only an email set, the form opens the visitor's email app. To get messages without that step, set `formEndpoint` to an address from a form service that accepts JSON.

## Notes

- The demo pages are marked `noindex` so search engines don't list a company that doesn't exist.
- The fonts come from Google Fonts. Offline, the site uses fonts already on the device.

## Before each commit

Run `sh stamp.sh`. It marks the css, js and picture links with a fingerprint, so visitors never see a new page with old files.
