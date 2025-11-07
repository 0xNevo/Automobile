import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">
          Price Data Not Found
        </h2>
        <p className="text-gray-600 mb-8">
          The price information you're looking for doesn't exist.
        </p>
        <Link
          href="/"
          className="bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 inline-block"
        >
          Go Back Home
        </Link>
      </div>
    </div>
  );
}

