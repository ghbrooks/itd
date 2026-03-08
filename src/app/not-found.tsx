import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Page Not Found',
};

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-7xl flex-col items-center justify-center px-4 py-24 text-center">
      <h1 className="text-6xl font-bold text-itd-600">404</h1>
      <h2 className="mt-4 text-2xl font-semibold text-gray-800">Page Not Found</h2>
      <p className="mt-4 max-w-md text-gray-600">
        Sorry, we couldn&apos;t find the page you&apos;re looking for. It may have been moved or
        no longer exists.
      </p>
      <div className="mt-8 flex gap-4">
        <Link
          href="/"
          className="rounded-md bg-itd-600 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-itd-700"
        >
          Go Home
        </Link>
        <Link
          href="/contact"
          className="rounded-md border border-itd-600 px-6 py-2.5 text-sm font-medium text-itd-600 transition-colors hover:bg-itd-50"
        >
          Contact Us
        </Link>
      </div>
    </div>
  );
}
