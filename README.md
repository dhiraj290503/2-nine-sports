# 2-Nine Sports 🏏⚽🏀

A modern, responsive **sports e-commerce web application** built with React and Redux Toolkit.  
The platform allows users to browse sports products by category, manage cart and wishlist, place orders, and view order history.  
It also includes **role-based access**, where a Super Admin can manage products.

---

## 🚀 Features

### 🛍️ User Features
- Browse products by **sports categories** (Cricket, Football, Badminton, etc.)
- View detailed product pages
- Add/remove products from **Cart**
- Quantity handling with accurate total calculation
- **Cart persistence** (cart remains after page refresh)
- **Wishlist** (save products for later)
- Checkout with **success alert**
- View **Order History**
- Responsive UI (mobile, tablet, desktop)

### 🔐 Authentication & Roles
- User Registration & Login
- Role-based access:
  - **User**: browse & purchase products
  - **Super Admin**: add, edit, delete products
- Protected routes for authenticated users

### 🧑‍💼 Admin Features
- Add new products
- Edit existing products (including image URL updates)
- Delete products with confirmation popup

---

## 🎨 UI / UX Highlights
- **Royal Green, Black & Gold** premium sports theme
- Modern product cards with hover micro-interactions
- Clean hero section and category navigation
- Mobile-friendly navbar with dropdown categories
- SweetAlert2 for polished success & error alerts

---

## 🧰 Tech Stack

### Frontend
- **React**
- **Redux Toolkit**
- **React Router**
- **Tailwind CSS**
- **SweetAlert2**

### Backend
- **Node.js**
- **Express.js**
- **JSON-based storage** (for demo/prototype)

---

## 🗂️ Project Structure

# 2-Nine Sports 🏏⚽🏀

A modern, responsive **sports e-commerce web application** built with React and Redux Toolkit.  
The platform allows users to browse sports products by category, manage cart and wishlist, place orders, and view order history.  
It also includes **role-based access**, where a Super Admin can manage products.

---

## 🚀 Features

### 🛍️ User Features
- Browse products by **sports categories** (Cricket, Football, Badminton, etc.)
- View detailed product pages
- Add/remove products from **Cart**
- Quantity handling with accurate total calculation
- **Cart persistence** (cart remains after page refresh)
- **Wishlist** (save products for later)
- Checkout with **success alert**
- View **Order History**
- Responsive UI (mobile, tablet, desktop)

### 🔐 Authentication & Roles
- User Registration & Login
- Role-based access:
  - **User**: browse & purchase products
  - **Super Admin**: add, edit, delete products
- Protected routes for authenticated users

### 🧑‍💼 Admin Features
- Add new products
- Edit existing products (including image URL updates)
- Delete products with confirmation popup

---

## 🎨 UI / UX Highlights
- **Royal Green, Black & Gold** premium sports theme
- Modern product cards with hover micro-interactions
- Clean hero section and category navigation
- Mobile-friendly navbar with dropdown categories
- SweetAlert2 for polished success & error alerts

---

## 🧰 Tech Stack

### Frontend
- **React**
- **Redux Toolkit**
- **React Router**
- **Tailwind CSS**
- **SweetAlert2**

### Backend
- **Node.js**
- **Express.js**
- **JSON-based storage** (for demo/prototype)

---

## 🗂️ Project Structure

2-nine-sports/
├── frontend/
│ ├── src/
│ │ ├── app/ # Redux store
│ │ ├── features/ # Redux slices (auth, cart, products, wishlist)
│ │ ├── pages/ # Home, Products, Cart, Orders, Auth pages
│ │ ├── components/ # Navbar, ProductCard, etc.
│ │ └── App.jsx
│
├── backend/
│ ├── data/ # products.json, users.json
│ ├── routes/ # API routes
│ ├── controllers/ # Business logic
│ └── server.js


---

## 🔄 State Management

- Global state managed using **Redux Toolkit**
- Slices used:
  - `authSlice` – authentication & role handling
  - `productSlice` – product listing & CRUD
  - `cartSlice` – cart logic & totals
  - `wishlistSlice` – wishlist handling
- **localStorage sync** for:
  - Cart
  - Wishlist
  - Orders

---

## 🛒 Cart & Order Flow

1. User adds product to cart
2. Quantity is managed automatically
3. Cart total = price × quantity (+ tax)
4. On checkout:
   - Success popup shown
   - Cart is cleared
   - Order is saved in **Order History**

---

## 📦 Order History
- Orders are stored in `localStorage`
- Each order contains:
  - Order ID
  - Date
  - Items
  - Subtotal, tax, total
- Accessible via **My Orders** page

---

## ⚠️ Error Handling & Edge Cases
- Empty cart state with CTA
- Invalid product routes handled gracefully
- 404 Not Found page
- Input validations and user-friendly alerts

---

## 🧪 Testing
- Manual end-to-end testing for:
  - Authentication
  - Product listing & detail
  - Cart operations
  - Checkout & order history

---

## 🌱 Future Improvements
- Replace JSON storage with a real database (MongoDB / PostgreSQL)
- JWT-based authentication
- Product search & pagination
- Automated testing
- Advanced admin dashboard

---

## 📌 Live Demo
> _(Add Vercel link here after deployment)_

---

## 👨‍💻 Author
**Dhiraj Jagdale**  
Frontend Developer  
GitHub: https://github.com/dhiraj290503

---

## ⭐ Feedback
If you like this project or have suggestions, feel free to raise an issue or connect!
