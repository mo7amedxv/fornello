# Fornello

![Fornello](images/cover.jpg)

A responsive website for a pizza restaurant in Alexandria, built toward a multi-page store with a shopping cart and one-click WhatsApp ordering.

**Live demo:** https://mo7amedxv.github.io/fornello/

## About the project

Fornello is a pizza e-commerce website designed to take a customer from browsing the menu to ordering on WhatsApp.

## Current features

- A responsive landing page with the brand, popular pizzas, what sets it apart, its story and contact details
- A full menu page with category filters
- Product cards generated from a single JavaScript data file
- A shared hero style for inner pages

## Planned features

- A page for each product, with options and suggested items
- A shopping cart that saves selections while customers browse
- WhatsApp checkout that turns the cart and delivery details into a ready-to-send message
- A Supabase backend with an admin dashboard for products, prices and orders

## Built with

- HTML
- CSS
- Vanilla JavaScript

## Project structure

```
fornello/
├── index.html
├── menu.html
├── css/
│   ├── base.css
│   ├── layout.css
│   ├── page-hero.css
│   ├── cards.css
│   ├── style.css       # home page
│   └── menu.css        # menu page
├── js/
│   ├── layout.js       # mobile navigation
│   ├── data.js         # products
│   ├── cards.js        # product card template
│   ├── home.js         # featured products
│   └── menu.js         # menu sections and filters
├── fonts/
├── icons/
└── images/
```

## Run locally

```bash
git clone https://github.com/mo7amedxv/fornello.git
cd fornello
```

Then open `index.html` in your browser.

## Author

**Mohamed Hatem**, Web Developer

- GitHub: [@mo7amedxv](https://github.com/mo7amedxv)
- LinkedIn: [mohamed-hatem-webdev](https://www.linkedin.com/in/mohamed-hatem-webdev)