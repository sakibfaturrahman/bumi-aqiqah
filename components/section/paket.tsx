"use client";

import React, { useEffect, useRef } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, Variants } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const packages = [
  {
    name: "Paket Hemat",
    price: "1.500.000",
    desc: "Cocok untuk syukuran sederhana.",
    features: [
      "1 Ekor Kambing Betina",
      "Masak Teriyaki/Gulai",
      "60 Kotak Nasi",
      "Sertifikat Aqiqah",
      "Free Ongkir*",
    ],
    isPopular: false,
  },
  {
    name: "Paket Barokah",
    price: "2.800.000",
    desc: "Pilihan favorit para orang tua.",
    features: [
      "1 Ekor Kambing Jantan",
      "3 Menu Masakan",
      "100 Kotak Nasi",
      "Sertifikat & Bingkai",
      "Souvenir Cantik",
      "Free Ongkir",
    ],
    isPopular: true,
  },
  {
    name: "Paket Premium",
    price: "4.500.000",
    desc: "Layanan lengkap tanpa repot.",
    features: [
      "2 Ekor Kambing Jantan",
      "5 Menu Masakan",
      "150 Kotak Nasi",
      "Video Dokumentasi",
      "Sertifikat Exclusive",
      "Free Ongkir",
    ],
    isPopular: false,
  },
];

const Paket = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = cardsRef.current?.children;

      if (cards) {
        Array.from(cards).forEach((card, i) => {
          // 1. ANIMASI REVEAL (MUNCUL DARI ATAS/BAWAH SESUAI SCROLL)
          gsap.fromTo(
            card,
            {
              opacity: 0,
              y: 100,
            },
            {
              opacity: 1,
              y: 0,
              duration: 1,
              ease: "power4.out",
              scrollTrigger: {
                trigger: card,
                start: "top 90%",
                end: "bottom 10%",
                toggleActions: "play reverse play reverse",
              },
            },
          );

          // 2. PARALLAX HALUS (STAGGERED)
          gsap.to(card, {
            y: i === 1 ? -50 : -30, // Kartu tengah (Populer) bergerak lebih tinggi
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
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
      id="paket"
      className="py-24 bg-white overflow-hidden"
    >
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <h2 className="text-[#6CA651] font-bold uppercase tracking-[0.2em] text-sm mb-3">
            Daftar Harga
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Pilih Paket Aqiqah Terbaik
          </h3>
          <p className="text-gray-500 text-lg font-medium">
            Tersedia berbagai pilihan paket yang dapat disesuaikan dengan
            kebutuhan dan anggaran Anda.
          </p>
        </motion.div>

        {/* Pricing Cards Container */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch"
        >
          {packages.map((pkg, idx) => (
            <div
              key={idx}
              className={`relative p-10 rounded-[3rem] border flex flex-col transition-all duration-500 group ${
                pkg.isPopular
                  ? "border-[#6CA651] shadow-[0_30px_60px_rgba(108,166,81,0.15)] z-10 bg-white"
                  : "border-gray-100 shadow-sm bg-zinc-50/50"
              } hover:shadow-2xl hover:shadow-[#6CA651]/10`}
            >
              {pkg.isPopular && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-[#6CA651] text-white px-8 py-2 rounded-full text-xs font-bold tracking-widest shadow-xl ring-4 ring-white">
                  Best Seller
                </div>
              )}

              <div className="mb-10 text-center">
                <h4 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-[#6CA651] transition-colors">
                  {pkg.name}
                </h4>
                <p className="text-sm text-gray-400 font-bold mb-8 tracking-tighter">
                  {pkg.desc}
                </p>
                <div className="flex items-start justify-center gap-1 text-[#6CA651]">
                  <span className="text-xl font-bold mt-2">Rp</span>
                  <span className="text-6xl font-bold tracking-tighter text-gray-900">
                    {pkg.price}
                  </span>
                </div>
              </div>

              <ul className="space-y-5 mb-12 flex-grow">
                {pkg.features.map((feature, fIdx) => (
                  <li
                    key={fIdx}
                    className="flex items-center gap-4 text-sm font-bold text-gray-600"
                  >
                    <div
                      className={`p-1.5 rounded-full shadow-inner ${
                        pkg.isPopular
                          ? "bg-[#6CA651] text-white"
                          : "bg-gray-200 text-gray-500"
                      }`}
                    >
                      <Check className="w-3 h-3" strokeWidth={5} />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                className={`w-full rounded-[1.5rem] py-8 text-lg font-bold transition-all duration-300 transform group-hover:scale-[1.02] ${
                  pkg.isPopular
                    ? "bg-[#6CA651] hover:bg-[#5a8c43] text-white shadow-xl shadow-[#6CA651]/30"
                    : "bg-white border-2 border-gray-100 text-gray-900 hover:border-[#6CA651] hover:text-[#6CA651]"
                }`}
              >
                Pesan Sekarang
              </Button>
            </div>
          ))}
        </div>

        {/* Note */}
        <div className="mt-20 flex flex-col items-center">
          <div className="w-16 h-1 bg-gray-100 rounded-full mb-6" />
          <p className="text-center text-gray-400 text-xs italic font-bold  tracking-widest">
            *Harga mengikuti fluktuasi pasar hewan ternak lokal
          </p>
        </div>
      </div>
    </section>
  );
};

export default Paket;
