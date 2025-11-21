"use client";

import { useState } from "react";

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full h-[600px] md:h-[700px] overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?q=80&w=2000&auto=format&fit=crop')",
          }}
        >
          {/* Green Wash Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-green-900/70 via-emerald-800/60 to-zinc-900/80"></div>
        </div>

        {/* Hero Text */}
        <div className="relative h-full flex items-center justify-center px-4">
          <div className="text-center max-w-4xl">
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Pressure washing, roof cleaning and complete exterior
              <br />
              cleaning solutions in the Columbia, SC area.
            </h1>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="w-full bg-white py-16 md:py-24 px-4">
        <div className="mx-auto max-w-2xl">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-semibold text-green-900 mb-4">
              READY TO RESTORE THE FEELING OF NEW™?
            </h2>
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-green-900 mb-4">
              SCHEDULE A FREE ONSITE ESTIMATE
            </h3>
            <p className="text-zinc-600 text-sm md:text-base">
              We respond to all email requests within 24 hours.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <input
                type="text"
                name="name"
                id="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Smith"
                required
                className="w-full px-4 py-3 border-2 border-green-600 rounded-md text-zinc-800 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            <div>
              <input
                type="tel"
                name="phone"
                id="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="eg. (999) 999-9999"
                required
                className="w-full px-4 py-3 border-2 border-green-600 rounded-md text-zinc-800 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            <div>
              <input
                type="email"
                name="email"
                id="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your.email@example.com"
                required
                className="w-full px-4 py-3 border-2 border-green-600 rounded-md text-zinc-800 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-green-900 text-white font-semibold uppercase tracking-wide py-4 px-6 rounded-md hover:bg-green-800 transition-colors"
            >
              SUBMIT REQUEST
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
