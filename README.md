# Joyora — Web & UI/UX Design Landing Page

A modern, single-page marketing website for **Joyora**, a freelance web design & development service. Built with plain HTML, CSS, and JavaScript — no build tools or frameworks required.

## Features

- **Animated hero section** with mouse-parallax floating cards and a browser mockup
- **Sticky navbar** with scroll-based styling and active-link highlighting
- **Mobile-responsive menu** with slide-in navigation
- **Scroll-reveal animations** powered by the Intersection Observer API
- **Animated stat counters** that count up when scrolled into view
- **Floating background particles** for ambient visual interest
- **Service cards** with a cursor-following glow effect
- **Contact form** wired up for [Formspree](https://formspree.io/) submissions, with loading state and success toast notification
- Fully responsive layout for desktop, tablet, and mobile

## Tech Stack

- HTML5
- CSS3 (custom properties / CSS variables)
- Vanilla JavaScript (no dependencies)
- [Font Awesome](https://fontawesome.com/) for icons
- Google Fonts — Syne & DM Sans

## Project Structure

```
.
├── index.html      # Page markup and content
├── style.css       # Styling, layout, and animations
└── script.js       # Interactivity (nav, reveal, counters, form, etc.)
```

## Getting Started

No build step needed — just open `index.html` in a browser, or serve the folder with any static file server:

```bash
# Python
python3 -m http.server 8000

# Node (with the http-server package)
npx http-server
```

Then visit `http://localhost:8000`.

## Setup Notes

- **Contact form:** Update the `action` attribute on the `<form>` in `index.html` with your own [Formspree](https://formspree.io/) endpoint (or swap in another form backend) for the contact form to work.
- **Logo:** Add your logo image source in the `<img>` tag inside the `.logo-mark` element in the navbar.
- **Stats:** Update the `data-count` values in the hero section to reflect your own project/experience numbers.

## License

Free to use and modify for personal or commercial projects.
