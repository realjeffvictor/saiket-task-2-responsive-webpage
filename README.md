# Task 2: Responsive E-Commerce Landing Page

**Repository:** `saiket-task-2-responsive-webpage`  
**Program:** SaiKet Systems Full Stack Development Internship (`SKS/A2/C182200`)  
**Live Demo:** [https://realjeffvictor.github.io/saiket-task-2-responsive-webpage/](https://realjeffvictor.github.io/saiket-task-2-responsive-webpage/)  
**Video Demo (LinkedIn):** [https://lnkd.in/p/eePBHGXf](https://lnkd.in/p/eePBHGXf)

## Tech Stack
- **Markup:** HTML5 (semantic structure: `<nav>`, `<header>`, `<section>`, `<footer>`)
- **Styling & Layout:**
  - **Bootstrap 5.3.3** (CDN): Responsive grid system (`row`, `col-sm-6`, `col-lg-4`), sticky navbar, collapse menu, offcanvas drawer, alert utilities, and form validation classes (`is-invalid`, `invalid-feedback`)
  - **CSS3:** Custom properties (`:root` variables for Midnight Slate `#0b0f19`, Card Surface `#131a2e`, and Radiant Gold `#f59e0b`), smooth scrolling, backdrop blur, and flexbox card alignment
- **Scripting:** Vanilla JavaScript (ES6+)
  - DOM manipulation and template literal rendering
  - Event delegation (`productGrid`, `cartItemsList`)
  - State management using JavaScript `Map` for cart items and quantities
  - Regular expression (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`) email validation
- **Hosting:** GitHub Pages (`main` branch, root directory)

## Core Implementation
- **Dynamic Catalog Rendering:** Products are stored as an array of objects in `assets/js/main.js` and rendered into `#productGrid` based on the active category filter (`all`, `pastries`, `gear`, `bundles`).
- **Cart State Management:** Uses a `Map` keyed by product `id` to track quantities, update the header badge (`#cartCount`), render line items inside the Bootstrap Offcanvas drawer (`#cartDrawer`), calculate subtotals (`toFixed(2)`), and handle item removal/clearing.
- **UI Interactivity:** Toggleable flash-offer banner (`#promoToggleBtn` / `#promoBanner`) using Bootstrap's `d-none` utility class.
- **Client-Side Form Validation:** Custom validation on `#newsletterForm` (`novalidate`) checking minimum name length, regex email format, and required terms checkbox before rendering status alerts.

## Project Structure
```text
saiket-task-2-responsive-webpage/
├── index.html          # Semantic markup, Bootstrap 5 layout, offcanvas cart, form
├── assets/
│   ├── css/
│   │   └── styles.css  # Custom CSS variables, theme overrides, responsive tweaks
│   └── js/
│       └── main.js     # Product data, Map cart state, DOM filtering, validation
├── .gitignore
└── README.md
