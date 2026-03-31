"use client";

import { useEffect, useState } from "react";

const images = ["/images/hero-1.jpg", "/images/hero-2.jpg"];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((p) => (p + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* BACKGROUND */}
      {images.map((img, i) => (
        <img
          key={i}
          src={img}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            i === current ? "opacity-100" : "opacity-0"
          } animate-slowZoom`}
        />
      ))}

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/50" />

      {/* CONTENT */}
      <div className="relative z-10 flex items-end min-h-screen p-10 md:p-20">
        <div>
          <h1 className="text-6xl md:text-8xl font-serif">Seperti Biasa</h1>

          <p className="mt-6 text-xl text-white/70 italic max-w-xl">
            "Sekalipun duniamu sedang berantakan, kamu harus bisa hidup seperti
            biasa."
          </p>
        </div>
      </div>
    </section>
  );
}
