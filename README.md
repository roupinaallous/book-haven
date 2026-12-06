# Book Haven

Book Haven is a responsive online bookstore front end built with React for **CSCI426: Advanced Web Programming (Project Phase 1)**. Visitors can browse a catalogue of books, search and sort it, open a page for each book, add titles to a shopping cart and complete a simulated checkout.

**Live site:** [https://book-haven-leb.vercel.app](https://book-haven-leb.vercel.app)
**Repository:** [github.com/roupinaallous/book-haven](https://github.com/roupinaallous/book-haven)

## Features


- **Home page** with a hero section, featured books and a short story section
- **Books page** with live search by title or author, and sorting by title or price
- **Dynamic book page** at `/books/:id` showing the cover, description, price, quantity selector and related books
- **Shopping cart** shared across all pages, with quantity controls, a free-shipping progress bar and a live item count in the navbar
- **Simulated checkout** with a delivery form and an order confirmation (there is no backend, and no payment is taken)
- **About, Services and Contact pages**, including a Contact form with validation and a success message
- **404 page** for unknown addresses
- **Responsive design** for desktop, tablet and mobile, with a collapsing mobile menu
- **Saved cart:** the cart is stored in the browser, so it survives a page refresh

## Technologies
| Area      | Tools 
|--- --  -- |---     
| Framework | React 19 (Create React App) 
| Routing   | React Router 7 
| Styling   | Plain CSS with shared design variables (no CSSframework) 
| State           | React Context for the shopping cart 
| Fonts           | Playfair Display and Inter (Google Fonts) 
| Version control | Git and GitHub 
| Hosting         | Vercel 

## Screenshots

### Desktop

| Home | Books |
|---|---|
| ![Home page](screenshots/home.png) | ![Books page](screenshots/books.png) |

| Book details | Cart |
|---|---|
| ![Book details page](screenshots/book-details.png) | ![Cart page](screenshots/cart.png) |

| About | Services |
|---|---|
| ![About page](screenshots/about.png) | ![Services page](screenshots/services.png) |

| Contact | 404 page |
|---|---|
| ![Contact page](screenshots/contact.png) | ![404 page](screenshots/not-found.png) |

### Mobile

<img src="screenshots/mobile-home.png" alt="Home page on mobile" width="240" />
<img src="screenshots/mobile-books.png" alt="Books page on mobile" width="240" />
<img src="screenshots/mobile-book-details.png" alt="Book details page on mobile" width="240" />

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer (this includes npm)
- [Git](https://git-scm.com/)

### Setup

```bash
# 1. Clone the repository
git clone https://github.com/roupinaallous/book-haven.git
cd book-haven

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
```

The app opens at [http://localhost:3000](http://localhost:3000).

### Other commands

| Command | What it does |
|---|---|
| `npm start` | Runs the app in development mode |
| `npm run build` | Creates an optimized production build in the `build` folder |

## Deployment

The site is deployed on [Vercel](https://vercel.com). Every push to the `main` branch builds and publishes a new version automatically. The `vercel.json` file sends every address to the app, so refreshing a page such as `/books` does not show a 404 error.

## Project structure

```
public/            HTML template, favicon and app icons
screenshots/       UI screenshots used in this README
src/
  assets/          Book covers and photos
  components/      Navbar, Footer, PageHero, Icon
  context/         CartContext (shared shopping cart)
  data/            booksData.js (the book catalogue)
  pages/           Home, Books, BookDetails, Cart, About, Services, Contact, NotFound
  App.js           Routes and page layout
  index.css        Global colors, fonts and layout rules
```

## Limitations

This is a front-end project. The book catalogue is stored in the app, orders and contact messages are not sent anywhere, and checkout does not take payment. A backend and a payment service could be added in a later phase.

## Credits

- Fonts: [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) and [Inter](https://fonts.google.com/specimen/Inter) from Google Fonts
- Icons: simple outline icons drawn as inline SVG
- Book covers: Google +  generated with ai tool for this educational project
- Photographs (bookstore, reading corner, bookshelf):  downloaded from google 

## Team

| Name | Contribution |
|---|---|
| Roupina Allous |  Navbar, footer, home page, cart and checkout, GitHub and Vercel deployment |
| Rita Tchobanian |Books page, book details page, About, Services and Contact pages |
 Both: README, planning, testing