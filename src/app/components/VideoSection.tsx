"use client";

import { useEffect, useState } from "react";

export default function VideoSection() {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setOffset(window.scrollY * 0.4);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative h-[140vh] overflow-hidden">
      {/* VIDEO PARALLAX */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute w-full h-[120%] object-cover"
        style={{
          transform: `translateY(${offset}px)`,
        }}
      >
        <source src="/video/bg.mp4" type="video/mp4" />
      </video>

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/60" />

      {/* TEXT */}
      <div className="relative z-10 flex items-center justify-center h-full px-6">
        <p className="font-serif italic text-center text-2xl md:text-4xl leading-relaxed max-w-4xl text-white/90">
          “Terkadang hidup seperti biasa tidak semudah bagi beberapa orang...
          mungkin disaat ditinggal selama-lamanya orang yang dicintai,
          dikecewakan, dijatuhkan, dipecat, atau Gerd Anxiety kambuh terus
          menerus. Menjalani hidup 'seperti biasa' bisa terasa sangat susah. Ini
          adalah catatanku ketika bisa kembali hidup dengan nyaman dan tentram.”
        </p>
      </div>
    </section>
  );
}
