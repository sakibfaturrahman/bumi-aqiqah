"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award, Users, Heart } from "lucide-react";
import { motion } from "framer-motion";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const features = [
  {
    icon: <Award className="w-6 h-6 text-[#6CA651]" />,
    title: "Sesuai Syariat",
    desc: "Pemilihan dan penyembelihan hewan dipastikan memenuhi syarat sah aqiqah.",
  },
  {
    icon: <Users className="w-6 h-6 text-[#6CA651]" />,
    title: "Tim Profesional",
    desc: "Dikelola oleh juru masak dan tim operasional yang berpengalaman.",
  },
];

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Animasi Paralaks Gambar (Tetap Menggunakan Scrub agar halus)
      gsap.fromTo(
        imageRef.current,
        { y: 100 },
        {
          y: -100,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.5,
          },
        },
      );

      // 2. EFEK KONTEN: Muncul dari bawah (saat scroll down) & Muncul dari atas (saat scroll up)
      // Kita gunakan toggleActions agar animasi berulang/reverse sesuai arah scroll
      gsap.fromTo(
        contentRef.current,
        {
          opacity: 0,
          y: 100, // Mulai dari bawah
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: contentRef.current,
            start: "top 85%", // Muncul saat elemen hampir terlihat di bawah
            end: "bottom 15%", // Keluar saat elemen hampir hilang di atas
            toggleActions: "play reverse play reverse",
            // Urutan: OnEnter, OnLeave, OnEnterBack, OnLeaveBack
          },
        },
      );

      // 3. Animasi Badge yang lebih dinamis
      gsap.fromTo(
        badgeRef.current,
        { scale: 0.5, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          scrollTrigger: {
            trigger: badgeRef.current,
            start: "top 90%",
            toggleActions: "play reverse play reverse",
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-24 bg-white overflow-hidden"
    >
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Bagian Visual (Kiri) */}
          <div className="relative w-full lg:w-1/2">
            <div
              ref={imageRef}
              className="relative z-10 rounded-3xl overflow-hidden shadow-2xl"
            >
              <Image
                src="https://images.pexels.com/photos/34302859/pexels-photo-34302859.jpeg?cs=srgb&dl=pexels-memet-oz-296480690-34302859.jpg&fm=jpg"
                alt="Tentang Kami"
                width={800}
                height={1000}
                className="object-cover w-full h-[600px] scale-125 transition-transform duration-700"
              />
            </div>

            <div className="absolute -bottom-10 -right-10 w-72 h-72 bg-[#6CA651]/10 -z-0 rounded-full blur-[100px]" />
            <div className="absolute -top-10 -left-10 border-[12px] border-[#6CA651]/5 w-48 h-48 -z-0 rounded-full" />

            <div
              ref={badgeRef}
              className="absolute top-20 -right-8 z-20 hidden md:block"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="bg-white p-5 rounded-2xl shadow-2xl border border-gray-50 flex items-center gap-4"
              >
                <div className="bg-[#6CA651] p-3 rounded-xl shadow-lg shadow-[#6CA651]/30">
                  <Heart className="text-white w-6 h-6" />
                </div>
                <div>
                  <p className="text-xl font-black text-gray-900 leading-none">
                    10k+
                  </p>
                  <p className="text-[10px] text-gray-400 uppercase tracking-tighter mt-1 font-bold">
                    Keluarga Bahagia
                  </p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Bagian Teks (Kanan) */}
          <div ref={contentRef} className="w-full lg:w-1/2 space-y-10">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2">
                <span className="w-8 h-[2px] bg-[#6CA651]"></span>
                <h3 className="text-[#6CA651] font-bold tracking-[0.2em] uppercase text-sm">
                  Tentang Kami
                </h3>
              </div>

              <h2 className="text-4xl md:text-6xl font-black text-gray-900 leading-[1.1]">
                Melayani dengan Hati, Menjaga{" "}
                <span className="text-[#6CA651]">Amanah</span> Syar'i
              </h2>

              <p className="text-gray-500 leading-relaxed text-xl font-medium">
                Sejak 2015, kami hadir membantu para orang tua menjalankan
                ibadah aqiqah dengan cara praktis namun tetap sempurna sesuai
                tuntunan sunnah.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((item, idx) => (
                <div
                  key={idx}
                  className="group p-6 bg-white border border-gray-100 rounded-2xl shadow-sm hover:border-[#6CA651]/30 transition-all duration-300"
                >
                  <div className="mb-4 bg-zinc-50 w-fit p-3 rounded-xl group-hover:bg-[#6CA651]/10 transition-colors">
                    {item.icon}
                  </div>
                  <h4 className="font-bold text-gray-900 text-lg mb-2">
                    {item.title}
                  </h4>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-8 border-t border-gray-100 flex flex-col sm:flex-row items-center gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden"
                  >
                    <img src={`https://i.pravatar.cc/150?u=${i}`} alt="user" />
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-600 font-semibold text-center sm:text-left">
                Dahulu <span className="text-[#6CA651]">1.200+</span> orang
                telah bergabung hari ini
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
