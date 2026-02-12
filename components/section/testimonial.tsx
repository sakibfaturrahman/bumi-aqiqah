"use client";

import React, { useEffect, useRef } from "react";
import { Star, Quote } from "lucide-react";
import { motion, Variants } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const testimonials = [
  {
    name: "Ibu Fatimah",
    role: "Orang Tua Azzam",
    content:
      "Alhamdulillah, masakannya enak sekali dan tidak bau prengus. Pengiriman tepat waktu bahkan sebelum acara dimulai. Sangat merekomendasikan!",
    rating: 5,
  },
  {
    name: "Bapak Ahmad",
    role: "Orang Tua Keisha",
    content:
      "Proses pemotongannya transparan, saya dikirimi video dokumentasinya. Syar'i dan sangat membantu untuk kami yang sibuk.",
    rating: 5,
  },
  {
    name: "Ibu Sarah",
    role: "Orang Tua Yusuf",
    content:
      "Paket nasi kotaknya rapi dan porsinya pas. Souvenirnya juga cantik. Terima kasih Aqiqah Ceria!",
    rating: 5,
  },
  {
    name: "Bapak Ridwan",
    role: "Orang Tua Alif",
    content:
      "Kambingnya jantan dan sehat, saya lihat sendiri prosesnya. Masakan rendangnya juara, tamu-tamu banyak yang puji.",
    rating: 5,
  },
  {
    name: "Ibu Diana",
    role: "Orang Tua Arkan",
    content:
      "CS nya sangat responsif. Tanya-tanya jam 10 malam pun masih dijawab dengan ramah. Recomended seller!",
    rating: 5,
  },
  {
    name: "Bapak Hendra",
    role: "Orang Tua Sofia",
    content:
      "Baru pertama kali pakai jasa aqiqah online, awalnya ragu tapi ternyata hasilnya luar biasa. Sangat amanah.",
    rating: 5,
  },
];

const Testimonial = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gridRef.current?.children;
      if (cards) {
        Array.from(cards).forEach((card) => {
          // ANIMASI REVEAL YANG LEBIH TENANG (Subtle)
          gsap.fromTo(
            card,
            {
              opacity: 0,
              y: 40, // Dikurangi dari 100 ke 40 agar tidak terlalu agresif
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                start: "top 92%", // Muncul sedikit lebih lambat
                end: "bottom 8%",
                toggleActions: "play reverse play reverse",
                // Konsisten: Masuk/keluar dari arah mana pun tetap sinkron
              },
            },
          );
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="testimonial"
      className="py-24 bg-zinc-50 overflow-hidden"
    >
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-[#6CA651] font-bold tracking-[0.3em] text-sm mb-4"
          >
            Testimoni
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight"
          >
            Dipercaya Ribuan <span className="text-[#6CA651]">Keluarga</span>
          </motion.h3>
          <p className="text-gray-500 text-lg font-medium">
            Kepuasan ayah & bunda adalah prioritas kami. Berikut adalah cerita
            tulus dari mereka yang telah mempercayakan momen aqiqah kepada kami.
          </p>
        </div>

        {/* Testimonial Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {testimonials.map((item, idx) => (
            <div
              key={idx}
              className="bg-white p-10 rounded-[2.5rem] shadow-[0_10px_30px_rgba(0,0,0,0.02)] relative flex flex-col justify-between transition-all duration-300 border border-transparent hover:border-[#6CA651]/20 group hover:shadow-xl hover:shadow-[#6CA651]/5"
            >
              <Quote className="absolute top-8 right-10 text-[#6CA651]/5 w-16 h-16 group-hover:scale-110 transition-transform" />

              <div>
                <div className="flex gap-1 mb-6">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-[#6CA651] text-[#6CA651]"
                    />
                  ))}
                </div>

                <p className="text-gray-700 font-medium mb-8 leading-relaxed text-lg">
                  "{item.content}"
                </p>
              </div>

              <div className="flex items-center gap-4 border-t border-gray-50 pt-8 mt-auto">
                <div className="w-14 h-14 bg-gradient-to-br from-[#6CA651] to-[#5a8c43] rounded-2xl flex items-center justify-center font-bold text-white text-xl shadow-lg shadow-[#6CA651]/20">
                  {item.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-extrabold text-gray-900 text-base">
                    {item.name}
                  </h4>
                  <p className="text-xs font-bold text-[#6CA651] tracking-wider">
                    {item.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Rating Summary Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-24 py-10 px-8 bg-white rounded-[3rem] border border-gray-100 shadow-xl shadow-black/[0.02] flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 max-w-4xl mx-auto"
        >
          <div className="text-center">
            <span className="block text-5xl font-bold text-gray-900 mb-2">
              4.9
            </span>
            <div className="flex justify-center mb-2">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 fill-[#6CA651] text-[#6CA651]"
                />
              ))}
            </div>
            <p className="text-xs font-bold text-gray-400 tracking-widest">
              Google Rating
            </p>
          </div>

          <div className="hidden md:block w-px h-20 bg-gray-100"></div>

          <div className="text-center md:text-left">
            <p className="text-gray-900 font-bold text-xl mb-1 leading-none">
              Sudah 10.000+ Hewan Aqiqah
            </p>
            <p className="text-gray-500 font-medium mt-2">
              Telah tersalurkan dengan amanah sejak 2015.
            </p>
          </div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-[#6CA651] text-white px-8 py-4 rounded-2xl font-bold text-sm tracking-widest cursor-pointer shadow-lg shadow-[#6CA651]/30 transition-all hover:bg-[#5a8c43]"
          >
            Lihat Semua Ulasan
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonial;
