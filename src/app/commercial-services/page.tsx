import Link from "next/link";

export default function CommercialServices() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-4xl flex-col items-center gap-8 py-16 px-8">
        <h1 className="text-5xl font-bold leading-tight tracking-tight text-black dark:text-zinc-50">
          Commercial Services
        </h1>
        <p className="max-w-2xl text-xl leading-8 text-zinc-600 dark:text-zinc-400 text-center">
          Professional pressure washing services for commercial properties. We help maintain your business's
          professional appearance with reliable, efficient cleaning solutions.
        </p>
        <div className="w-full max-w-2xl space-y-6 mt-4">
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-lg shadow-sm">
            <h2 className="text-2xl font-semibold mb-3 text-black dark:text-white">Building Exterior Cleaning</h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              Keep your commercial building looking professional with regular exterior cleaning services.
            </p>
          </div>
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-lg shadow-sm">
            <h2 className="text-2xl font-semibold mb-3 text-black dark:text-white">Parking Lot & Sidewalk Maintenance</h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              Maintain clean, safe parking areas and walkways for your customers and employees.
            </p>
          </div>
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-lg shadow-sm">
            <h2 className="text-2xl font-semibold mb-3 text-black dark:text-white">Gum & Graffiti Removal</h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              Specialized cleaning services to remove gum, graffiti, and other stubborn stains.
            </p>
          </div>
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-lg shadow-sm">
            <h2 className="text-2xl font-semibold mb-3 text-black dark:text-white">Regular Maintenance Programs</h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              Scheduled cleaning programs to keep your property consistently clean and well-maintained.
            </p>
          </div>
        </div>
        <Link
          href="/contact"
          className="flex h-12 items-center justify-center rounded-full bg-black px-6 text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200 mt-4"
        >
          Get a Quote
        </Link>
      </main>
    </div>
  );
}

