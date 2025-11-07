/**
 * Seed script to populate MongoDB with sample vehicle price data
 * Run with: node --loader ts-node/esm scripts/seed.js
 * OR: Use the Next.js API route at /api/seed (if created)
 * 
 * Make sure to set MONGODB_URI in .env.local before running
 */

import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load environment variables
dotenv.config({ path: path.join(__dirname, '..', '.env.local') });

// Define schema inline for seed script
const VehiclePriceSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, trim: true, lowercase: true },
    city: { type: String, required: true, trim: true, lowercase: true },
    ex_showroom: { type: Number, required: true, min: 0 },
    rto: { type: Number, required: true, min: 0 },
    insurance: { type: Number, required: true, min: 0 },
    total_price: { type: Number, required: true, min: 0 },
  },
  { timestamps: true }
);

VehiclePriceSchema.index({ slug: 1, city: 1 }, { unique: true });

const VehiclePrice =
  mongoose.models.VehiclePrice ||
  mongoose.model('VehiclePrice', VehiclePriceSchema);

const sampleData = [
  {
    slug: 'hero-splendor-plus',
    city: 'delhi',
    ex_showroom: 75000,
    rto: 6500,
    insurance: 5400,
    total_price: 86900,
  },
  {
    slug: 'hero-splendor-plus',
    city: 'mumbai',
    ex_showroom: 75000,
    rto: 7200,
    insurance: 5600,
    total_price: 87800,
  },
  {
    slug: 'honda-shine',
    city: 'mumbai',
    ex_showroom: 82000,
    rto: 7800,
    insurance: 6100,
    total_price: 95900,
  },
  {
    slug: 'honda-shine',
    city: 'delhi',
    ex_showroom: 82000,
    rto: 7100,
    insurance: 5900,
    total_price: 95000,
  },
];

async function seed() {
  try {
    // Connect to MongoDB
    const MONGODB_URI = process.env.MONGODB_URI;
    
    if (!MONGODB_URI) {
      throw new Error('MONGODB_URI is not defined in .env.local');
    }

    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data (optional)
    await VehiclePrice.deleteMany({});
    console.log('✅ Cleared existing data');

    // Insert sample data
    await VehiclePrice.insertMany(sampleData);
    console.log(`✅ Inserted ${sampleData.length} records`);

    // Display inserted data
    const inserted = await VehiclePrice.find({});
    console.log('\n📊 Inserted Data:');
    inserted.forEach((item) => {
      console.log(
        `  - ${item.slug} in ${item.city}: ₹${item.total_price.toLocaleString('en-IN')}`
      );
    });

    console.log('\n✅ Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seed();

