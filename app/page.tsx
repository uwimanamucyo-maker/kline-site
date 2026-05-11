"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Inter } from "next/font/google";

import {
  Video,
  Camera,
  Mic,
  Music,
  Car,
  HeartHandshake,
} from "lucide-react";

/* ================= FONT ================= */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

/* ================= LINKS ================= */
const WHATSAPP_NUMBER = "250782705044";

const STUDIO_BOOKING_FORM =
  "https://docs.google.com/forms/d/e/1FAIpQLSfdQ0LttJBoUcMS7NJMUZyPZyxoeyc2rK5a8smsb8IxDZ5rlg/viewform";

const MOBILITY_BOOKING_FORM =
  "https://docs.google.com/forms/d/e/1FAIpQLSdwl-gFnMO2m1pYFyYmUKpZwlEdGTLFrmV7hCtHmD_0xY0GuQ/viewform";

const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

/* ================= TRANSLATIONS ================= */
const translations = {
  en: {
    services: "Our Services",
    gallery: "Featured Work",
    contact: "Contact Us",
    heroTitle: "We Build Luxury Experiences",
    heroDesc:
      "K-LINE Creative Studio Rwanda delivers premium creative production, luxury mobility, live event experiences and community empowerment designed to inspire, move and transform.",
    book: "Book Now",
    explore: "Explore Work",
  },
  rw: {
    services: "Serivisi Zacu",
    gallery: "Ibikorwa Byacu",
    contact: "Twandikire",
    heroTitle: "Dufite Inararibonye n'ubunyamwuga",
    heroDesc:
      "K-LINE Creative Studio Rwanda itanga serivisi zigezweho zirimo studio, amashusho, transportation y'amashanyarazi ndetse n’iterambere ry’abaturage.",
    book: "Tanga Itegeko",
    explore: "Reba Ibikorwa",
  },
};

const images = [
  "/gallery/1.png",
  "/gallery/2.png",
  "/gallery/3.png",
  "/gallery/4.png",
  "/gallery/5.png",
  "/gallery/6.png",
  "/gallery/8.png",
  "/gallery/9.png",
];

const sections = ["home", "services", "gallery", "contact"];

/* ================= SERVICES ================= */
const services = [
  {
    title: "Live Streaming",
    desc:
      "Professional multi-camera live streaming for conferences, church services, concerts, weddings and corporate events with crystal-clear broadcast quality.",
    icon: Video,
  },
  {
    title: "Photography & Video",
    desc:
      "Luxury cinematic photography and videography for brands, weddings, events, documentaries and premium visual storytelling.",
    icon: Camera,
  },
  {
    title: "Studio Sessions",
    desc:
      "Premium recording studio for artists, choirs, bands and creators. We work per hour (10,000 RWF/hour). Book your session now.",
    icon: Mic,
  },
  {
    title: "Sound Production",
    desc:
      "Professional sound recording, mixing, mastering and live sound engineering tailored for premium audio experiences.",
    icon: Music,
  },
  {
    title: "Prestige Mobility",
    desc:
      "Luxury electric transportation service for airport pickups, hotel transfers, executive travel and premium city rides.",
    icon: Car,
  },
  {
    title: "IJABO RYANJYE",
    desc:
      "Our community empowerment initiative helping youth through art, music, creativity, construction basics and skills development.",
    icon: HeartHandshake,
  },
];

export default function Home() {
  const [active, setActive] = useState("home");
  const [lang, setLang] = useState<"en" | "rw">("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const t = translations[lang];

  useEffect(() => {
    const handler = () => {
      const scrollPos = window.scrollY + 200;

      for (const id of sections) {
        const el = document.getElementById(id);
        if (!el) continue;

        if (
          scrollPos >= el.offsetTop &&
          scrollPos < el.offsetTop + el.offsetHeight
        ) {
          setActive(id);
        }
      }
    };

    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleMouseMove = (e: any) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    setRotate({ x, y });
  };

  return (
    <main
      className={`${inter.variable} font-sans min-h-screen bg-gradient-to-b from-white via-blue-50 to-white text-black scroll-smooth`}
    >
      {/* NAVBAR */}
      <header className="fixed top-0 w-full z-50 backdrop-blur-2xl bg-white/10 shadow-2xl border-b border-white/20">
        <div className="flex items-center justify-between px-6 md:px-12 py-5">
          <div className="flex items-center gap-3">
            <Image src="/logo.png" alt="K-LINE" width={40} height={40} />
            <div>
              <h1 className="text-white font-bold tracking-[0.3em]">K-LINE</h1>
              <p className="text-[10px] text-blue-200">
                CREATIVE STUDIO RWANDA
              </p>
            </div>
          </div>

          <nav className="hidden md:flex gap-6 text-gray-200 text-sm">
            {sections.map((sec) => (
              <a
                key={sec}
                href={`#${sec}`}
                className={active === sec ? "text-blue-300" : ""}
              >
                {sec.toUpperCase()}
              </a>
            ))}

            <button
              onClick={() => setLang(lang === "en" ? "rw" : "en")}
              className="text-blue-300"
            >
              {lang.toUpperCase()}
            </button>
          </nav>

          <button
            className="md:hidden text-white text-2xl"
            onClick={() => setMenuOpen(true)}
          >
            ☰
          </button>
        </div>
      </header>

      {/* MOBILE */}
      {menuOpen && (
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          className="fixed top-0 right-0 w-full h-full bg-black text-white z-50 p-10"
        >
          <button
            onClick={() => setMenuOpen(false)}
            className="text-3xl"
          >
            ✕
          </button>

          <div className="mt-10 flex flex-col gap-6 text-xl">
            {sections.map((sec) => (
              <a
                key={sec}
                href={`#${sec}`}
                onClick={() => setMenuOpen(false)}
              >
                {sec.toUpperCase()}
              </a>
            ))}
          </div>
        </motion.div>
      )}

      {/* HERO */}
      <section
        id="home"
        className="min-h-screen flex flex-col md:flex-row pt-20"
      >
        <div
          onMouseMove={handleMouseMove}
          className="relative w-full md:w-1/2 h-[60vh] md:h-screen overflow-hidden bg-black"
        >
          <motion.div
            animate={{
              rotateY: rotate.x,
              rotateX: -rotate.y,
              scale: 1.08,
            }}
            transition={{ type: "spring", stiffness: 60 }}
            className="relative w-full h-full"
          >
            <Image
              src="/hero.png"
              alt="Hero"
              fill
              priority
              sizes="(max-width:768px) 100vw, 50vw"
              className="object-cover scale-110 transition duration-700"
            />
          </motion.div>

          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-blue-900/10" />
        </div>

        <div className="w-full md:w-1/2 flex items-center justify-center px-8 bg-white">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="max-w-xl text-center md:text-left"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-blue-900">
              {t.heroTitle}
            </h1>

            <p className="mt-6 text-gray-600 leading-8">
              {t.heroDesc}
            </p>

            <div className="mt-10 flex gap-4 flex-col sm:flex-row">
              <a href="#gallery">
                <button className="bg-blue-900 text-white px-8 py-3 rounded-2xl hover:scale-105 transition-all duration-300 shadow-xl">
                  {t.explore}
                </button>
              </a>

              <a
                href={whatsappLink("Booking request")}
                target="_blank"
              >
                <button className="bg-blue-600 text-white px-8 py-3 rounded-2xl hover:scale-105 transition-all duration-300 shadow-xl">
                  {t.book}
                </button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <section
        id="services"
        className="px-6 md:px-12 py-28 bg-white"
      >
        <h2 className="text-4xl font-bold text-center mb-16 text-blue-900">
          {t.services}
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((s, i) => {
            const Icon = s.icon;

            return (
              <motion.div
                whileHover={{ y: -8 }}
                key={i}
                className="p-8 bg-white/80 backdrop-blur-xl rounded-3xl border border-white shadow-xl hover:shadow-2xl transition-all duration-500"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Icon className="text-blue-900 w-7 h-7" />
                  <h3 className="text-blue-900 font-semibold text-lg">
                    {s.title}
                  </h3>
                </div>

                <p className="text-gray-600 leading-7">
                  {s.desc}
                </p>

                {s.title === "Studio Sessions" && (
                  <a href={STUDIO_BOOKING_FORM} target="_blank">
                    <button className="mt-5 bg-blue-900 text-white px-5 py-2 rounded-2xl shadow-xl hover:scale-105 transition">
                      Book Studio
                    </button>
                  </a>
                )}

                {s.title === "Prestige Mobility" && (
                  <a href={MOBILITY_BOOKING_FORM} target="_blank">
                    <button className="mt-5 bg-blue-900 text-white px-5 py-2 rounded-2xl shadow-xl hover:scale-105 transition">
                      Book Ride
                    </button>
                  </a>
                )}
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* GALLERY */}
      <section
        id="gallery"
        className="px-6 md:px-12 py-28 bg-blue-50"
      >
        <h2 className="text-4xl font-bold text-center mb-16 text-blue-900">
          {t.gallery}
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {images.map((img, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="relative h-72 rounded-2xl overflow-hidden"
            >
              <Image
                src={img}
                alt="K-LINE work"
                fill
                sizes="(max-width:768px) 50vw, 25vw"
                className="object-cover hover:scale-110 transition duration-700"
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* FLOATING WHATSAPP */}
      <a
        href={whatsappLink("Hello K-LINE, I need your services")}
        target="_blank"
        className="fixed bottom-6 right-6 bg-green-500 text-white px-6 py-4 rounded-full shadow-2xl z-50 hover:scale-110 transition"
      >
        WhatsApp
      </a>

      {/* FOOTER */}
      <footer className="text-center py-12 text-gray-500 border-t bg-white/60 backdrop-blur-xl">
        © 2026 K-LINE Creative Studio Rwanda
      </footer>
    </main>
  );
}