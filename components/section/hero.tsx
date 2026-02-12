"use client";

import React, { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { gsap } from "gsap";
import { motion } from "framer-motion";

const Hero = () => {
  const titleRef = useRef(null);
  const subRef = useRef(null);
  const btnRef = useRef(null);
  const bgRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

    // Animasi Panning Background agar tidak statis
    gsap.to(bgRef.current, {
      scale: 1.1,
      duration: 20,
      repeat: -1,
      yoyo: true,
      ease: "linear",
    });

    tl.fromTo(
      titleRef.current,
      { y: 80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, delay: 0.3 },
    )
      .fromTo(
        subRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1 },
        "-=0.8",
      )
      .fromTo(
        btnRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        "-=0.6",
      );
  }, []);

  return (
    <section className="relative h-[95vh] w-full flex items-center justify-center overflow-hidden bg-black">
      {/* Background Image dengan Overlay yang Diperkuat */}
      <div
        ref={bgRef}
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://www.pakolesonline.com/wp-content/uploads/2024/01/IMG_52234.jpg')",
        }}
      >
        {/* Dual Overlay: Dark Overlay + Radial Gradient untuk fokus tengah */}
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h1
            ref={titleRef}
            className="text-4xl md:text-7xl font-extrabold tracking-tight mb-6 text-white drop-shadow-2xl"
          >
            Ibadah Aqiqah <br />
            <span className="text-[#6CA651] drop-shadow-[0_2px_10px_rgba(108,166,81,0.5)]">
              Sesuai Syariat & Mudah
            </span>
          </h1>

          <p
            ref={subRef}
            className="mx-auto max-w-2xl text-lg md:text-2xl text-gray-200 mb-10 leading-relaxed font-medium drop-shadow-md"
          >
            Layanan profesional dengan hewan terbaik, pengolahan higienis, dan
            penyaluran amanah langsung ke tangan yang berhak.
          </p>

          <div
            ref={btnRef}
            className="flex flex-col sm:flex-row gap-5 justify-center items-center"
          >
            <Button
              size="lg"
              className="bg-[#6CA651] hover:bg-[#5a8c43] text-white px-10 py-7 rounded-full text-xl font-bold shadow-xl shadow-[#6CA651]/30 transition-all hover:scale-105"
            >
              Pilih Paket Sekarang
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-white/10 backdrop-blur-md border-2 border-white text-white hover:bg-white hover:text-[#6CA651] px-10 py-7 rounded-full text-xl font-bold transition-all"
            >
              Tanya via WhatsApp
            </Button>
          </div>
        </div>
      </div>

      {/* Dekorasi Lengkung Bawah yang lebih halus */}
      <div className="absolute bottom-0 w-full leading-[0] transform rotate-180">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="relative block w-full h-[80px] fill-white"
        >
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V120H0V56.44Z"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;
