import React from "react";
import TopAppBar from "@/components/TopAppBar";
import BottomNavBar from "@/components/BottomNavBar";
import Link from "next/link";

export default function CafePage() {
  return (
    <div className="min-h-screen bg-background text-on-background">
      <TopAppBar />
      
      <main className="pt-24 pb-32">
        {/* Hero Section */}
        <section className="px-6 mb-12 md:mb-16 relative overflow-hidden">
          <div className="h-[280px] md:h-[353px] w-full rounded-xl overflow-hidden relative">
            <img 
              className="w-full h-full object-cover grayscale-[20%] brightness-50" 
              alt="El Ritual del Café" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwkJ4smjj7mp4LlLhLkzgn4ufB_42_6PbFkAYIIStmW9qscRRWspbv6e3cqRRyfvCYWZxvwBjB839i1pU0zvRyuMceDR1ykV7lGGaHDu8GHKDeWostODlycxH5lQCWbNJM8JMnJbgcRcfLpF-U0PVIEJ4H6i6QRl8pzuEvpIQ1oo-HKMBE3am7-tcg1D0VA6_iLr7ZgXTHe6rNVC_ItxJ0wO_0T1UKSPVJOPnTrY4-HFEoXfcWrssaqrCRexW3Ht_B-UWTsUe6o1TI" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-transparent"></div>
            <div className="absolute bottom-6 md:bottom-8 left-6 md:left-8">
              <span className="font-label text-[10px] uppercase tracking-[0.4em] text-primary mb-2 block font-bold">Selección After-Hours</span>
              <h2 className="text-3xl md:text-6xl font-headline italic tracking-wide text-on-surface font-bold">El Ritual del Café</h2>
            </div>
          </div>
        </section>

        {/* Asymmetric Grid: Featured Pairings */}
        <section className="px-6 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 mb-20 md:mb-24 max-w-7xl mx-auto">
          <Link href="/product/espresso-medianoche" className="md:col-span-7 group cursor-pointer block">
            <div className="aspect-[4/5] bg-surface-container-low rounded-lg overflow-hidden mb-6">
              <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Espresso de Medianoche" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBogKy7H8TKggn9u010VJgbuHQ2sJqxmwyMCuAXNEkLNOVMZXvFZ-TrRwyzisIve5sexCc4fSlEKiN08T4BGTRJcKGK4CqQBdlyYrPbMhZ7-TE7VU9Z5W1fwCeZkRqHv3ZgZZZeDRcHLpEFx2FfddPOGzXynMHmYij7-i22tiZCWMewuJY2oNTWiujz8vIPlWag5MLXk6QD8Toy3LbBEHgtiBzY1RISVY4pg0FatyB70hqWZyMvAjw9IgLt3LAeubHKVGIkebbNXFOR" />
            </div>
            <div className="flex justify-between items-baseline border-b border-outline-variant/15 pb-4">
              <div>
                <h3 className="text-xl md:text-2xl font-headline italic text-on-surface">Espresso de Medianoche</h3>
                <p className="text-on-surface-variant font-body text-xs md:text-sm mt-1">Arábica de origen único, crema aterciopelada, ralladura de naranja.</p>
              </div>
              <span className="font-label text-primary text-xs tracking-widest ml-4">S/ 12</span>
            </div>
          </Link>
          <Link href="/product/pain-au-choc" className="md:col-span-5 md:mt-24 group cursor-pointer block">
            <div className="aspect-square bg-surface-container-low rounded-lg overflow-hidden mb-6">
              <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Pain au Choc Dorado" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDBa9huJ90fKQBUSAAMgeXwnhU_1efwA-6oZHgBRbhROU63vkzr7f-OsfoeepRfZ5DsHol563kCpShahU3I9HzOY25y06Z-ouWPyNh1Z9BaKf8JLcR0MbZvn2PyhQWKZ9-HyOyQLyIKR8kyNRLvvA_VrkqccR1nwA3j6S_crp7QVAN00pAjP1plLft30co53KDSKwQs1t6oaYlZ3683taT8P4RuTDQ0QdxB0opOuM_7IfAcJQTTNJPIoorftRlSG9sBQkZFbG-cs_ac" />
            </div>
            <div className="flex justify-between items-baseline border-b border-outline-variant/15 pb-4">
              <div>
                <h3 className="text-xl md:text-2xl font-headline italic text-on-surface">Pain au Choc Dorado</h3>
                <p className="text-on-surface-variant font-body text-xs md:text-sm mt-1">Masa fermentada por 24 horas, cacao oscuro al 70%.</p>
              </div>
              <span className="font-label text-primary text-xs tracking-widest ml-4">S/ 18</span>
            </div>
          </Link>
        </section>

        {/* Menu List */}
        <section className="bg-surface-container-lowest py-12 md:py-20 px-6">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-xs font-label uppercase tracking-[0.3em] text-outline mb-4">Ofertas Curadas</h2>
              <div className="h-px w-12 bg-primary mx-auto"></div>
            </div>
            <div className="space-y-8 md:space-y-12">
               {[
                 { id: "honey-latte", name: "Black Honey Latte", desc: "Infuisión de flores silvestres · Avena al vapor", price: "S/ 21" },
                 { id: "mocha", name: "Spiced Mocha Noir", desc: "Cayena · Chocolate belga · Sal de mar", price: "S/ 19" },
                 { id: "macarons", name: "Macarons de Polvo de Oro", desc: "Caramelo salado · Oro comestible de 24k", price: "S/ 28" },
                 { id: "hibiscus", name: "Cold Brew de Hibisco", desc: "Extracción en frío de 18 horas · Notas florales", price: "S/ 18" }
               ].map((item, i) => (
                 <Link href={`/product/${item.id}`} key={i} className="flex justify-between items-center group cursor-pointer relative py-4 block">
                    <div className="flex flex-col pr-4">
                      <h4 className="text-2xl md:text-3xl font-headline italic text-on-surface group-hover:text-primary transition-colors duration-500">{item.name}</h4>
                      <span className="text-on-surface-variant text-[10px] md:text-xs font-body tracking-wider mt-1 uppercase">{item.desc}</span>
                    </div>
                    <div className="font-label text-primary text-sm tracking-widest whitespace-nowrap">{item.price}</div>
                 </Link>
               ))}
            </div>
          </div>
        </section>

        {/* Visual Mosaic */}
        <section className="grid grid-cols-2 md:grid-cols-4 h-[400px] md:h-[530px] gap-2 p-2">
           {[
             "https://lh3.googleusercontent.com/aida-public/AB6AXuAVSiuhrkY04QKHmujgDpu2ZoyRrvD0d2GjerSVXnZHJLlXm1aZCGtswpoxRZeMCzc6ARAA5clYSHs0DH_uZ96Q-jEPSjBnZhFLTD35ZXHqUZDRzVWd0_iGbKg4s9vG881l8sZXBsP0qSfJ9Alj4oxIftimYmJDOgbB0vmEjkXur6DxdaK2UM6tADq42ReGP1E86bGK8JcfOljWd1M6JxJtU_lEBu-OK-toVMXE5vY-G-Uwl3_hbVd_iGmT-B3-ZLRNT1ESFWCIMHrA",
             "https://lh3.googleusercontent.com/aida-public/AB6AXuBEN5iRUccSWaNWAD9DhBLAcBxiVmpAcsKtxYP6LWjx2I7lBU4g1LXDFPN9z2rp7xuB2GLogfKWJR5ahBLR80NAhnBjDucFe77Ja8K3WKUqZuEL_uJST6HzNYQBk3NBcKbEWu0QOLYefLz5xMYL-cvlNDRHS1QgDnlenvtD4Gzp3sS2ogrF5mMbb6d4vc3z2sk4ju76R2ZNEqng1hCF6ppae7yx1PkDH3d-qFlkszsucvuvSW00YToQK3vVct7aV1pZIFDAPuYBxKsq",
             "https://lh3.googleusercontent.com/aida-public/AB6AXuBZfHLQWor56oUb7SCzNtgwy7K2KUViD4Ey9MHSzSJ3ig884NS-9uIB-ClMz46WQjJ5P6U_G2KPvaP0fT4TDHXl5rSbMsb9MKLtseS8rikfDtua8fiaNsTo92Fac98HIQp13zwidr0neZMIHzLBvZ3ThP-UMLbyDIKZUaGDpHfESQbKKFZCcnXzgXQXhBaW_NehOXpoanQ7O_H8By4fjPiU4g4OHrClGjoy13vpsDsdEoczRPFsYBbOvOQh3RlbYoSQI1k3AKak41c3"
           ].map((img, i) => (
             <div key={i} className={`h-full w-full bg-surface-container-high overflow-hidden ${i === 2 ? "col-span-2" : ""}`}>
                <img className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" alt="Atmósfera de Café" src={img} />
             </div>
           ))}
        </section>
      </main>

      <footer className="w-full py-12 px-8 mb-20 bg-[#0e0e0e] flex flex-col items-center gap-4 text-center">
        <p className="font-sans text-[10px] md:text-xs tracking-widest text-[#e5e2e1]/40 uppercase">© 2024 Sunset Lounge Bar. Todos los derechos reservados.</p>
        <div className="flex gap-8">
           <a className="text-[#e5e2e1]/40 hover:text-primary transition-colors text-[10px] md:text-xs uppercase tracking-widest" href="#">Ubicación</a>
           <a className="text-[#e5e2e1]/40 hover:text-primary transition-colors text-[10px] md:text-xs uppercase tracking-widest" href="#">Instagram</a>
        </div>
      </footer>

      <BottomNavBar />
    </div>
  );
}
