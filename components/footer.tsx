import React from "react";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Instagram,
  Facebook,
  MessageCircle,
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-100">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Kolom 1: Brand & Bio */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-[#6CA651]">
              Bumi<span className="text-gray-800">Aqiqah</span>
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed">
              Layanan aqiqah amanah dan profesional sejak 2015. Kami berkomitmen
              menyediakan hewan terbaik sesuai syariat Islam untuk buah hati
              Anda.
            </p>
            <div className="flex space-x-4 pt-2">
              <Link
                href="#"
                className="text-gray-400 hover:text-[#6CA651] transition-colors"
              >
                <Instagram size={20} />
              </Link>
              <Link
                href="#"
                className="text-gray-400 hover:text-[#6CA651] transition-colors"
              >
                <Facebook size={20} />
              </Link>
              <Link
                href="#"
                className="text-gray-400 hover:text-[#6CA651] transition-colors"
              >
                <MessageCircle size={20} />
              </Link>
            </div>
          </div>

          {/* Kolom 2: Tautan Cepat */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-6">Navigasi</h3>
            <ul className="space-y-4 text-sm text-gray-500">
              <li>
                <Link
                  href="#about"
                  className="hover:text-[#6CA651] transition-colors"
                >
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link
                  href="#paket"
                  className="hover:text-[#6CA651] transition-colors"
                >
                  Paket Aqiqah
                </Link>
              </li>
              <li>
                <Link
                  href="#testimonial"
                  className="hover:text-[#6CA651] transition-colors"
                >
                  Testimoni
                </Link>
              </li>
              <li>
                <Link
                  href="#faq"
                  className="hover:text-[#6CA651] transition-colors"
                >
                  Bantuan (FAQ)
                </Link>
              </li>
            </ul>
          </div>

          {/* Kolom 3: Layanan Kami */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-6">Layanan</h3>
            <ul className="space-y-4 text-sm text-gray-500">
              <li>Aqiqah Anak Laki-laki</li>
              <li>Aqiqah Anak Perempuan</li>
              <li>Kurban & Nazar</li>
              <li>Penyaluran Sedekah</li>
            </ul>
          </div>

          {/* Kolom 4: Kontak */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-6">Hubungi Kami</h3>
            <ul className="space-y-4 text-sm text-gray-500">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-[#6CA651] shrink-0" />
                <span>Jl. Raya Ibadah No. 123, Jakarta Selatan, Indonesia</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-[#6CA651] shrink-0" />
                <span>+62 812 3456 7890</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-[#6CA651] shrink-0" />
                <span>halo@aqiqahceria.com</span>
              </li>
            </ul>
          </div>
        </div>

        <hr className="my-10 border-gray-100" />

        {/* Baris Bawah: Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>© {currentYear} Aqiqah Ceria. Seluruh Hak Cipta Dilindungi.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:underline">
              Kebijakan Privasi
            </Link>
            <Link href="#" className="hover:underline">
              Syarat & Ketentuan
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
