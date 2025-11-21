import Image from "next/image";

export default function About() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* About Us Section */}
      <section className="w-full bg-white py-12 md:py-16 lg:py-20 px-4 md:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Heading */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-zinc-800 uppercase text-center mb-10 md:mb-14 lg:mb-16 tracking-tight">
            About Us
          </h1>

          {/* Two Column Layout */}
          <div className="grid lg:grid-cols-2 gap-8 md:gap-10 lg:gap-16 items-start">
            {/* Left Column - Image */}
            <div className="w-full">
              <div className="relative w-full aspect-[4/3] overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?q=80&w=1200&auto=format&fit=crop"
                  alt="Palmetto Pressure Clean truck with pressure washing equipment"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Right Column - Text */}
            <div className="w-full flex items-center">
              <p className="text-base md:text-lg lg:text-xl leading-relaxed text-zinc-700 font-normal">
                Palmetto Pressure Clean, LLC is a licensed and fully insured company providing professional, 
                courteous and safe exterior cleaning solutions in the Columbia and Lexington, South Carolina areas. 
                We use industrial equipment and cleaning agents to achieve optimal results in pressure washing and roof cleaning.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Equipment Section */}
      <section className="w-full bg-zinc-100 py-12 md:py-16 lg:py-20 px-4 md:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Heading */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-zinc-800 uppercase text-center mb-4 md:mb-6 tracking-tight">
            Professional Equipment, <span className="text-zinc-500 font-bold">Professional Results.</span>
          </h2>
          
          {/* Sub-heading */}
          <p className="text-base md:text-lg text-zinc-700 text-center max-w-4xl mx-auto mb-10 md:mb-14 lg:mb-16 leading-relaxed">
            We are equipped with industrial grade machines and detergents to safely and effectively clean your property. 
            Large or small, Palmetto Pressure Clean has the right tools to do the job right.
          </p>

          {/* Four Column Features */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 lg:gap-10">
            {/* Pressure */}
            <div className="text-center">
              <div className="mb-5 md:mb-6 flex justify-center">
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-green-600 flex items-center justify-center">
                  <svg className="w-8 h-8 md:w-9 md:h-9 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>
                  </svg>
                </div>
              </div>
              <h3 className="text-lg md:text-xl font-bold text-zinc-800 mb-3 md:mb-4 uppercase tracking-wide">Pressure</h3>
              <p className="text-sm md:text-base text-zinc-600 leading-relaxed">
                We adjust pressure for different surfaces, from low-pressure house washes to industrial applications.
              </p>
            </div>

            {/* Detergents */}
            <div className="text-center">
              <div className="mb-5 md:mb-6 flex justify-center">
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-green-600 flex items-center justify-center">
                  <svg className="w-8 h-8 md:w-9 md:h-9 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>
                  </svg>
                </div>
              </div>
              <h3 className="text-lg md:text-xl font-bold text-zinc-800 mb-3 md:mb-4 uppercase tracking-wide">Detergents</h3>
              <p className="text-sm md:text-base text-zinc-600 leading-relaxed">
                We use proprietary cleaning agent mixes and bulk purchasing to pass savings to customers.
              </p>
            </div>

            {/* Temperature */}
            <div className="text-center">
              <div className="mb-5 md:mb-6 flex justify-center">
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-green-600 flex items-center justify-center">
                  <svg className="w-8 h-8 md:w-9 md:h-9 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-lg md:text-xl font-bold text-zinc-800 mb-3 md:mb-4 uppercase tracking-wide">Temperature</h3>
              <p className="text-sm md:text-base text-zinc-600 leading-relaxed">
                Our equipment controls temperature, allowing for pressurized water and detergents up to 200°F for 
                cleaning concrete, melting grease, and removing gum.
              </p>
            </div>

            {/* Staff */}
            <div className="text-center">
              <div className="mb-5 md:mb-6 flex justify-center">
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-green-600 flex items-center justify-center">
                  <svg className="w-8 h-8 md:w-9 md:h-9 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                  </svg>
                </div>
              </div>
              <h3 className="text-lg md:text-xl font-bold text-zinc-800 mb-3 md:mb-4 uppercase tracking-wide">Staff</h3>
              <p className="text-sm md:text-base text-zinc-600 leading-relaxed">
                Lettered vehicles and uniformed courteous staff for a professional exterior cleaning experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="w-full bg-white py-12 md:py-16 lg:py-20 px-4 md:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-zinc-800 uppercase text-center mb-10 md:mb-14 lg:mb-16 tracking-tight">
            What Our Customers Have To Say
          </h2>

          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            {/* Testimonial 1 */}
            <div className="bg-white border border-zinc-200 p-6 md:p-8">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-green-600 text-lg md:text-xl">★</span>
                ))}
              </div>
              <p className="text-base md:text-lg text-zinc-700 mb-4 italic leading-relaxed">
                &ldquo;Excellent service! They did a great job cleaning our house and driveway.&rdquo;
              </p>
              <p className="text-sm md:text-base text-zinc-600 font-semibold uppercase">- C.M., COLUMBIA, SC</p>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-white border border-zinc-200 p-6 md:p-8">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-green-600 text-lg md:text-xl">★</span>
                ))}
              </div>
              <p className="text-base md:text-lg text-zinc-700 mb-4 italic leading-relaxed">
                &ldquo;Professional team, great results. Our roof looks brand new!&rdquo;
              </p>
              <p className="text-sm md:text-base text-zinc-600 font-semibold uppercase">- J.S., LEXINGTON, SC</p>
            </div>

            {/* Testimonial 3 */}
            <div className="bg-white border border-zinc-200 p-6 md:p-8">
              <div className="flex gap-1 mb-4">
                {[...Array(4)].map((_, i) => (
                  <span key={i} className="text-green-600 text-lg md:text-xl">★</span>
                ))}
                <span className="text-zinc-300 text-lg md:text-xl">★</span>
              </div>
              <p className="text-base md:text-lg text-zinc-700 mb-4 italic leading-relaxed">
                &ldquo;Very satisfied with the pressure washing service. Would recommend!&rdquo;
              </p>
              <p className="text-sm md:text-base text-zinc-600 font-semibold uppercase">- R.T., COLUMBIA, SC</p>
            </div>

            {/* Testimonial 4 */}
            <div className="bg-white border border-zinc-200 p-6 md:p-8">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-green-600 text-lg md:text-xl">★</span>
                ))}
              </div>
              <p className="text-base md:text-lg text-zinc-700 mb-4 italic leading-relaxed">
                &ldquo;Fast, efficient, and thorough. They cleaned our entire property beautifully.&rdquo;
              </p>
              <p className="text-sm md:text-base text-zinc-600 font-semibold uppercase">- M.K., LEXINGTON, SC</p>
            </div>
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="w-full bg-white py-10 md:py-12 lg:py-16 px-4 md:px-6 lg:px-8 border-t border-zinc-200">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16 lg:gap-20">
            {/* Angie's List Award */}
            <div className="flex items-center justify-center">
              <div className="bg-yellow-400 text-green-900 p-8 md:p-10 rounded-lg text-center shadow-sm max-w-xs w-full">
                <div className="font-bold text-xl md:text-2xl mb-2">2013</div>
                <div className="font-bold text-2xl md:text-3xl uppercase mb-1 leading-tight">Super Service</div>
                <div className="font-bold text-2xl md:text-3xl uppercase leading-tight">Award</div>
                <div className="text-base md:text-lg mt-3 font-semibold">Angie&apos;s List</div>
              </div>
            </div>

            {/* BBB Logo */}
            <div className="flex items-center justify-center">
              <div className="bg-white border-3 border-blue-600 p-8 md:p-10 rounded-lg text-center shadow-sm">
                <div className="text-blue-600 font-bold text-4xl md:text-5xl mb-3">BBB</div>
                <div className="text-blue-600 text-base md:text-lg font-semibold">Start With Trust</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

