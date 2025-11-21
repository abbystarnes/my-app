import Link from "next/link";

export default function ResidentialServices() {
  const services = [
    {
      title: "HOMES & VINYL SIDING",
      image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=800&auto=format&fit=crop",
    },
    {
      title: "CONCRETE: DRIVEWAYS & SIDEWALKS",
      image: "https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?q=80&w=800&auto=format&fit=crop",
    },
    {
      title: "ROOFS",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
    },
    {
      title: "BRICK",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop",
    },
    {
      title: "GUTTER: INTERIOR",
      image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=800&auto=format&fit=crop",
    },
    {
      title: "PATIOS & POOLDECKS",
      image: "https://images.unsplash.com/photo-1600607687644-c7171b42498b?q=80&w=800&auto=format&fit=crop",
    },
    {
      title: "OTHER",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop",
    },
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
          {/* Introductory Text */}
          <div className="mb-10 md:mb-12 lg:mb-16 space-y-5 md:space-y-6">
            <p className="text-base md:text-lg lg:text-xl leading-relaxed text-zinc-700 font-normal">
              We provide professional pressure washing services in Columbia, SC, specializing in low-pressure 
              house washing, stucco and vinyl cleaning, mold, grime, and rust stain removal. We also provide 
              pressure washing for businesses, office complexes, mobile homes, and porches.
            </p>
            <p className="text-base md:text-lg lg:text-xl leading-relaxed text-zinc-700 font-normal">
              Our exterior gutter cleaning service removes black streaks and oxidation. We use industrial cleaning 
              equipment and high-quality detergents to ensure optimal results for all your residential cleaning needs.
            </p>
          </div>

          {/* Service Grid */}
          <div className="grid sm:grid-cols-2 gap-4 md:gap-5 lg:gap-6">
            {services.map((service, index) => (
              <Link
                key={index}
                href={`/residential-services/${service.title.toLowerCase().replace(/[&:]/g, '-').replace(/\s+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '')}`}
                className="group relative h-56 md:h-72 lg:h-80 overflow-hidden"
              >
                {/* Desaturated background image with dark overlay */}
                <div
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-500 group-hover:scale-110"
                  style={{
                    backgroundImage: `url('${service.image}')`,
                    filter: "grayscale(40%) brightness(0.5)",
                  }}
                >
                  {/* Dark gradient overlay from bottom */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/30"></div>
                </div>
                
                {/* White text overlay */}
                <div className="absolute inset-0 flex items-end p-5 md:p-6 lg:p-8">
                  <h3 className="text-white text-lg md:text-xl lg:text-2xl font-bold uppercase tracking-wide leading-tight">
                    {service.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

