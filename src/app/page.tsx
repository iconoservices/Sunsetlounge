import React from "react";
import Link from "next/link";

export default function SplashPage() {
  return (
    <main className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-surface-container-lowest">
      {/* Background Hero Image (Atmospheric Backdrop) */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-surface-container-lowest/40 via-surface-container-lowest/20 to-surface-container-lowest z-10"></div>
        <img
          className="w-full h-full object-cover filter brightness-[0.35] contrast-125"
          alt="moody high-end cocktail bar at dusk with warm golden lighting"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBHmeiaOsTXv2-kWJBCWi9uFd37xlyoGDpux03IogklXq1QxJFIOqy45sOanh9a3GdXv0m0yRNtTOyLQwkBZNlFYd_y4eVOvViwD1pK4QFZXmJomFCUqGECObJ1Ix4Tdq9hGBTItdravESWy1zWgq4lP8_HewhOD6dfZgTM4uX7I-FGbDFXXMW5YlaAVBPtzWyKQxm8L1T8SnJYQsAiPTbpU98meANSMRdWExpDhL8gueDCH_6C4_xX0TYuw8Y8CTjTT0MYAg6hEjpT"
        />
      </div>

      {/* Central Branding Content */}
      <div className="relative z-20 flex flex-col items-center text-center px-6 fade-in">
        {/* Minimalist Monogram/Icon */}
        <div className="mb-8 p-4 rounded-full border border-outline-variant/20 bg-surface/30 backdrop-blur-md">
          <span
            className="material-symbols-outlined text-primary text-5xl"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            local_bar
          </span>
        </div>

        {/* Brand Typography */}
        <h1 className="font-headline italic text-5xl md:text-7xl lg:text-8xl text-primary tracking-tighter gold-glow mb-2 uppercase">
          SUNSET LOUNGE
        </h1>
        <p className="font-label uppercase tracking-[0.4em] text-sm text-on-surface-variant opacity-80 mb-12">
          Bar & Café
        </p>

        {/* Action Button (Enter) */}
        <Link
          href="/kitchen"
          className="group relative px-12 py-4 bg-gradient-to-r from-primary to-secondary-container rounded-lg text-on-primary font-bold tracking-widest uppercase text-xs overflow-hidden transition-all duration-500 hover:scale-105 active:scale-95"
        >
          <span className="relative z-10">Ingresar al Lounge</span>
          <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </Link>
      </div>

      {/* Subtle Scroll/Explore Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3 opacity-40">
        <span className="font-label text-[10px] uppercase tracking-[0.2em] text-on-surface">
          Excelencia Curada
        </span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary/60 to-transparent"></div>
      </div>

      {/* Visual Accents (Cinematic Bars) */}
      <div className="fixed top-0 left-0 w-full h-4 bg-surface-container-lowest z-50"></div>
      <div className="fixed bottom-0 left-0 w-full h-4 bg-surface-container-lowest z-50"></div>
    </main>
  );
}
