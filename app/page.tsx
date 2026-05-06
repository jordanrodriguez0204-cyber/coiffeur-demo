'use client';
import { useState } from 'react';
import Link from 'next/link';

const services = [
  { nom: 'Coupe femme', desc: 'Coupe + brushing soigné', prix: 'dès CHF 85' },
  { nom: 'Coupe homme', desc: 'Coupe + finition rasoir', prix: 'dès CHF 45' },
  { nom: 'Coloration', desc: 'Couleur pleine + soin', prix: 'dès CHF 120' },
  { nom: 'Mèches / Balayage', desc: 'Technique et nuance sur mesure', prix: 'dès CHF 150' },
  { nom: 'Lissage brésilien', desc: 'Traitement longue durée', prix: 'dès CHF 220' },
  { nom: 'Soin Kérastase', desc: 'Masque restructurant profond', prix: 'dès CHF 55' },
];

const galerie = [
  { src: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&q=80', alt: 'Coupe et style' },
  { src: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=600&q=80', alt: 'Coloration' },
  { src: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80', alt: 'Salon intérieur' },
  { src: 'https://images.unsplash.com/photo-1634302086547-8b607a30dce0?w=600&q=80', alt: 'Brushing' },
  { src: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=600&q=80', alt: 'Balayage' },
  { src: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80', alt: 'Ambiance salon' },
];

export default function Home() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    setLoading(false);
    setSent(true);
  };

  return (
    <div className="bg-[#0f0f0f] text-white">

      {/* Bannière démo */}
      <div className="bg-[#c9a06a] text-[#0f0f0f] text-center text-xs font-semibold py-2 px-4">
        ✨ Site de démonstration · Créé par{' '}
        <a href="https://atelierdigitalgeneve.ch" className="underline" target="_blank">Atelier Digital Genève</a>
        {' '}· Forfait Starter CHF 299
      </div>

      {/* Navbar */}
      <nav className="fixed top-8 left-0 right-0 z-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl px-6 py-3 flex items-center justify-between">
            <span className="text-[#c9a06a] font-bold tracking-widest uppercase text-sm">Studio Nuance</span>
            <div className="hidden md:flex items-center gap-8">
              {[['#services', 'Services'], ['#galerie', 'Galerie'], ['#apropos', 'À propos'], ['#contact', 'Contact']].map(([href, label]) => (
                <a key={href} href={href} className="text-white/70 hover:text-white text-sm transition-colors">{label}</a>
              ))}
              <a href="#contact" className="bg-[#c9a06a] hover:bg-[#b8905a] text-[#0f0f0f] font-bold text-sm px-5 py-2 rounded-xl transition-colors">
                Réserver
              </a>
            </div>
            <button className="md:hidden text-white" onClick={() => setMenuOpen(!menuOpen)}>
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={menuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
              </svg>
            </button>
          </div>
          {menuOpen && (
            <div className="mt-2 bg-[#0f0f0f]/95 backdrop-blur border border-white/10 rounded-2xl px-6 py-4 flex flex-col gap-4">
              {[['#services', 'Services'], ['#galerie', 'Galerie'], ['#apropos', 'À propos'], ['#contact', 'Contact']].map(([href, label]) => (
                <a key={href} href={href} onClick={() => setMenuOpen(false)} className="text-white/70 text-sm">{label}</a>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* HERO — vraie photo plein écran */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1600&q=80"
          alt="Salon Studio Nuance"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <p className="text-[#c9a06a] text-xs font-semibold uppercase tracking-[0.4em] mb-6">Salon de coiffure · Genève</p>
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 leading-none tracking-tight">
            Studio<br />Nuance
          </h1>
          <p className="text-white/70 text-xl mb-10 max-w-xl mx-auto leading-relaxed">
            L&apos;art de la coiffure au service de votre personnalité. Coupes, colorations, soins — sur rendez-vous.
          </p>
          <a href="#contact" className="inline-block bg-[#c9a06a] hover:bg-[#b8905a] text-[#0f0f0f] font-bold px-10 py-4 rounded-2xl text-lg transition-colors">
            Prendre rendez-vous
          </a>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* SERVICES — fond avec photo */}
      <section id="services" className="relative py-28">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1562322140-8baeececf3df?w=1600&q=80" alt="" className="w-full h-full object-cover opacity-10" />
          <div className="absolute inset-0 bg-[#0f0f0f]/80" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-[#c9a06a] text-xs font-semibold uppercase tracking-widest mb-3">Ce que nous proposons</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white">Nos prestations</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <div key={s.nom} className="group bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#c9a06a]/40 rounded-2xl p-7 transition-all">
                <div className="w-8 h-0.5 bg-[#c9a06a] mb-4 group-hover:w-16 transition-all" />
                <h3 className="text-white font-bold text-xl mb-2">{s.nom}</h3>
                <p className="text-white/50 text-sm mb-4 leading-relaxed">{s.desc}</p>
                <span className="text-[#c9a06a] font-semibold">{s.prix}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-white/30 text-sm mt-8 italic">Tarifs définitifs selon longueur et état des cheveux</p>
        </div>
      </section>

      {/* GALERIE — vraies photos avec overlay */}
      <section id="galerie" className="py-28 bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-[#c9a06a] text-xs font-semibold uppercase tracking-widest mb-3">Notre travail</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white">Galerie</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {galerie.map((p, i) => (
              <div key={i} className={`relative overflow-hidden rounded-2xl group ${i === 0 ? 'row-span-2' : ''}`}>
                <img
                  src={p.src}
                  alt={p.alt}
                  className={`w-full object-cover group-hover:scale-110 transition-transform duration-700 ${i === 0 ? 'h-full min-h-[400px]' : 'h-52'}`}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
                <span className="absolute bottom-3 left-3 text-white text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">{p.alt}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* À PROPOS — photo + texte */}
      <section id="apropos" className="relative py-28 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=700&q=80"
                alt="Notre équipe"
                className="rounded-3xl object-cover w-full h-[500px]"
              />
              <div className="absolute -bottom-6 -right-6 bg-[#c9a06a] text-[#0f0f0f] rounded-2xl p-5 text-center shadow-xl">
                <div className="text-3xl font-bold">8+</div>
                <div className="text-xs font-semibold uppercase tracking-wider mt-1">ans d&apos;expérience</div>
              </div>
            </div>
            <div>
              <p className="text-[#c9a06a] text-xs font-semibold uppercase tracking-widest mb-4">Notre histoire</p>
              <h2 className="text-4xl font-bold text-white mb-6 leading-tight">La coiffure comme forme d&apos;expression</h2>
              <p className="text-white/60 text-lg leading-relaxed mb-6">
                Studio Nuance est né d&apos;une conviction simple : chaque client mérite une coiffure qui lui ressemble vraiment. Depuis 2016, notre équipe de stylistes passionnés travaille à sublimer chaque personnalité.
              </p>
              <p className="text-white/60 text-lg leading-relaxed mb-10">
                Nous utilisons exclusivement des produits professionnels haut de gamme — Kérastase, L&apos;Oréal Professionnel, Wella — pour des résultats durables et respectueux de vos cheveux.
              </p>
              <div className="grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
                {[['500+', 'clients fidèles'], ['8', 'ans d\'expérience'], ['3', 'stylistes']].map(([val, label]) => (
                  <div key={label}>
                    <div className="text-2xl font-bold text-[#c9a06a]">{val}</div>
                    <div className="text-white/40 text-xs mt-1">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT — fond photo sombre */}
      <section id="contact" className="relative py-28">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1634302086547-8b607a30dce0?w=1600&q=80" alt="" className="w-full h-full object-cover opacity-10" />
          <div className="absolute inset-0 bg-[#0f0f0f]/85" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-[#c9a06a] text-xs font-semibold uppercase tracking-widest mb-3">Nous rejoindre</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white">Prendre rendez-vous</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Formulaire */}
            <div>
              {sent ? (
                <div className="bg-white/5 border border-[#c9a06a]/30 rounded-2xl p-10 text-center">
                  <div className="w-16 h-16 bg-[#c9a06a]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-[#c9a06a]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Demande envoyée !</h3>
                  <p className="text-white/50">Nous vous confirmons votre rendez-vous sous 24h.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {[
                    { id: 'nom', label: 'Nom complet', type: 'text', placeholder: 'Sophie Martin', req: true },
                    { id: 'telephone', label: 'Téléphone', type: 'tel', placeholder: '+41 79 123 45 67', req: true },
                    { id: 'email', label: 'Email', type: 'email', placeholder: 'sophie@example.com', req: false },
                  ].map(f => (
                    <div key={f.id}>
                      <label className="block text-sm font-medium text-white/70 mb-1.5">
                        {f.label} {f.req && <span className="text-[#c9a06a]">*</span>}
                      </label>
                      <input type={f.type} placeholder={f.placeholder} required={f.req}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-[#c9a06a] focus:outline-none text-white placeholder-white/20 transition-colors" />
                    </div>
                  ))}
                  <div>
                    <label className="block text-sm font-medium text-white/70 mb-1.5">Prestation souhaitée</label>
                    <select className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-[#c9a06a] focus:outline-none text-white transition-colors">
                      <option value="" className="bg-[#0f0f0f]">Choisissez une prestation</option>
                      {services.map(s => <option key={s.nom} value={s.nom} className="bg-[#0f0f0f]">{s.nom}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-white/70 mb-1.5">Message (optionnel)</label>
                    <textarea rows={3} placeholder="Précisez vos souhaits, longueur actuelle..."
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-[#c9a06a] focus:outline-none text-white placeholder-white/20 transition-colors resize-none" />
                  </div>
                  <button type="submit" disabled={loading}
                    className="w-full bg-[#c9a06a] hover:bg-[#b8905a] disabled:opacity-50 text-[#0f0f0f] font-bold py-4 rounded-xl transition-colors text-lg">
                    {loading ? 'Envoi...' : 'Envoyer la demande'}
                  </button>
                </form>
              )}
            </div>

            {/* Infos + carte */}
            <div className="space-y-8">
              <div className="space-y-5">
                {[
                  { label: 'Adresse', val: 'Rue de Rive 14, 1204 Genève' },
                  { label: 'Téléphone', val: '+41 22 456 78 90' },
                  { label: 'Email', val: 'contact@studionuance.ch' },
                  { label: 'Horaires', val: 'Mar–Sam : 9h–19h\nDim–Lun : Fermé' },
                ].map(({ label, val }) => (
                  <div key={label} className="flex gap-4">
                    <span className="text-[#c9a06a] font-semibold text-sm w-24 shrink-0">{label}</span>
                    <span className="text-white/60 text-sm whitespace-pre-line">{val}</span>
                  </div>
                ))}
              </div>
              <div className="rounded-2xl overflow-hidden h-52">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2761.95!2d6.152!3d46.204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x478c64b2e7db6fc9%3A0x1!2sRue+de+Rive%2C+Gen%C3%A8ve!5e0!3m2!1sfr!2sch!4v1"
                  className="w-full h-full border-0" allowFullScreen loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-white/5 py-8 text-center">
        <p className="text-white/30 text-sm">© 2025 Studio Nuance · Genève</p>
        <p className="text-white/20 text-xs mt-1">
          Site réalisé par <a href="https://atelierdigitalgeneve.ch" className="text-[#c9a06a]/60 hover:text-[#c9a06a]">Atelier Digital Genève</a>
        </p>
      </footer>
    </div>
  );
}
