# React E-Commerce Store (Frontend Only)

A simple React-based e-commerce frontend with:
- Product listing and search
- Cart management (add, remove, update qty)
- Cart total calculation
- Razorpay test-mode payment integration (frontend only)
- Order confirmation screen
- Plain CSS styling (no Tailwind)

## How to run locally

1. Install dependencies:
```bash
npm install
```

2. Start the dev server:
```bash
npm start
```

3. Open `http://localhost:3000` in your browser.

> Note: Razorpay is used in test mode with a dummy key. Replace `rzp_test_1234567890abcdef` in `src/components/Cart.js` with your own Razorpay test key if you want to test actual test payments.

## Project structure
```
/src
  /components
    Cart.js
    Navbar.js
    OrderConfirmation.js
    ProductCard.js
    ProductList.js
  /context
    CartContext.js
  /data
    products.js
  App.js
  index.js
  index.css
```

## Deployment
Push to GitHub and deploy on Vercel or Netlify. If you deploy publicly, remember to replace the Razorpay key.

## License
MIT
