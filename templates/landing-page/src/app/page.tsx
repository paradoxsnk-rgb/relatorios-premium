"use client";

// CONFIGURAÇÃO - Edite aqui para cada campanha
const CONFIG = {
  headline: "Headline Principal da Campanha",
  subheadline: "Subtítulo explicando o benefício principal em uma linha",
  cta: "Quero Saber Mais",
  ctaLink: "#formulario",
  beneficios: [
    { titulo: "Benefício 1", desc: "Descrição do benefício 1" },
    { titulo: "Benefício 2", desc: "Descrição do benefício 2" },
    { titulo: "Benefício 3", desc: "Descrição do benefício 3" },
  ],
  corPrimaria: "purple", // purple | cyan | emerald | amber
};

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0f] text-[#f1f5f9]">
      {/* Hero */}
      <section className="min-h-[80vh] flex items-center justify-center p-6 text-center">
        <div className="max-w-3xl">
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-purple-500/10 text-purple-400 border border-purple-500/20 mb-6 inline-block">
            Nova Campanha
          </span>
          <h1 className="text-5xl md:text-7xl font-bold gradient-text mb-6">
            {CONFIG.headline}
          </h1>
          <p className="text-xl text-slate-400 mb-8">
            {CONFIG.subheadline}
          </p>
          <a
            href={CONFIG.ctaLink}
            className="inline-block px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-600 text-white font-semibold text-lg hover:opacity-90 transition-opacity"
          >
            {CONFIG.cta}
          </a>
        </div>
      </section>

      {/* Benefícios */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">O que você vai receber</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CONFIG.beneficios.map((b, i) => (
              <div key={i} className="bg-[#111118] border border-white/[0.06] rounded-xl p-6">
                <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center mb-4">
                  <span className="text-purple-400 font-bold">{i + 1}</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">{b.titulo}</h3>
                <p className="text-slate-400">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/[0.06] text-center">
        <p className="text-slate-500 text-sm">
          Manu Devs · Assistente IA · OpenClaw
        </p>
      </footer>
    </main>
  );
}
