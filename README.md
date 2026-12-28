# iPhone CV

My CV as an iPhone: https://cv2.mrmaier.com

Unlock it, open the apps, swipe to the second page for my public projects.

- Plain HTML, CSS and JavaScript, no build step and no dependencies
- All content lives in `js/data.js`
- Switch between an iPhone, a folding iPhone Duo and an iPad; `?device=duo` and `?device=ipad` start there
- `js/fold.js` draws the Duo: the picture stays, the panel turns in front of it and the blur grows towards its free edge
- The iPad turns between landscape and portrait: the body rotates, the picture stays upright, the icons glide to their new places
- On a phone the frame disappears and the site fills the screen
- The sky behind Mount Ararat follows the time in Yerevan
- Links such as `/#mimodays` open an app right away
- My Store shows the live https://store.mrmaier.com inside the phone; `/#store` opens it

## Run

Open `index.html` in a browser.

`node tools/update-github.mjs` refreshes the contribution calendar in `js/github.js`.
