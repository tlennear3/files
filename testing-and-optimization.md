# Testing and Optimization Documentation

Tested URL: https://tlennear3.github.io/

## 3E. Responsive width testing

Screenshots are in `docs/screenshots/`. Each width was loaded in a browser and checked for horizontal scrolling (page scroll width compared to viewport width) and for console errors.

| Width | Device size | Horizontal scroll | Console errors | Notes |
|---|---|---|---|---|
| 375px | Phone | None (scroll width 375px) | None | Menu collapses behind a button; cards and form fields stack; skills table scrolls inside its own box |
| 768px | Tablet | None (scroll width 768px) | None | Desktop navigation bar appears; project cards in two columns |
| 1280px | Desktop | None (scroll width 1280px) | None | Hero image on the left; three-column project cards |

## 7F. Wireframes

- Low-fidelity: `wireframe-low-fidelity.png`
- High-fidelity: `wireframe-high-fidelity.png` (desktop home, phone home, and phone with the menu open)

## 7G. Usability test

Tester: Yoselin,Friend, first time seeing the site
Date: 12/05/2026
Task given: Observe the portfolio website, state if all nav links work and try to send a message.

Observations:
1. The tester was able to find the menu easily.
2. The tester was able to use the contact fields efficiently.
3. The tester was able to use the navbar and states each link takes them to the appropriate section.

Improvement made: I shrunk the family.jpg image to make the performance better.

## 8A. Image optimization

| File | Before | After |
|---|---|---|
| profile1.jpg | 1932 x 2576 px, 894,672 bytes (874 KB) | 400 x 520 px, 41,492 bytes (41 KB), cropped and compressed at quality 80 |
| family.jpg | cropped and compressed at quality 80| 900 x 8577 px, 86, 672 bytes (85 KB), cropped to the group and compressed at quality 75 |

## 8B. Fluid and lazy-loaded images

- All images use `max-width: 100%; height: auto`.
- `width` and `height` attributes are set so the page does not shift while loading.
- `profile1.jpg` is below the fold and uses `loading="lazy"`. The hero photo is not lazy-loaded because it is visible on first load.

## 8C. Unused code and resources

- One stylesheet, one script, and no external libraries, fonts, or frameworks.
- No unused CSS rules or JavaScript functions were left in the final files.

## 8D. SEO basics

- Descriptive page title and a meta description in `index.html`
- One `h1`, with `h2` for each section and `h3` for subsections
- Descriptive alt text on both images

## 8E. Lighthouse audit

Run on the published URL after deployment (Chrome DevTools, Lighthouse tab, mobile).

| Category | Score |
|---|---|
| Performance | 75 |
| Accessibility | 100 |
| Best Practices | 96 |
| SEO | 100 |

Date run: 12/05/2026

## 8F. Performance issue and optimization

Issue: the original profile photo was 874 KB at 1932 x 2576 pixels but is displayed about 200 pixels wide.
Optimization: cropped it to the subject, resized it to 400 x 520 pixels (twice the display size for sharp screens), and compressed it to 41 KB, a reduction of about 95 percent. The second image is lazy-loaded.

## 8G. Browser testing

| Browser and version | Device | Menu | Form validation | Theme toggle | Images | Result |
|---|---|---|---|---|---|---|
| Chrome 158 | Macbook | Works | Works | Works | Works | Load | Pass |
| Safari 18 | MacBook | Works | Works | Works | Load | Pass |
