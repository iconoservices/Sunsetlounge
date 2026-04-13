import React from "react";
import TopAppBar from "@/components/TopAppBar";
import BottomNavBar from "@/components/BottomNavBar";
import Link from "next/link";
import { products } from "@/data/products";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductPage({ params }: PageProps) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  // Determine back link based on category
  const backLink = product.category === "kitchen" ? "/kitchen" : product.category === "bar" ? "/bar" : "/cafe";

  return (
    <div className="min-h-screen bg-background text-on-background flex flex-col">
      <TopAppBar />
      
      <main className="flex-grow pt-20 pb-24">
        {/* Image Section (Full Width) */}
        <section className="relative w-full aspect-[4/5] overflow-hidden">
          <img 
            className="w-full h-full object-cover" 
            alt={product.name} 
            src={product.image} 
          />
          
          {/* Close Button Overlay */}
          <Link 
            href={backLink}
            className="absolute top-6 right-6 z-40 bg-[#131313]/40 backdrop-blur-md p-3 rounded-full text-white hover:text-primary transition-all duration-300"
          >
            <span className="material-symbols-outlined">close</span>
          </Link>

          {/* Indicators (Static for now) */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            <div className="w-2 h-2 rounded-full bg-primary"></div>
            <div className="w-2 h-2 rounded-full bg-white/30"></div>
          </div>
        </section>

        {/* Content Section: Editorial Layout */}
        <article className="max-w-2xl mx-auto px-6 py-12 lg:py-20">
          <header className="mb-10">
            <div className="flex items-center justify-between mb-4">
              <span className="text-primary font-label uppercase tracking-[0.25em] text-[10px]">Colección Signature</span>
              <div className="flex gap-1 text-primary/60">
                {[1,2,3,4,5].map(i => (
                  <span key={i} className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                ))}
              </div>
            </div>
            <h1 className="text-4xl lg:text-7xl font-headline italic text-primary leading-[1.1] mb-6">{product.name}</h1>
            <p className="text-2xl md:text-3xl font-light tracking-tight text-on-surface">{product.price}</p>
          </header>

          <section className="space-y-12">
            <p className="text-on-surface/90 font-body text-xl leading-relaxed font-light">
              {product.description}
            </p>

            {/* Spirit Base & Flavor Profile (Optional) */}
            {(product.spiritBase || product.flavorProfile) && (
              <div className="grid grid-cols-2 gap-x-12 gap-y-8 py-10 border-y border-outline-variant/20">
                {product.spiritBase && (
                  <div>
                    <span className="block text-primary/60 font-label uppercase text-[10px] tracking-widest mb-3">Base</span>
                    <span className="text-on-surface text-lg font-medium">{product.spiritBase}</span>
                  </div>
                )}
                {product.flavorProfile && (
                  <div>
                    <span className="block text-primary/60 font-label uppercase text-[10px] tracking-widest mb-3">Perfil de Sabor</span>
                    <span className="text-on-surface text-lg font-medium">{product.flavorProfile}</span>
                  </div>
                )}
              </div>
            )}

            <div className="flex flex-col gap-5 pt-4">
              <button className="w-full py-5 bg-gradient-to-r from-primary to-secondary-container text-on-primary font-body font-bold uppercase tracking-[0.2em] text-sm rounded-md shadow-xl shadow-primary/20 hover:scale-[1.01] active:scale-[0.98] transition-all duration-300">
                Pedir a la Mesa
              </button>
              <button className="w-full py-5 border border-outline-variant/30 text-primary font-body font-bold uppercase tracking-[0.2em] text-sm rounded-md hover:bg-surface-bright transition-all duration-300">
                Agregar a Favoritos
              </button>
            </div>
          </section>
        </article>

        {/* Global Footer */}
        <footer className="w-full py-12 px-8 mb-20 flex flex-col items-center gap-4 text-center bg-[#0e0e0e]">
          <div className="flex gap-8 mb-2">
            <a className="text-[#e5e2e1]/40 hover:text-primary transition-colors font-sans text-xs tracking-widest uppercase" href="#">Ubicación</a>
            <a className="text-[#e5e2e1]/40 hover:text-primary transition-colors font-sans text-xs tracking-widest uppercase" href="#">Instagram</a>
          </div>
          <p className="font-sans text-[10px] tracking-widest text-[#e5e2e1]/30 uppercase">© 2024 Sunset Lounge Bar. Todos los derechos reservados.</p>
        </footer>
      </main>

      <BottomNavBar />
    </div>
  );
}

// Generate static params for performance
export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}
