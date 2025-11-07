import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import VehiclePrice from '@/models/VehiclePrice';

/**
 * API Route Handler for fetching vehicle prices
 * GET /api/prices/[slug]/[city]
 * 
 * Returns price data for a specific vehicle in a specific city
 */
export async function GET(request, { params }) {
  try {
    // Connect to MongoDB
    await connectDB();

    // Extract slug and city from params (await in Next.js 14+)
    const { slug, city } = await params;

    // Normalize to lowercase for consistent querying
    const normalizedSlug = slug.toLowerCase();
    const normalizedCity = city.toLowerCase();

    // Query the database
    const priceData = await VehiclePrice.findOne({
      slug: normalizedSlug,
      city: normalizedCity,
    });

    // If no data found, return 404
    if (!priceData) {
      return NextResponse.json(
        {
          error: 'Price data not found',
          message: `No price data found for ${slug} in ${city}`,
        },
        { status: 404 }
      );
    }

    // Return the price data
    return NextResponse.json({
      success: true,
      data: {
        slug: priceData.slug,
        city: priceData.city,
        ex_showroom: priceData.ex_showroom,
        rto: priceData.rto,
        insurance: priceData.insurance,
        total_price: priceData.total_price,
      },
    });
  } catch (error) {
    console.error('Error fetching price data:', error);
    return NextResponse.json(
      {
        error: 'Internal server error',
        message: error.message,
      },
      { status: 500 }
    );
  }
}

