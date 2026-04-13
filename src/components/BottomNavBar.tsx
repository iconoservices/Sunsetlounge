"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const BottomNavBar = () => {
  const pathname = usePathname();

  const navItems = [
    { name: "Bar", icon: "local_bar", href: "/bar" },
    { name: "Cocina", icon: "restaurant", href: "/kitchen" },
    { name: "Café", icon: "coffee", href: "/cafe" },
  ];

  if (pathname === "/") return null; // Don't show on Splash

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 h-20 bg-[#131313]/90 backdrop-blur-2xl border-t border-[#4d4635]/15 shadow-[0_-4px_40px_rgba(242,202,80,0.08)]">
      <div className="flex justify-around items-center w-full max-w-md mx-auto h-full px-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center transition-all duration-300 w-full ${
                isActive ? "text-primary scale-110" : "text-on-surface/60 hover:text-on-surface"
              }`}
            >
              <span 
                className={`material-symbols-outlined`}
                style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
              >
                {item.icon}
              </span>
              <span className="font-label uppercase tracking-[0.1em] text-[10px] mt-1 shrink-0">
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNavBar;
