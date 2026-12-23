# Portfolio website

A site for pitching web work to businesses around Americus, Georgia. It is plain HTML, CSS and JavaScript, so there is nothing to install or build.

- `index.html`: your own page
- `demo/`: Big Pecan, a made-up home services company (four pages)
- `assets/config.js`: your email, phone and form address
- `assets/site.css`, `assets/demo.css`: the two designs
- `assets/img/`: artwork

## See it

Double-click `index.html`. To test it through a local web address instead:

    powershell -ExecutionPolicy Bypass -File .\serve.ps1

## Before you show it to anyone

1. Put your contact details in `assets/config.js`. Until then, the contact form says it isn't connected.
2. Set your real prices in `index.html` and remove "Sample prices" from the note under them.
3. Read the process and question sections in `index.html` and change anything you don't want to promise.

With only an email set, the form opens the visitor's email app. To get messages without that step, set `formEndpoint` to an address from a form service that accepts JSON.

## Notes

- The demo pages are marked `noindex` so search engines don't list a company that doesn't exist.
- The fonts come from Google Fonts. Offline, the site uses fonts already on the device.
