import React from "react";
import TopAppBar from "@/components/TopAppBar";
import BottomNavBar from "@/components/BottomNavBar";
import Link from "next/link";

export default function KitchenPage() {
  return (
    <div className="min-h-screen bg-background text-on-background">
      <TopAppBar />
      
      <main className="pt-28 pb-32 px-6 max-w-7xl mx-auto">
        {/* Hero Section */}
        <header className="mb-12 md:mb-16">
          <p className="font-label text-[10px] uppercase tracking-[0.4em] text-primary mb-2 font-bold">Culinaria</p>
          <h2 className="font-headline text-4xl md:text-7xl font-bold italic tracking-tight leading-none max-w-2xl text-on-surface">La Cocina</h2>
          <p className="font-body text-on-surface-variant mt-6 max-w-lg leading-relaxed text-sm md:text-base font-medium">Bocados artesanales curados para las horas del crepúsculo. Desde parrillas ahumadas hasta entradas delicadas, cada plato es una celebración del sabor y el fuego.</p>
        </header>

        {/* Menu Navigation (Visual Anchor) */}
        <div className="flex gap-8 mb-12 overflow-x-auto pb-4 no-scrollbar border-b border-outline-variant/15">
          <button className="font-label uppercase tracking-widest text-primary border-b border-primary pb-2 text-xs transition-colors whitespace-nowrap">Entradas</button>
          <button className="font-label uppercase tracking-widest text-on-surface-variant/60 hover:text-primary transition-colors text-xs whitespace-nowrap">Parrilla</button>
          <button className="font-label uppercase tracking-widest text-on-surface-variant/60 hover:text-primary transition-colors text-xs whitespace-nowrap">Piqueos</button>
        </div>

        {/* Asymmetric Bento Grid for Menu Items */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
          {/* Featured Item */}
          <Link href="/product/wagyu-sliders" className="md:col-span-8 group relative overflow-hidden bg-surface-container rounded-xl cursor-pointer block">
            <div className="aspect-[16/9] overflow-hidden">
              <img 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80" 
                alt="Signature Wagyu Sliders"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbJJZYwNiSClIbig2psEnPX-Mdo5zKxDM6gr3F7yIqILH53pI8HkJjGqaaQJwHPYepFv7xcr_ZlReJe9dwct1RVSfeRxx7VA3sXbGlJ5wdXNMiUFSEkEyY3b7CMmUXRwA-SU5-CpJpW76lh2xqzWI1-vUtqCaL72Z7asOnNwWToiiiEOaRbD_t5HjlZapKUUw2f05U3kUBJzRCbUV01JH8Db86RO2hXjLsftEL-DcMf2gMC5n9qTXtBnvOb9VZDIL4S5i5yqpbspLx"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full flex justify-between items-end">
              <div>
                <h3 className="font-headline text-2xl md:text-3xl italic text-on-surface">Signature Wagyu Sliders</h3>
                <p className="font-body text-xs md:text-sm text-on-surface-variant mt-2 max-w-md">Carne añejada, alioli de trufa, chalotas caramelizadas, brioche.</p>
              </div>
              <span className="font-label text-base md:text-lg text-primary tracking-tighter font-bold">S/ 48.00</span>
            </div>
          </Link>

          {/* Small Item 1 */}
          <Link href="/product/calamari-crujiente" className="md:col-span-4 group bg-surface-container-low p-6 rounded-xl flex flex-col justify-between hover:bg-surface-container transition-colors cursor-pointer block">
            <div>
              <div className="aspect-square mb-6 overflow-hidden rounded-lg">
                <img 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                  alt="Crispy Calamari"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfQlZjJx754kd3X0vYU8L9mbKauteFDnYDK-qYnEHdwTAzdpMVGRD6ZUHOzYxMETKfhnkWnNFoxB04DMndtkTfu8H0JMbd6q5wuVL29afW8KVXZC1t_aNa56N3JDOWa-UPbzsxaWVlyoy5ZTmc8ZNUXFNXMLI-XFmNW7OSorocxDYETFsloHV7q40k36toWXqKAE8ltAwPkKhMEVJr32OmNdAmvt7IFKO3xuyLkAHg8BQW1R9ibdV9a0Ja08BBbes24_jGZt5dsUCC"
                />
              </div>
              <div className="flex justify-between items-start">
                <h3 className="font-headline text-xl italic">Calamari Crujiente</h3>
                <span className="font-label text-sm text-primary">S/ 32.00</span>
              </div>
              <p className="font-body text-xs text-on-surface-variant mt-2">Calamar Humboldt frito, ralladura de limón, alioli de tinta de calamar.</p>
            </div>
            <div className="mt-6 font-label uppercase text-[10px] tracking-widest text-primary hover:underline underline-offset-4 transition-all text-left">Ver detalle</div>
          </Link>

          {/* Specialty List Items */}
          <div className="md:col-span-12 space-y-1 mt-8">
            {[
              { id: "pulpo-fuego", name: "Tentáculos de Pulpo al Fuego", desc: "Espuma de papa al azafrán, aceite de pimentón ahumado.", price: "S/ 54.00", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDuQmH6FjMmwLQIH_N1iSfVqCh9rgUHbFs_3Nhfazulcmyl6yeHCMbdU6Oa3TCdf5fJP4WWoWAsNLPZ9aB4YkJNtZh9HNBzSaxCOsIL2srqZCF3PNDCD3OwfFcr_LbB8hnwyrR4CtvVCRJSJ8qyiY8OATZVlnhe-tC6rrKta4XiiMcjW7tmjzMjytK8vW4EF2fHRhdhcnAfiePkkvIXDyDyleikZrYUUCGZYwIeM31F-ZQHM0qnR_M2LLR-kUqgxUrK_djoRTQD62e4" },
              { id: "duck", name: "Croquetas de Pato Confitado", desc: "Gastrique de ciruela, verdes, avellanas tostadas.", price: "S/ 38.00", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAVieqSTxUXLbd9H2hn68xOYffEkyzFEpIZAtpqcrrh6g6j5W7QhlIjOs5qM-rq7SWuXYHaaLE_nklCFCj4SfpatMLphGb8PSDHCaU-UOdKCbKgKZI09Tl83XspoH1g4P5E6W10RJPChU0F8eWIuQULJsGUq07sNBojXJQ1VAL4iKs4HLbTwAIftIPcY_C684wvn51YwmgRdBRZzJm-wOdfY9DmB-2jzha8YPsFIAd_oi9knLV8n6ZfPR4lOtcJnQRqCgC92zUxlKNJ" }
            ].map((item, i) => (
              <Link href={`/product/${item.id}`} key={i} className="group relative py-8 px-6 border-b border-outline-variant/10 hover:bg-surface-container transition-all duration-500 overflow-hidden flex justify-between items-center cursor-pointer block">
                <div className="z-10">
                  <h3 className="font-headline text-xl md:text-2xl italic">{item.name}</h3>
                  <p className="font-body text-xs md:text-sm text-on-surface-variant">{item.desc}</p>
                </div>
                <span className="z-10 font-label text-sm md:text-base text-primary whitespace-nowrap ml-4">{item.price}</span>
                <div className="absolute right-20 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-20 transition-opacity duration-700">
                  <img className="w-32 h-32 object-cover rounded-full" alt={item.name} src={item.img} />
                </div>
              </Link>
            ))}
          </div>

          {/* Grills Section Cards */}
          <Link href="/product/ribeye" className="md:col-span-6 group bg-surface-container-high overflow-hidden rounded-xl border border-transparent hover:border-primary/20 transition-all block">
            <img className="w-full h-48 md:h-64 object-cover" alt="Sunset Ribeye" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAIiKdT7SYdiYPwO90-eL2k0sPpnMIspEgYCnjxhkhgu-tjX4DHZAlHuY0Gjc_yRzP3KiJccSXtAaoprfGrlwQDImUbN8LOb2wLBnpGYt7z70_R3pwc-LpqEoH0rMPy2M4N1Wnz6lilGGHIJY0F8NfklZsUCYKtaM145-1uPG_115ES5URGjqDkS7ROWC8PvvJ9RzQSqDIkwNlstPL9wymPHZNZEAotSy68xirS7a0gIKp0S3IaLBvf8oDBDVXVyhtUA0sjKHYsDyg" />
            <div className="p-6 md:p-8">
              <h3 className="font-headline text-xl md:text-2xl italic">Sunset Ribeye</h3>
              <p className="font-body text-xs md:text-sm text-on-surface-variant mt-2 mb-6">Añejado por 35 días, servido con mantequilla de tuétano y sal de mar ahumada.</p>
              <div className="flex justify-between items-center">
                <span className="font-label text-lg md:text-xl text-primary">S/ 95.00</span>
                <span className="bg-primary hover:bg-secondary-container text-on-primary font-label px-6 py-2 rounded-full text-[10px] md:text-xs uppercase tracking-widest transition-colors">Pedir Ahora</span>
              </div>
            </div>
          </Link>
          <Link href="/details" className="md:col-span-6 group bg-surface-container-high overflow-hidden rounded-xl border border-transparent hover:border-primary/20 transition-all block">
            <img className="w-full h-48 md:h-64 object-cover" alt="Salmón Glaseado" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCl-SkdFkYUZdG2-bnTdDFZrbThpupUHIeOZiZo9PLorVpk_pLOsNNN39Aic0JSHZsGtBhcn57ihI16fWBMpJg7P8OxxWbu7aaWR6QNh6XJtebsjEkk7r1ab1yRbUkGh7XSvWiYQlX2fni71zp1RaTfbB_K2WkaNbMLaUcmr95-80jzZ9HrNXs5N1qQwMppD2z25HZ1wqLvPiatnnozBY8e_dzsLzbwfhvBBp-fzgp-r-FX3UhAj6q7uRKQeIJSSJEgCwnDvJbRemYH" />
            <div className="p-6 md:p-8">
              <h3 className="font-headline text-xl md:text-2xl italic">Salmón del Pacífico Glaseado</h3>
              <p className="font-body text-xs md:text-sm text-on-surface-variant mt-2 mb-6">Glaseado de miso-miel, bok choy carbonizado, semillas de sésamo tostadas.</p>
              <div className="flex justify-between items-center">
                <span className="font-label text-lg md:text-xl text-primary">S/ 68.00</span>
                <span className="bg-primary hover:bg-secondary-container text-on-primary font-label px-6 py-2 rounded-full text-[10px] md:text-xs uppercase tracking-widest transition-colors">Pedir Ahora</span>
              </div>
            </div>
          </Link>
        </div>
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
