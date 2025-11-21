import Image from "next/image";

export default function HomesVinylSiding() {
  const beforeAfterPairs = [
    {
      before: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=800&auto=format&fit=crop",
      after: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=800&auto=format&fit=crop&brightness=1.2&contrast=1.1",
      alt: "Vinyl siding cleaning before and after"
    },
    {
      before: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop",
      after: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop&brightness=1.2&contrast=1.1",
      alt: "Soffit and brick cleaning before and after"
    },
    {
      before: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
      after: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop&brightness=1.2&contrast=1.1",
      alt: "House exterior cleaning before and after"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative w-full h-[350px] md:h-[450px] lg:h-[550px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?q=80&w=2000&auto=format&fit=crop')",
          }}
        >
          {/* Green wash overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-green-900/75 via-emerald-800/65 to-zinc-900/75"></div>
        </div>
        <div className="relative h-full flex items-center justify-center px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white uppercase tracking-tight text-center">
            Residential Services
          </h1>
        </div>
      </section>

      {/* Main Content */}
      <section className="w-full bg-white py-10 md:py-14 lg:py-16 px-4 md:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Heading */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-zinc-800 uppercase mb-6 md:mb-8 tracking-tight">
            Homes & Vinyl Siding
          </h2>

          {/* Descriptive Text */}
          <div className="mb-10 md:mb-12 lg:mb-16 space-y-5 md:space-y-6">
            <p className="text-base md:text-lg lg:text-xl leading-relaxed text-zinc-700 font-normal">
              Your home&apos;s exterior, particularly vinyl siding, is susceptible to mold, mildew, fungus, bugs nests, 
              and webs. Annual cleaning is essential to maintain your property&apos;s appearance and value. We use low-pressure 
              systems specifically designed for vinyl siding to prevent damage while effectively removing all buildup.
            </p>
            <p className="text-base md:text-lg lg:text-xl leading-relaxed text-zinc-700 font-normal">
              Our process includes proper soaps, mildewcides, rinse aids, and water softeners to ensure a thorough clean. 
              For gutters, we use specialized cleaning agents that remove black streaks and oxidation. The entire process 
              is plant and pet safe, so you can have peace of mind while we restore your home&apos;s exterior to its original beauty.
            </p>
          </div>

          {/* Before & After Section */}
          <div className="mt-12 md:mt-16 lg:mt-20">
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-zinc-800 uppercase mb-8 md:mb-12 tracking-tight">
              Before & After
            </h3>

            <div className="space-y-8 md:space-y-10 lg:space-y-12">
              {beforeAfterPairs.map((pair, index) => (
                <div key={index} className="grid md:grid-cols-2 gap-4 md:gap-6 lg:gap-8">
                  {/* Before Image */}
                  <div className="relative w-full aspect-[4/3] overflow-hidden">
                    <Image
                      src={pair.before}
                      alt={`${pair.alt} - Before`}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-black/70 text-white px-4 py-2 font-bold uppercase text-sm md:text-base">
                      Before
                    </div>
                  </div>

                  {/* After Image */}
                  <div className="relative w-full aspect-[4/3] overflow-hidden">
                    <Image
                      src={pair.after}
                      alt={`${pair.alt} - After`}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-green-600/90 text-white px-4 py-2 font-bold uppercase text-sm md:text-base">
                      After
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

