"use client";

import { useState } from "react";
import { motion } from "framer-motion";

type FashionPhoto = {
  title: string;
  caption: string;
  image: string;
};

// Tambahkan foto ke folder public/fashion/ lalu daftarkan di array ini.
const fashionPhotos: FashionPhoto[] = [
  {
    title: "Earth Tone Look",
    caption: "Jaket cokelat motif herringbone dengan wide-leg denim & kamera retro.",
    image: "/fashion/fashion-1.jpeg",
  },
  {
    title: "Street Casual",
    caption: "Outfit santai earth tone dipadukan dengan sunglasses dan sneakers putih.",
    image: "/fashion/fashion-2.jpeg",
  },
  {
    title: "Polka Café Style",
    caption: "Blouse polkadot putih dengan kulot denim dan tas suede cokelat.",
    image: "/fashion/fashion-3.jpeg",
  },
  {
    title: "Matcha Afternoon",
    caption: "Gaya kasual manis di kafe dengan sentuhan monochrome polkadot.",
    image: "/fashion/fashion-4.jpeg",
  },
];

export default function Fashion() {
  const [selected, setSelected] = useState<FashionPhoto | null>(null);

  return (
    <section id="fashion" className="px-6 md:px-16 lg:px-20 py-14 md:py-20">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-bold">Update Fashion</h2>
        <p className="text-gray-400 mt-3 max-w-xl mx-auto">
          Galeri foto gaya dan outfit terbaru saya.
        </p>
      </div>

      {fashionPhotos.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {fashionPhotos.map((item, i) => (
            <motion.div
              key={item.image + i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              onClick={() => setSelected(item)}
              className="group cursor-pointer bg-white/5 rounded-2xl overflow-hidden border border-purple-500/60 hover:border-purple-400 hover:scale-[1.02] transition shadow-lg hover:shadow-purple-500/30"
            >
              <div className="aspect-[3/4] overflow-hidden bg-black/30">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition duration-500"
                />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg">{item.title}</h3>
                <p className="text-sm text-gray-400 mt-1">{item.caption}</p>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((slot) => (
            <div
              key={slot}
              className="aspect-[3/4] rounded-2xl border-2 border-dashed border-purple-500/40 bg-white/5 flex flex-col items-center justify-center p-6 text-center"
            >
              <span className="text-3xl mb-3">📸</span>
              <p className="font-semibold text-purple-300">
                Slot Foto Fashion #{slot}
              </p>
              <p className="text-xs text-gray-400 mt-2">
                Menunggu foto ditambahkan ke{" "}
                <code className="text-purple-300">public/fashion/</code>
              </p>
            </div>
          ))}
        </div>
      )}

      {selected && (
        <div
          onClick={() => setSelected(null)}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#111] border border-purple-500 rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl"
          >
            <div className="bg-black/60 flex justify-center">
              <img
                src={selected.image}
                alt={selected.title}
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>
            <div className="p-5 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold">{selected.title}</h3>
                <p className="text-sm text-gray-400 mt-1">{selected.caption}</p>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-full text-sm shrink-0 transition"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
