import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import VehiclePrice from '@/models/VehiclePrice';

/**
 * API Route for seeding sample data
 * GET /api/seed
 * 
 * This endpoint seeds the database with sample vehicle price data
 * Only use in development!
 */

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

export async function GET() {
  // Only allow seeding in development
  if (process.env.NODE_ENV === 'production') {
    return NextResponse.json(
      { error: 'Seeding is not allowed in production' },
      { status: 403 }
    );
  }

  try {
    // Connect to MongoDB
    await connectDB();

    // Clear existing data (optional - comment out if you want to keep existing data)
    await VehiclePrice.deleteMany({});

    // Insert sample data
    const result = await VehiclePrice.insertMany(sampleData);

    return NextResponse.json({
      success: true,
      message: `Successfully seeded ${result.length} records`,
      data: result.map((item) => ({
        slug: item.slug,
        city: item.city,
        total_price: item.total_price,
      })),
    });
  } catch (error) {
    console.error('Error seeding database:', error);
    return NextResponse.json(
      {
        error: 'Failed to seed database',
        message: error.message,
      },
      { status: 500 }
    );
  }
}

