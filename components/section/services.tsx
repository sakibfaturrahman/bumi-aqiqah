"use client";

import React, { useEffect, useRef } from "react";
import { motion, Variants } from "framer-motion";
import { Utensils, Truck, ClipboardCheck, Handshake } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const services = [
  {
    title: "Pemilihan Hewan Syar'i",
    description:
      "Hewan dipastikan cukup umur, sehat, dan tidak cacat sesuai kriteria syariat Islam.",
    icon: ClipboardCheck,
  },
  {
    title: "Masakan Anti Prengus",
    description:
      "Olahan daging dengan bumbu rempah pilihan, dijamin empuk dan tidak bau prengus.",
    icon: Utensils,
  },
  {
    title: "Pengiriman Tepat Waktu",
    description:
      "Armada khusus yang memastikan paket sampai ke lokasi Anda sebelum acara dimulai.",
    icon: Truck,
  },
  {
    title: "Penyaluran Amanah",
    description:
      "Membantu menyalurkan paket aqiqah ke panti asuhan atau yayasan yang membutuhkan.",
    icon: Handshake,
  },
];

const Services = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = cardsContainerRef.current?.children;

      if (cards) {
        Array.from(cards).forEach((card, i) => {
          // 1. ANIMASI REVEAL (MUNCUL DARI ATAS/BAWAH SESUAI SCROLL)
          gsap.fromTo(
            card,
            {
              opacity: 0,
              y: 100, // Start position dari bawah
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                start: "top 90%", // Muncul saat kartu masuk dari bawah
                end: "bottom 10%", // Batas saat kartu keluar ke atas
                toggleActions: "play reverse play reverse",
                // Penjelasan:
                // play (scroll down masuk)
                // reverse (scroll down keluar ke atas)
                // play (scroll up masuk dari atas)
                // reverse (scroll up keluar ke bawah)
              },
            },
          );

          // 2. ANIMASI PARALLAX (MENGIKUTI GERAKAN SCROLL)
          // Ini membuat kartu seolah-olah mengambang saat di-scroll
          gsap.to(card, {
            y: -50 * (i + 0.5), // Kecepatan berbeda tiap kartu
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1, // Mengunci gerakan ke scrollbar
            },
          });
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="py-24 bg-[#F8FAFC] overflow-hidden"
    >
      <div className="container mx-auto px-6">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto mb-32 text-center"
        >
          <span className="text-[#6CA651] font-bold tracking-[0.3em] uppercase text-xs bg-[#6CA651]/10 px-4 py-2 rounded-full mb-4 inline-block">
            Our Services
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mt-4 leading-tight">
            Layanan Aqiqah <span className="text-[#6CA651]">Terpercaya</span>
          </h2>
          <p className="text-slate-500 mt-4 text-lg font-medium">
            Kami memastikan setiap proses aqiqah dijalankan dengan penuh amanah
            dan kualitas rasa yang terjaga.
          </p>
        </motion.div>

        {/* Grid Services */}
        <div
          ref={cardsContainerRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12"
        >
          {services.map((service, index) => (
            <div
              key={index}
              className="relative group bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100 flex flex-col items-center text-center transition-all duration-300 hover:shadow-2xl hover:shadow-[#6CA651]/10"
            >
              <div className="relative mb-10">
                <div className="absolute inset-0 bg-[#6CA651]/20 blur-2xl rounded-full group-hover:bg-[#6CA651]/40 transition-colors" />
                <div className="relative w-24 h-24 bg-white border border-slate-50 rounded-[2rem] shadow-inner flex items-center justify-center group-hover:bg-[#6CA651] group-hover:rotate-[10deg] transition-all duration-500">
                  <service.icon className="w-12 h-12 text-[#6CA651] group-hover:text-white transition-colors" />
                </div>
              </div>

              <h4 className="text-2xl font-bold text-slate-800 mb-4 group-hover:text-[#6CA651] transition-colors">
                {service.title}
              </h4>
              <p className="text-slate-500 leading-relaxed text-sm font-medium">
                {service.description}
              </p>

              <div className="absolute top-8 right-10 opacity-5 text-6xl font-black text-slate-900 select-none group-hover:opacity-10 transition-opacity">
                0{index + 1}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
