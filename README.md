# Birthday Surprise — React source

A responsive, cinematic birthday microsite with flirty copy, animated details, interactive compliment cards, a revealable letter, and a final birthday surprise.

## Add to an existing React project

1. Copy `src/App.jsx` and `src/App.css` into your project's `src` folder.
2. Import and render `App` from your existing entry point.
3. Make sure your project supports CSS imports and JSX.
4. Start your project using its existing development command.

No Tailwind, icon package, or extra animation dependency is required. Google Fonts are loaded from Google Fonts; the site still falls back to system fonts if unavailable.

## Run as a standalone Vite React project

If you don't already have a React project, you can use any React setup that supports JSX and CSS imports. For a Vite starter, create one with `npm create vite@latest birthday-surprise -- --template react`, replace its `index.html` and `src` files with the supplied files, then run `npm install` and `npm run dev`.

## Personalize it

- Replace the `memories` array in `App.jsx` with your own captions.
- Replace the three placeholder images in `src/images` with your photos. To use JPG or PNG files, add them to that folder and update the three image imports at the top of `src/App.jsx` to match their filenames. The images correspond to the memory tabs in order.
- Edit the letter text and compliments to include your inside jokes.
- Update the page title in `index.html` if desired.

## Notes

The surprise button and the secret screen's closing button trigger glowing heart particles. The memory tabs switch images and captions, the compliment button cycles through flirty lines, the envelope reveals a note, and the final button reveals the closing message. The page respects `prefers-reduced-motion`.

## Updated standalone project
Run `npm install` then `npm run dev` in this folder. After making a wish, click the extra secret button to reveal the confession.
