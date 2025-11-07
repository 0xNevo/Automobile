# Auto Mobile - Vehicle Price Checker

A full-stack Next.js 14 application for checking vehicle prices across different cities in India.

## 🚀 Tech Stack

- **Next.js 14** (App Router)
- **MongoDB** with **Mongoose**
- **Tailwind CSS**
- **Server Components** (SSR)
- **Route Handlers** for backend API

## 📋 Prerequisites

- Node.js 18+ installed
- MongoDB instance (local or MongoDB Atlas)
- npm or yarn package manager

## 🛠️ Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your MongoDB connection string:

```
MONGODB_URI=mongodb://localhost:27017/auto-mobile
# Or for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/auto-mobile?retryWrites=true&w=majority
```

### 3. Seed Sample Data

**Option 1: Using the Seed API Route (Recommended)**

Start your development server first:
```bash
npm run dev
```

Then visit or make a GET request to:
```
http://localhost:3000/api/seed
```

This will automatically seed the database with sample data including:
- Hero Splendor Plus in Delhi and Mumbai
- Honda Shine in Delhi and Mumbai

**Option 2: Using the Seed Script**

Run the seed script:
```bash
npm run seed
```

**Option 3: Manual MongoDB Insert**

Connect to your MongoDB database and insert the sample data:

```javascript
// Using MongoDB Shell or MongoDB Compass
db.vehicleprices.insertOne({
  slug: "hero-splendor-plus",
  city: "delhi",
  ex_showroom: 75000,
  rto: 6500,
  insurance: 5400,
  total_price: 86900
})
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
auto-mobile/
├── app/
│   ├── [slug]/
│   │   └── price-in-[city]/
│   │       ├── page.jsx          # Dynamic SSR page
│   │       └── not-found.jsx     # 404 page
│   ├── api/
│   │   └── prices/
│   │       └── [slug]/
│   │           └── [city]/
│   │               └── route.js  # API route handler
│   ├── layout.jsx                # Root layout
│   ├── page.jsx                  # Home page
│   └── globals.css               # Global styles
├── lib/
│   └── mongodb.js                # MongoDB connection utility
├── models/
│   └── VehiclePrice.js           # Mongoose model
├── package.json
├── next.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🎯 Features

- ✅ Dynamic routing: `/[slug]/price-in-[city]`
- ✅ Server-side rendering (SSR)
- ✅ SEO optimized with `generateMetadata()`
- ✅ MongoDB integration with Mongoose
- ✅ Clean, responsive Tailwind UI
- ✅ API route handlers for backend logic
- ✅ Connection caching to prevent multiple MongoDB connections

## 📝 Example Routes

- `/hero-splendor-plus/price-in-delhi`
- `/honda-shine/price-in-mumbai`
- `/[any-vehicle-slug]/price-in-[any-city]`

## 🔧 API Endpoints

### GET `/api/prices/[slug]/[city]`

Returns price data for a specific vehicle in a specific city.

**Response:**
```json
{
  "success": true,
  "data": {
    "slug": "hero-splendor-plus",
    "city": "delhi",
    "ex_showroom": 75000,
    "rto": 6500,
    "insurance": 5400,
    "total_price": 86900
  }
}
```

## 🎨 UI Features

- Clean, modern automotive design
- Mobile responsive layout
- Price breakdown with detailed information
- City selector UI (ready for functionality)
- CTA buttons for comparison and alternatives
- Professional spacing and typography

## 📦 Build for Production

```bash
npm run build
npm start
```

## 🔒 Important Notes

- All backend logic is inside Next.js route handlers (no separate Node.js backend)
- Mongoose connection is cached to prevent multiple connections
- Pages render entirely on the server (SSR)
- No client-side data fetching for price data

## 📄 License

This is a skill-test project for a Full Stack Developer role.

