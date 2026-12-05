# Timothy Lennear III | Personal Portfolio

A responsive, accessible personal portfolio built for COP3835 (Web Page Design).

- **Live website:** https://tlennear3.github.io/files/
- **GitHub repository:** https://github.com/tlennear3?tab=repositories
- **GitHub profile:** https://github.com/tlennear3

## About the project

This site introduces me (Timothy "Tre" Lennear III), an Information Technology DevOps student at Florida International University. It includes a hero section, an About Me section with education and coursework, a skills table, a projects section built from JavaScript data, and a validated contact form.

## Technologies

- HTML5 (semantic elements: header, nav, main, section, footer)
- CSS3 (custom properties, Flexbox, Grid, mobile-first media queries)
- JavaScript (DOM manipulation, events, localStorage, JSON)
- Git and GitHub Pages

## Features

- Mobile-first layout with `min-width` media queries at 640px, 768px, and 1024px
- Desktop navigation bar and an accessible hamburger menu on phones (button with `aria-expanded`, Escape closes it, every link works)
- Hero section with an oval profile photo and call-to-action buttons
- Skip-to-main-content link, visible focus outlines, semantic landmarks, and a logical heading order
- Light and dark theme toggle that remembers the choice
- Projects stored as an array of objects and rendered with a loop, with a technology filter
- Save-as-favorite buttons that store data with `JSON.stringify()` and read it back with `JSON.parse()`
- Contact form with name, email, message, dropdown, radio buttons, date, phone, and checkbox
- HTML5 validation attributes (`required`, `minlength`, `maxlength`, `pattern`, `type="email"`) plus JavaScript validation with an error summary and per-field messages; no data is sent to a server
- Structured skills table with caption, `thead`, `tbody`, and scoped headers
- Optimized JPG images, fluid sizing, and lazy loading for the below-the-fold image

## File structure

```
index.html
style.css
script.js
README.md
github_links.txt
images/
    profile1.jpg
    about-view.jpg
docs/
    wireframe-low-fidelity.png
    wireframe-high-fidelity.png
    testing-and-optimization.md
    screenshots/
```

## Testing and optimization

Wireframes, responsive test results, the usability test, Lighthouse results, the optimization write-up, and browser testing are in [docs/testing-and-optimization.md](docs/testing-and-optimization.md).

## Run locally

Open `index.html` in a browser. No build step is needed.
