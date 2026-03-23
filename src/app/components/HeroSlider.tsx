"use client";

import { useState, useEffect } from "react";

const images = [
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1511447333015-45b65e60f6d5?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1920&q=80",
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen w-full flex items-end justify-start overflow-hidden">
      {/* SLIDER LAYER */}
      {images.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={img}
            alt={`Slide ${index}`}
            className="h-full w-full object-cover brightness-[0.4] animate-slowZoom"
          />
        </div>
      ))}

      {/* OVERLAY GRADIENT */}
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-black via-black/20 to-transparent" />

      {/* TEXT CONTENT */}
      <div className="relative z-20 w-full p-10 md:p-20 mb-10 animate-fadeIn">
        <div className="max-w-4xl">
          <h1 className="font-serif text-6xl md:text-8xl font-medium tracking-tight leading-none text-white/95">
            Seperti Biasa
          </h1>
          <div className="w-24 h-1 bg-white/70 mt-6 mb-8 rounded-full" />
          <p className="text-xl md:text-3xl font-light text-white/80 leading-relaxed max-w-2xl font-serif italic">
            "Sekalipun duniamu sedang berantakan, kamu harus bisa hidup seperti
            biasa."
          </p>
        </div>
      </div>

      {/* SLIDER INDICATOR */}
      <div className="absolute bottom-10 right-10 z-30 flex gap-2">
        {images.map((_, i) => (
          <div
            key={i}
            className={`h-1 transition-all duration-300 ${
              i === current ? "w-8 bg-white" : "w-2 bg-white/30"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
