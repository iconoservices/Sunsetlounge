import React from "react";
import TopAppBar from "@/components/TopAppBar";
import BottomNavBar from "@/components/BottomNavBar";
import Link from "next/link";

export default function BarPage() {
  return (
    <div className="min-h-screen bg-background text-on-background">
      <TopAppBar />
      
      <main className="pt-32 pb-32 px-6 max-w-7xl mx-auto">
        {/* Hero Section */}
        <section className="mb-12 md:mb-20 text-center md:text-left">
          <p className="font-label uppercase tracking-[0.4em] text-primary text-[10px] md:text-xs mb-4 font-semibold">Colección Curada</p>
          <h2 className="font-headline text-4xl md:text-7xl font-bold mb-6 tracking-tight leading-none text-on-surface">El Archivo <span className="italic font-normal opacity-70">del Bar</span></h2>
          <div className="h-[1px] w-24 bg-primary/40 mb-8 md:mx-0 mx-auto"></div>
        </section>

        {/* Category Filter */}
        <nav className="flex flex-wrap gap-3 md:gap-4 mb-12 md:mb-16">
          <button className="px-6 md:px-8 py-3 bg-primary text-on-primary font-label text-[10px] md:text-xs tracking-widest uppercase rounded-lg shadow-[0_4px_20px_rgba(242,202,80,0.2)]">Cócteles</button>
          <button className="px-6 md:px-8 py-3 bg-surface-container-low text-on-surface/60 font-label text-[10px] md:text-xs tracking-widest uppercase rounded-lg hover:text-primary transition-colors">Destilados</button>
          <button className="px-6 md:px-8 py-3 bg-surface-container-low text-on-surface/60 font-label text-[10px] md:text-xs tracking-widest uppercase rounded-lg hover:text-primary transition-colors">Añejos</button>
        </nav>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
          {/* Featured Cocktail (Large) */}
          <Link href="/product/midnight-rye" className="md:col-span-8 group relative overflow-hidden rounded-xl bg-surface-container-low aspect-[16/9] cursor-pointer block">
            <img 
              className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" 
              alt="The Midnight Rye" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCPjlOTiD26wEr8BzjtUNM3xjwCJMfbJnjjKSQnXACUheJwnqv2J2rhHLY7mbVbAKZejLGYIe11bCFcq67Uo5u_jyhhfUjlKgGm5vM6ysOi3vxB-g4J8LrU5SOQOtH_UNTfu2ybToyn5glM4WOGhhlVOQvalAULw06F7u12TbSOUaki6ltEiTmO7XkjJoIANoJ0qpbG8-z6-iskGPIW_h-aN5FCK0XuioGj4uRtYR5Df4VF9PCAsq0KyetaSHszoCnN5SmjQvde4Pm5" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-transparent"></div>
            <div className="absolute bottom-6 md:bottom-8 left-6 md:left-8 right-6 md:right-8 flex justify-between items-end">
              <div>
                <p className="font-label text-primary-fixed-dim text-[10px] tracking-[0.3em] uppercase mb-2 font-bold">Selección Signature</p>
                <h3 className="font-headline text-2xl md:text-4xl text-on-background tracking-wide">The Midnight Rye</h3>
                <p className="text-on-surface-variant font-body text-xs md:text-sm mt-2 max-w-md font-medium">Roble carbonizado, reducción de arce y bourbon de lote pequeño de 12 años.</p>
              </div>
              <span className="font-headline text-xl md:text-2xl text-primary ml-4 font-bold">S/ 42</span>
            </div>
          </Link>

          {/* Side Item 1 */}
          <Link href="/product/alpine-pilsner" className="md:col-span-4 group bg-surface-container relative overflow-hidden rounded-xl aspect-[4/3] md:aspect-auto cursor-pointer block">
            <img 
              className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700" 
              alt="Alpine Pilsner" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA1qBiAp3dnOrMImq_mGBQwhJ1f4OHMP_O3VYTnkiMpQA-3gnt8bmDmZKwNu6dtOIhgO0gOZ5e9mjHNSWUtrf1-xpuVwztkArqpUChseQ0UFJwAZhaGVUBcFYj72wHVhswDJEgmCAgChbncmuDkxk-wVYLvp53X0k-u4isB0wWa9cSpKyHEb8McLK3UETm194MCUD3wsvNApDD_oOruinMw7X8SLMOhcmyqubI6UUOrwPdPZ4v7hU6XKQNLtZpDZgOyKYuNJTY8jIq5" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/80 to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6">
              <h3 className="font-headline text-2xl text-primary mb-1">Alpine Pilsner</h3>
              <div className="flex justify-between items-center">
                <span className="text-xs uppercase tracking-widest text-on-surface-variant">Lounge Brew</span>
                <span className="font-label text-primary">S/ 24</span>
              </div>
            </div>
          </Link>

          {/* Row 2 */}
          {[
            { id: "botanista", name: "Reserva Botanista", price: "S/ 38", desc: "Infuisión de pepino, vermut seco, bruma de saúco.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDOCxXYf-roj5G6XIUiqdm3HuHbve4LsnlmqM1SDL9AOVeFKIRKxlpsE1IunyBWd7UMELPYKevItVnBNggslOcBUGGIJ2WjkES2NO7DGvojK744Yhb2sHBD_Lp8XoT0J9mrrstCD3QHNeqmbsVb2AP0TW5GxAaPfduMAlPVVG4EX0gcMN07L7dKAibcDs46anw-u-98qcweoSNND72M2gyE4RMmXsztVIvwd3678SfA3XyOzLcIAUOS0ZX0zcThnpML5vPO83DglPV7" },
            { id: "maple", name: "Arce Ahumado", price: "S/ 45", desc: "Humo de madera de pacana, arce grado A, angostura.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBUfjqtvp51UA-HFZ8JJ7DvtQ-85XM5VdWniS9_4ZD7D_X9S-47viUYHWfO1Tor-VNqDC3VtoVBbVrabicpOzgAEDZpmXnb8wBZjshk7CSfy7dBXEnrZ8fH9Ik_QwMd-8cGdETXUNJNlj2wPBkJZGrPjcNpsOqm-3KUsmmhXw1MdG1rUmHrU3s5js0WtjUI_BBMpXlGoe8hdjxzWRSgeGOA3JDqP06fItIp3J0LpcZ4_-PXkM0_gDGLb6qb873Ghp17X1mMQ4iPvJzF" },
            { id: "highland", name: "Single Malt Highland", price: "S/ 65", desc: "Barrica especial de 18 años, notas de sal de mar y miel.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDozgUpyHx7q8h9ZyY72Ntd3QaJvXXWac-_6iz3QcmZQrCPyuFrwXV7xengW2EqI-d7rN_p_QW9xdaCP1yCUd6j021_GCaozJzgBXZMp3qdTRvwy23S7ASE0SRua_nV_Zu_x_JGtUIsb0tGwRKhb9ZIEk8PfKXqJPvlD8iug6WsBKzBu0TfMt_a7wY11On-dcPsymtTIyKAy3ylfE8aff3pUpQvUkAoqShANmxaI-E_Zc4nsCUemNQehF1wy9OBW5FxYkXBO88kMLDM" }
          ].map((item, i) => (
            <Link href={`/product/${item.id}`} key={i} className="md:col-span-4 group bg-surface-container-low p-6 rounded-xl transition-all hover:bg-surface-bright cursor-pointer block">
              <div className="aspect-[4/5] mb-6 overflow-hidden rounded-lg">
                <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={item.name} src={item.img} />
              </div>
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-headline text-xl text-on-background">{item.name}</h4>
                <span className="font-label text-primary">{item.price}</span>
              </div>
              <p className="text-xs text-on-surface-variant tracking-wide font-body leading-relaxed">{item.desc}</p>
            </Link>
          ))}
        </div>

        {/* Infusions Section */}
        <section className="mt-20 md:mt-32">
          <h3 className="font-headline text-3xl mb-12 text-center md:text-left">Infuisiones <span className="italic">de la Casa</span></h3>
          <div className="space-y-6 md:space-y-8">
             {[
               { id: "negroni", name: "Golden Hour Negroni", price: "S/ 48", desc: "Ginebra lavada en azafrán, vermut dulce, mezcla de amari.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC3WQAS8PF4SKKoYmoqO42R5PqjH2ZaGdXbl5pqxmx2r0e9F-jlpJjyS8feoyHRgU1XMwji23TGIfuv1jKNC45_59DqKVYJAImg-0seMFXHdjHCqd1qXZHdmxaKRbQHqRaiWdodKOT5JvliRNGsGkZWmuTdUXIUK5FjwAdnDRdeR0salQwaqGYEhx4-SRySw_SdzX_ll1AFOsowMJJFCQwS_I9T0UIW-BpWkyUdvCI11W2Uhz4Tf4QIh88_KM31T-y4UncKAVZV6lAo" },
               { id: "gin", name: "Lavender Haze Gin", price: "S/ 38", desc: "Lavanda cultivada en casa, tónica artesanal, pimienta rosa." },
               { id: "espresso-noir", name: "Espresso Noir", price: "S/ 40", desc: "Doble shot de tostado lounge, vodka orgánico, nibs de cacao." }
             ].map((item, i) => (
               <Link href={`/product/${item.id}`} key={i} className="group relative flex justify-between items-end border-b border-outline-variant/10 pb-6 hover:border-primary/40 transition-colors cursor-pointer block">
                  <div className="relative z-10 w-full pr-4">
                    <span className="font-headline text-xl md:text-3xl text-on-background group-hover:text-primary transition-colors block">{item.name}</span>
                    <p className="text-xs md:text-sm text-on-surface-variant mt-2 max-w-lg">{item.desc}</p>
                  </div>
                  <div className="relative z-10 text-right whitespace-nowrap">
                    <span className="font-label text-primary tracking-widest text-base md:text-lg">{item.price}</span>
                  </div>
                  {item.img && (
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-700 pointer-events-none">
                      <img className="w-full h-full object-cover" alt={item.name} src={item.img} />
                    </div>
                  )}
               </Link>
             ))}
          </div>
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
