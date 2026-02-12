"use client";

import React, { useEffect, useRef } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { MapPin, Clock, Phone, MessageCircle } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const faqs = [
  {
    question: "Apakah bisa menyaksikan penyembelihan langsung?",
    answer:
      "Tentu saja. Kami sangat mempersilakan ayah/bunda untuk datang langsung ke kandang kami di Soreang. Jika berhalangan, kami akan kirimkan video dokumentasi lengkap proses penyembelihan hingga pencacahan daging.",
  },
  {
    question: "Berapa hari sebelum acara saya harus memesan?",
    answer:
      "Idealnya H-7 sebelum acara untuk memastikan ketersediaan hewan terbaik. Namun untuk pesanan mendadak (H-3), silakan hubungi admin kami terlebih dahulu untuk pengecekan slot.",
  },
  {
    question: "Apakah pembayaran bisa dilakukan setelah pesanan sampai?",
    answer:
      "Untuk menjaga amanah, kami memberlakukan DP (Down Payment) minimal 30%. Pelunasan dapat dilakukan via transfer atau cash saat kurir kami mengantarkan paket ke lokasi Anda.",
  },
  {
    question: "Apakah ada biaya tambahan untuk pengiriman?",
    answer:
      "Gratis biaya kirim untuk seluruh wilayah Kabupaten Bandung dan sekitarnya (Radius 20km dari kandang kami).",
  },
];

const Support = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const faqRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax effect: FAQ dan Info Box bergerak berlawanan arah saat scroll
      gsap.fromTo(
        faqRef.current,
        { y: 50 },
        {
          y: -50,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        },
      );

      gsap.fromTo(
        infoRef.current,
        { y: -30 },
        {
          y: 30,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.5,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="support"
      className="py-24 bg-white overflow-hidden"
    >
      <div className="container mx-auto px-6 lg:px-20">
        <div className="flex flex-col lg:flex-row gap-16 lg:items-center">
          {/* Bagian Kiri: FAQ (Diberi padding extra agar tidak terlalu kiri) */}
          <div ref={faqRef} className="w-full lg:w-[55%] lg:pr-10">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-[#6CA651] font-bold tracking-[0.2em] text-sm mb-3">
                Bantuan & FAQ
              </h2>
              <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 leading-tight">
                Punya <span className="text-[#6CA651]">Pertanyaan</span> Terkait
                Layanan Kami?
              </h3>
            </motion.div>

            <Accordion type="single" collapsible className="w-full space-y-2">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="border-b border-gray-100 py-2"
                >
                  <AccordionTrigger className="text-left font-bold text-gray-800 hover:text-[#6CA651] transition-colors text-lg hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-500 leading-relaxed text-base">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Bagian Kanan: Info Lokasi & Mini Map */}
          <div ref={infoRef} className="w-full lg:w-[45%]">
            <div className="bg-zinc-50 p-10 rounded-[3rem] border border-gray-100 shadow-2xl shadow-black/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <MessageCircle size={120} className="text-[#6CA651]" />
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-10 flex items-center gap-3">
                <div className="bg-[#6CA651] p-2 rounded-lg">
                  <MapPin className="text-white w-6 h-6" />
                </div>
                Lokasi Kandang
              </h3>

              <div className="space-y-8 relative z-10">
                <div className="flex gap-5">
                  <div className="bg-white p-4 rounded-2xl shadow-sm h-fit border border-gray-100">
                    <MapPin className="w-6 h-6 text-[#6CA651]" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-lg">
                      Alamat Kantor
                    </p>
                    <p className="text-gray-500 font-medium">
                      Jl. Soreang - Banjaran No. 45, <br />
                      Kec. Soreang, Kabupaten Bandung, <br />
                      Jawa Barat 40911
                    </p>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="bg-white p-4 rounded-2xl shadow-sm h-fit border border-gray-100">
                    <Clock className="w-6 h-6 text-[#6CA651]" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-lg">
                      Jam Operasional
                    </p>
                    <p className="text-gray-500 font-medium">
                      Setiap Hari: 08.00 - 17.00 WIB
                    </p>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="bg-white p-4 rounded-2xl shadow-sm h-fit border border-gray-100">
                    <Phone className="w-6 h-6 text-[#6CA651]" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-lg">
                      Konsultasi Gratis
                    </p>
                    <p className="text-[#6CA651] font-bold text-xl">
                      0812-3456-7890
                    </p>
                  </div>
                </div>
              </div>

              {/* Map Preview */}
              <div className="mt-10 w-full h-56 bg-gray-200 rounded-[2rem] overflow-hidden border-4 border-white shadow-inner">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126715.48515033229!2d107.5029311!3d-7.02525!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68ee6637d74f2d%3A0x301e8f1fc28b8d0!2sSoreang%2C%20Kabupaten%20Bandung%2C%20Jawa%20Barat!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid"
                  className="w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-700"
                  allowFullScreen
                  loading="lazy"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Support;
