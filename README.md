# FashionAura — Premium Clothing Store Business Website

Live Project : https://salangalahimacharan.github.io/Stylehub-ecommerce/

> **Redefining Contemporary Elegance**  
> A production-ready, ultra-modern, responsive 3-page business website built using pure **HTML5, CSS3, Vanilla JavaScript**, and integrated with **Google Sheets & Email Automation via Google Apps Script**.

---

## 🌟 Key Features

- **Lightweight & High Performance**: 0 heavy frameworks (No React, No Vue, No Bootstrap, No Tailwind). Built with 100% clean Vanilla technologies.
- **Luxury Visual Aesthetics**: Modern light color palette with clean cream (`#FAF8F5`), vibrant gradients (`#5B8DEF`, `#7B68EE`, `#FF7A59`), backdrop blur glassmorphism, glowing micro-interactions, and custom cursor animations.
- **3 Fully-Coded Pages**:
  1. **Home Page (`index.html`)**: Hero banner with floating shapes, 4 interactive categories, 8 featured products, company story & mission, animated statistics counter, customer testimonials, interactive FAQ accordion, newsletter subscription, and footer.
  2. **Collections Page (`collections.html`)**: Interactive catalog with 24 realistic products, category filters (Men, Women, Kids, Winter, Summer, Accessories), search input, sorting (Price Low-High, High-Low, Rating), Wishlist toggle, Quick View modal, slide-out Cart Drawer, and pagination.
  3. **Contact Page (`contact.html`)**: Business contact details (Phone, Email, Flagship store addresses, Hours), embedded Google Map, and a form directly connected to Google Sheets.
- **Google Sheets & Email Automation Backend**:
  - Automatically appends submissions to Google Sheets.
  - Sends a **colorful, responsive confirmation email to the Client** with their submission reference.
  - Sends an **admin notification email to the Store Owner** with direct one-click reply links.
- **Responsive Across Devices**: Fully tailored for Ultra-Wide Desktops, Laptops, Tablets, and Mobile Devices.

---

## 📂 Project Structure

```
FashionStore/
│
├── index.html            # Page 1: Home
├── collections.html      # Page 2: Collections (24 Products, Filter, Search, Sort)
├── contact.html          # Page 3: Contact (Form, Google Map, Business Info)
│
├── css/
│   ├── style.css         # Main stylesheet (Design Tokens, Typography, Layouts)
│   ├── animations.css    # Keyframes, Scroll Reveals, Float physics, Ripple effect
│   └── responsive.css    # Media queries for Desktop, Tablet, and Mobile
│
├── js/
│   ├── app.js            # Store Engine: Catalog DB, Cart Drawer, Wishlist, Quick View, Toasts
│   ├── animation.js      # ScrollReveal, Statistics counter, FAQ accordion, Parallax
│   └── contact.js        # Contact Form validation, fetch() to Google Apps Script, Modals
│
├── google-app-script/
│   └── Code.gs           # Complete Google Apps Script (Sheet DB + Responsive Email Templates)
│
└── README.md             # Project documentation & Google Sheets setup guide
```

---

## 📊 Setting Up Google Sheets & Email Automation Database

Follow these step-by-step instructions to connect the Contact Form to your own Google Sheet and enable email automation:

### Step 1: Create a New Google Sheet
1. Open [Google Sheets](https://sheets.google.com) and create a **Blank spreadsheet**.
2. Rename the spreadsheet to **`FashionAura Contact Submissions`**.
3. Rename the first tab (sheet) to **`Contact Submissions`**.

---

### Step 2: Add Header Columns
In row 1 of your sheet, add the following column titles:

| Column A  | Column B | Column C | Column D      | Column E | Column F |
| :-------- | :------- | :------- | :------------ | :------- | :------- |
| Timestamp | Name     | Email    | Mobile Number | Address  | Message  |

---

### Step 3: Open Google Apps Script Editor & Configure Owner Email
1. In your Google Sheet menu bar, click **Extensions** -> **Apps Script**.
2. Erase any code inside `Code.gs` and replace it with the code from [`google-app-script/Code.gs`](file:///c:/Users/himac/OneDrive/Desktop/Bussiness%20project/google-app-script/Code.gs).
3. On line 13, set your **Store Owner / Admin Email**:
   ```javascript
   var STORE_OWNER_EMAIL = "your-email@domain.com";
   ```
4. Click the **Save** icon (💾) or press `Ctrl + S`.

---

### Step 4: Deploy as Web App
1. Click the **Deploy** button at the top right -> **New deployment**.
2. Click the gear icon (⚙️) next to *Select type* and choose **Web app**.
3. Fill in the deployment options:
   - **Description**: `FashionAura Contact Form & Email API`
   - **Execute as**: `Me`
   - **Who has access**: `Anyone` (CRITICAL: This allows your website visitors to submit form entries)
4. Click **Deploy**.
5. Grant permissions if prompted by Google (Click *Advanced* -> *Go to Project (unsafe)* -> *Allow*).
6. Copy the generated **Web App URL** (e.g. `https://script.google.com/macros/s/AKfycbx.../exec`).

---

### Step 5: Link the Web App URL to Frontend JS
1. Open [`js/contact.js`](file:///c:/Users/himac/OneDrive/Desktop/Bussiness%20project/js/contact.js).
2. Your Web App URL is configured on line 10:
   ```javascript
   const GOOGLE_APP_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzgDEKIV88uX1pvC3DH118imfDflD0BwzHmUj5V229enzdDbHCQVtXZ7wx9cyLphQhA/exec";
   ```
3. Save `js/contact.js`.

---

## ✉️ Email Automation Features

### 1. Client Confirmation Email
- **Subject**: `✨ Thank you for contacting FashionAura! We've received your inquiry`
- **Visual Design**: FashionAura branded header gradient (`#5B8DEF` -> `#7B68EE`), luxury typography, reference summary box, response time guarantee (`Within 2 to 4 hours`), and interactive call to action button (`Explore New Arrivals`).

### 2. Store Owner / Management Notification Email
- **Subject**: `🔔 New Customer Inquiry from [Name] - FashionAura Management`
- **Visual Design**: Admin notification badge, full formatted customer table (Name, Email, Phone, Address, Message), and a one-click **"Reply Directly to Customer"** action button.

---

## 🚀 Running the Website Locally

You can open `index.html` directly in any web browser, or serve it using a lightweight local web server:

Using Python:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000` in your web browser.
