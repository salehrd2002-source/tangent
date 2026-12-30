# Asså

A web app for learning everyday Swedish, made for iPhone. It has short lessons, 12-word packs, sentence building, typing, conversations, spaced review and streaks, and it works offline.

## Install on iPhone

1. Open https://salehrd2002-source.github.io/tangent/assa/ in Safari.
2. Tap Share, then Add to Home Screen.
3. Always open it from the new icon. Progress is stored on the device, and Safari keeps its own separate copy.

To move to another phone, use Back up and Restore in the You tab.

## Change it

There is no build step. Course text is in `content1.js` to `content4.js`, and each format is explained at the top of `content1.js` and `content4.js`. After a change, run `node assa/test.mjs`.
