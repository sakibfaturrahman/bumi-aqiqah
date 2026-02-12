"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Home", href: "#" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Paket", href: "#paket" },
  { name: "Testimonial", href: "#testimonial" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [active, setActive] = useState("Home");

  // Efek ganti background saat scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
        isScrolled
          ? "bg-white/80 backdrop-blur-md shadow-sm py-3"
          : "bg-transparent",
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="text-2xl font-bold tracking-tighter">
          <span className={isScrolled ? "text-[#6CA651]" : "text-white"}>
            Bumi
          </span>
          <span className={isScrolled ? "text-slate-800" : "text-slate-200"}>
            Aqiqah
          </span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setActive(link.name)}
              className={cn(
                "relative text-sm font-medium transition-colors duration-300 pb-1",
                // Warna teks berdasarkan kondisi scroll
                isScrolled
                  ? "text-slate-600 hover:text-[#6CA651]"
                  : "text-white/90 hover:text-white",
                // Indikator Aktif (Garis Bawah)
                active === link.name && "text-[#6CA651]",
              )}
            >
              {link.name}
              {active === link.name && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#6CA651] rounded-full" />
              )}
            </Link>
          ))}
        </div>

        {/* CTA Button */}
        <div className="flex items-center gap-4">
          <Button
            className={cn(
              "rounded-full px-6 transition-all",
              isScrolled
                ? "bg-[#6CA651] hover:bg-[#5a8c43] text-white"
                : "bg-white text-[#6CA651] hover:bg-slate-100",
            )}
          >
            Hubungi Kami
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
