import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">
            Auto Mobile Price Checker
          </h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Find Vehicle Prices
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Check on-road prices for vehicles across different cities
          </p>

          <div className="bg-white rounded-lg shadow-md p-8">
            <h3 className="text-2xl font-semibold text-gray-800 mb-6">
              Example Routes
            </h3>
            <div className="space-y-4">
              <Link
                href="/hero-splendor-plus/price-in-delhi"
                className="block w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
              >
                Hero Splendor Plus Price in Delhi
              </Link>
              <Link
                href="/honda-shine/price-in-mumbai"
                className="block w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
              >
                Honda Shine Price in Mumbai
              </Link>
            </div>
          </div>

          <div className="mt-8 text-sm text-gray-500">
            <p>
              Navigate to /[vehicle-slug]/price-in-[city] to view prices
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

