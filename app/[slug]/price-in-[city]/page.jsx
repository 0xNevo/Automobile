import { notFound } from 'next/navigation';
import { headers } from 'next/headers';
import Image from 'next/image';

/**
 * Dynamic SSR Page for Vehicle Prices
 * Route: /[slug]/price-in-[city]
 * 
 * Fetches price data on the server and renders a clean UI
 */

// Helper function to extract city from URL
function extractCityFromUrl(pathname) {
  // URL pattern: /[slug]/price-in-[city]
  // Example: /hero-splendor-plus/price-in-delhi
  const match = pathname.match(/\/price-in-([^\/]+)/);
  return match ? match[1] : null;
}

// Helper function to safely extract params
async function getParams(params) {
  try {
    // In Next.js 14.2+, params might be a promise
    let resolved;
    if (params && typeof params.then === 'function') {
      resolved = await params;
    } else {
      resolved = params;
    }
    
    return resolved || {};
  } catch (error) {
    console.error('Error resolving params:', error);
    return {};
  }
}

// Generate SEO metadata dynamically
export async function generateMetadata({ params }) {
  // Get pathname from headers (injected by middleware)
  const headersList = await headers();
  const pathname = headersList.get('x-pathname') || '';
  
  // Extract city from URL
  const city = extractCityFromUrl(pathname);
  
  // Safely extract params for slug
  const resolvedParams = await getParams(params);
  const slug = resolvedParams?.slug || '';

  // Format slug and city for display
  const formattedSlug = slug.replaceAll('-', ' ') || 'Vehicle';
  const formattedCity = city 
    ? city.charAt(0).toUpperCase() + city.slice(1)
    : 'City';

  return {
    title: `${formattedSlug} Price in ${formattedCity} (2025)`,
    description: `On-road price for ${formattedSlug} in ${formattedCity}. Includes ex-showroom, insurance, RTO, and total cost.`,
    keywords: `${formattedSlug}, ${formattedCity}, price, on-road price, ex-showroom, RTO, insurance`,
  };
}

// Format currency in Indian Rupees
function formatCurrency(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

// Format text to title case
function toTitleCase(str) {
  return str
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export default async function VehiclePricePage({ params }) {
  // Get pathname from headers (injected by middleware)
  const headersList = await headers();
  const pathname = headersList.get('x-pathname') || '';
  
  // Extract city from URL pathname
  const city = extractCityFromUrl(pathname);
  
  // Get slug from params
  const resolvedParams = await getParams(params);
  const slug = resolvedParams?.slug;

  // Validate params
  if (!slug || !city) {
    console.error('Missing params:', { 
      slug, 
      city, 
      pathname,
      allParams: resolvedParams
    });
    notFound();
  }

  // Get the base URL for API calls
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
  const apiUrl = `${baseUrl}/api/prices/${slug}/${city}`;

  // Fetch price data on the server
  let priceData;
  try {
    const response = await fetch(apiUrl, {
      cache: 'no-store', // Ensure fresh data on every request
    });

    if (!response.ok) {
      if (response.status === 404) {
        notFound();
      }
      throw new Error('Failed to fetch price data');
    }

    const result = await response.json();
    priceData = result.data;
  } catch (error) {
    console.error('Error fetching price data:', error);
    notFound();
  }

  // Format display values
  const vehicleName = toTitleCase(slug);
  const cityName = toTitleCase(city);
  
  // Calculate percentages for visual representation
  const exShowroomPercent = (priceData.ex_showroom / priceData.total_price) * 100;
  const rtoPercent = (priceData.rto / priceData.total_price) * 100;
  const insurancePercent = (priceData.insurance / priceData.total_price) * 100;

  return (
    <div className="min-h-screen bg-white">
      {/* Tesla-style Minimalist Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 backdrop-blur-sm bg-white/95">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <span className="text-xl font-semibold text-gray-900 tracking-tight">AutoMobile</span>
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              <a href="/" className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors">Inventory</a>
              <a href="#" className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors">Compare</a>
              <a href="#" className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors">Support</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Tesla-style Hero with Large Vehicle Image */}
      <section className="relative bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: Vehicle Info */}
            <div>
              <div className="mb-6">
                <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">On-Road Price</span>
              </div>
              <h1 className="text-5xl lg:text-6xl font-light text-gray-900 mb-4 tracking-tight leading-tight">
                {vehicleName}
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Available in <span className="font-medium text-gray-900">{cityName}</span>
              </p>
              
              {/* Key Specs */}
              <div className="grid grid-cols-3 gap-6 mb-8 border-t border-b border-gray-200 py-6">
                <div>
                  <div className="text-2xl font-light text-gray-900 mb-1">{formatCurrency(priceData.total_price)}</div>
                  <div className="text-xs text-gray-500 uppercase tracking-wide">Total Price</div>
                </div>
                <div>
                  <div className="text-2xl font-light text-gray-900 mb-1">{cityName}</div>
                  <div className="text-xs text-gray-500 uppercase tracking-wide">Location</div>
                </div>
                <div>
                  <div className="text-2xl font-light text-gray-900 mb-1">2025</div>
                  <div className="text-xs text-gray-500 uppercase tracking-wide">Model Year</div>
                </div>
              </div>

              {/* CTA Button */}
              <button className="w-full lg:w-auto px-8 py-3 bg-gray-900 text-white font-medium hover:bg-gray-800 transition-colors">
                View Full Specifications
              </button>
            </div>

            {/* Right: Large Vehicle Image - Tesla Style */}
            <div className="relative">
              <div className="aspect-[4/3] bg-gray-100 rounded-lg overflow-hidden relative">
                {/* Using Unsplash for high-quality vehicle images */}
                <Image 
                  src="https://images.unsplash.com/photo-1558980664-769d59546b3d?w=800&h=600&fit=crop&q=80"
                  alt={vehicleName}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              </div>
              {/* Image Navigation Dots - Tesla Style */}
              <div className="flex justify-center gap-2 mt-4">
                <div className="w-2 h-2 rounded-full bg-gray-900"></div>
                <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                <div className="w-2 h-2 rounded-full bg-gray-300"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content - Tesla Style Clean Layout */}
      <main className="bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-16">
          {/* Price Breakdown Section */}
          <section className="mb-16">
            <div className="mb-8">
              <h2 className="text-3xl font-light text-gray-900 mb-2">Price Breakdown</h2>
              <p className="text-gray-600">Detailed cost analysis for {cityName}</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {/* Total Price Card - Tesla Style */}
              <div className="bg-gray-900 text-white p-8 rounded-lg">
                <div className="mb-6">
                  <div className="text-sm text-gray-400 uppercase tracking-wide mb-2">Total On-Road Price</div>
                  <div className="text-5xl font-light mb-2">{formatCurrency(priceData.total_price)}</div>
                  <div className="text-sm text-gray-400">Including all taxes and charges</div>
                </div>
                <div className="pt-6 border-t border-gray-700">
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <div className="text-gray-400 mb-1">Ex-Showroom</div>
                      <div className="text-lg font-medium">{formatCurrency(priceData.ex_showroom)}</div>
                    </div>
                    <div>
                      <div className="text-gray-400 mb-1">RTO</div>
                      <div className="text-lg font-medium">{formatCurrency(priceData.rto)}</div>
                    </div>
                    <div>
                      <div className="text-gray-400 mb-1">Insurance</div>
                      <div className="text-lg font-medium">{formatCurrency(priceData.insurance)}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Detailed Breakdown */}
              <div className="space-y-4">

                {/* Ex-Showroom */}
                <div className="border border-gray-200 rounded-lg p-6 hover:border-gray-300 transition-colors">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="text-sm text-gray-500 uppercase tracking-wide mb-1">Ex-Showroom Price</div>
                      <div className="text-2xl font-light text-gray-900">{formatCurrency(priceData.ex_showroom)}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-500">{exShowroomPercent.toFixed(1)}%</div>
                    </div>
                  </div>
                  <div className="w-full bg-gray-100 h-1 rounded-full overflow-hidden">
                    <div className="bg-gray-900 h-full" style={{ width: `${exShowroomPercent}%` }}></div>
                  </div>
                </div>

                {/* RTO */}
                <div className="border border-gray-200 rounded-lg p-6 hover:border-gray-300 transition-colors">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="text-sm text-gray-500 uppercase tracking-wide mb-1">RTO Charges</div>
                      <div className="text-2xl font-light text-gray-900">{formatCurrency(priceData.rto)}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-500">{rtoPercent.toFixed(1)}%</div>
                    </div>
                  </div>
                  <div className="w-full bg-gray-100 h-1 rounded-full overflow-hidden">
                    <div className="bg-gray-900 h-full" style={{ width: `${rtoPercent}%` }}></div>
                  </div>
                </div>

                {/* Insurance */}
                <div className="border border-gray-200 rounded-lg p-6 hover:border-gray-300 transition-colors">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="text-sm text-gray-500 uppercase tracking-wide mb-1">Insurance Premium</div>
                      <div className="text-2xl font-light text-gray-900">{formatCurrency(priceData.insurance)}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-500">{insurancePercent.toFixed(1)}%</div>
                    </div>
                  </div>
                  <div className="w-full bg-gray-100 h-1 rounded-full overflow-hidden">
                    <div className="bg-gray-900 h-full" style={{ width: `${insurancePercent}%` }}></div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* City Comparison - Tesla Style */}
          <section className="mb-16">
            <div className="mb-8">
              <h2 className="text-3xl font-light text-gray-900 mb-2">Compare Prices</h2>
              <p className="text-gray-600">View pricing in other cities across India</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
              {['Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Hyderabad', 'Pune', 'Kolkata', 'Ahmedabad'].map((cityOption) => (
                <a
                  key={cityOption}
                  href={`/${slug}/price-in-${cityOption.toLowerCase()}`}
                  className={`p-4 border rounded-lg text-center transition-all ${
                    cityOption.toLowerCase() === cityName.toLowerCase()
                      ? 'border-gray-900 bg-gray-900 text-white'
                      : 'border-gray-200 hover:border-gray-900 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <div className="text-sm font-medium">{cityOption}</div>
                </a>
              ))}
            </div>
          </section>

          {/* Action Buttons - Tesla Style */}
          <section className="border-t border-gray-200 pt-12">
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex-1 px-8 py-4 bg-gray-900 text-white font-medium hover:bg-gray-800 transition-colors">
                Compare with Similar Vehicles
              </button>
              <button className="flex-1 px-8 py-4 border border-gray-900 text-gray-900 font-medium hover:bg-gray-50 transition-colors">
                View Alternatives
              </button>
            </div>
          </section>

          {/* Disclaimer - Tesla Style */}
          <section className="mt-12 pt-8 border-t border-gray-200">
            <p className="text-sm text-gray-500 max-w-3xl">
              Prices are indicative and may vary based on dealer, location, and current offers. Please contact your nearest dealer for the most accurate pricing information.
            </p>
          </section>
        </div>
      </main>

      {/* Tesla-style Minimalist Footer */}
      <footer className="bg-white border-t border-gray-200 mt-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="text-lg font-semibold text-gray-900 mb-4">AutoMobile</div>
              <p className="text-sm text-gray-600">Your trusted source for vehicle pricing information across India.</p>
            </div>
            <div>
              <div className="text-sm font-medium text-gray-900 mb-4 uppercase tracking-wide">Inventory</div>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="/" className="hover:text-gray-900 transition-colors">Browse Vehicles</a></li>
                <li><a href="#" className="hover:text-gray-900 transition-colors">Compare Prices</a></li>
                <li><a href="#" className="hover:text-gray-900 transition-colors">New Arrivals</a></li>
              </ul>
            </div>
            <div>
              <div className="text-sm font-medium text-gray-900 mb-4 uppercase tracking-wide">Support</div>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-gray-900 transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-gray-900 transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-gray-900 transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
            <div>
              <div className="text-sm font-medium text-gray-900 mb-4 uppercase tracking-wide">Connect</div>
              <div className="flex gap-4">
                <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </a>
                <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
                </a>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-gray-200 text-center text-sm text-gray-600">
            <p>© 2025 AutoMobile. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

