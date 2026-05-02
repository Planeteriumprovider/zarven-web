"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { TrendingUp, Smartphone, Gamepad2, Coins } from "lucide-react";
import { useRef } from "react";
export default function ZarvenLanding() {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"],
  });

  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacityText = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <main className="bg-[#050505] text-white overflow-x-hidden">
      {/* HERO SECTION */}
      <section
        ref={targetRef}
        className="relative h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Animierter Background-Gradient */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-green-500/20 rounded-full blur-[120px] animate-pulse" />
        </div>

        <motion.div
          style={{ y: yText, opacity: opacityText }}
          className="relative z-10 text-center px-4"
        >
          <span className="px-4 py-1 rounded-full border border-green-500/30 bg-green-500/10 text-green-400 text-sm mb-6 inline-block">
            Next-Gen WhatsApp Economy
          </span>
          <h1 className="text-8xl md:text-9xl font-black tracking-tighter mb-6 bg-gradient-to-b from-white to-gray-500 bg-clip-text text-transparent">
            ZARVEN
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto mb-10">
            Der krasseste WhatsApp-Bot für Aktien-Trading, Games und tägliche
            Belohnungen. Echte Kurse. Virtuelles Imperium.
          </p>
          <button className="bg-green-500 hover:bg-green-400 text-black font-bold py-4 px-10 rounded-full transition-all transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(34,197,94,0.4)]">
            Jetzt auf WhatsApp starten
          </button>
        </motion.div>
      </section>

      {/* FEATURES SECTION (Bento Grid) */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold mb-16 text-center">Warum ZARVEN?</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Feature 1: Aktien */}
          <div className="md:col-span-2 group relative p-8 rounded-3xl border border-white/10 bg-white/5 overflow-hidden hover:border-green-500/50 transition-colors">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-30 transition-opacity">
              <TrendingUp size={160} />
            </div>
            <TrendingUp className="text-green-500 mb-4" size={40} />
            <h3 className="text-3xl font-bold mb-4">Real-Time Stocks</h3>
            <p className="text-gray-400 text-lg max-w-md">
              Handle mit echten Aktienkursen von Tesla bis Apple. Nutze dein
              In-Game Guthaben und werde zum WhatsApp-Wolf-of-Wall-Street.
            </p>
          </div>

          {/* Feature 2: Daily Games */}
          <div className="group p-8 rounded-3xl border border-white/10 bg-white/5 hover:border-blue-500/50 transition-colors">
            <Gamepad2 className="text-blue-500 mb-4" size={40} />
            <h3 className="text-2xl font-bold mb-4">Daily Games</h3>
            <p className="text-gray-400">
              Jeden Tag neue Herausforderungen und Belohnungen. Verpasse keinen
              Streak!
            </p>
          </div>

          {/* Feature 3: Economy */}
          <div className="group p-8 rounded-3xl border border-white/10 bg-white/5 hover:border-yellow-500/50 transition-colors">
            <Coins className="text-yellow-500 mb-4" size={40} />
            <h3 className="text-2xl font-bold mb-4">Währungssystem</h3>
            <p className="text-gray-400">
              Ein stabiles System für Handel, Wetten und exklusive Items direkt
              im Chat.
            </p>
          </div>

          {/* Feature 4: Integration */}
          <div className="md:col-span-2 group p-8 rounded-3xl border border-white/10 bg-white/5 hover:border-purple-500/50 transition-colors flex items-center gap-8">
            <div>
              <Smartphone className="text-purple-500 mb-4" size={40} />
              <h3 className="text-3xl font-bold mb-4">Einfach über WhatsApp</h3>
              <p className="text-gray-400 text-lg">
                Keine App-Installation nötig. Alles passiert dort, wo du sowieso
                mit deinen Freunden schreibst.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
