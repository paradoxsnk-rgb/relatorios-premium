"use client";

import { useState } from "react";

// CONFIGURAÇÃO - Edite aqui para cada cliente
const CONFIG = {
  cliente: "Nome do Cliente",
  servico: "Serviço Oferecido",
  valor: "R$ 0,00",
  prazo: "30 dias",
  data: new Date().toLocaleDateString("pt-BR"),
  itens: [
    "Item 1 do escopo",
    "Item 2 do escopo",
    "Item 3 do escopo",
  ],
  contato: {
    nome: "Pedro Paulo Campos",
    email: "contato@email.com",
    whatsapp: "(11) 99999-9999",
  },
};

export default function PropostaComercial() {
  const [aceito, setAceito] = useState(false);

  return (
    <main className="min-h-screen bg-[#0a0a0f] text-[#f1f5f9] p-6 md:p-12">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="mb-12 text-center">
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-purple-500/10 text-purple-400 border border-purple-500/20">
            Proposta Comercial
          </span>
          <h1 className="text-4xl md:text-5xl font-bold gradient-text mt-4 mb-2">
            {CONFIG.servico}
          </h1>
          <p className="text-slate-400">Para: {CONFIG.cliente}</p>
          <p className="text-slate-500 text-sm mt-2">{CONFIG.data}</p>
        </header>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          <div className="bg-[#111118] border border-white/[0.06] rounded-xl p-6 text-center">
            <div className="text-slate-400 text-sm mb-2">Investimento</div>
            <div className="text-3xl font-bold text-white">{CONFIG.valor}</div>
          </div>
          <div className="bg-[#111118] border border-white/[0.06] rounded-xl p-6 text-center">
            <div className="text-slate-400 text-sm mb-2">Prazo</div>
            <div className="text-3xl font-bold text-white">{CONFIG.prazo}</div>
          </div>
          <div className="bg-[#111118] border border-white/[0.06] rounded-xl p-6 text-center">
            <div className="text-slate-400 text-sm mb-2">Status</div>
            <div className="text-3xl font-bold text-emerald-400">Aberta</div>
          </div>
        </div>

        {/* Escopo */}
        <section className="bg-[#111118] border border-white/[0.06] rounded-xl p-8 mb-8">
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center">
              <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            Escopo do Projeto
          </h2>
          <ul className="space-y-4">
            {CONFIG.itens.map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-purple-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-purple-400 text-xs font-bold">{i + 1}</span>
                </div>
                <span className="text-slate-300">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Aceite */}
        <section className="bg-[#111118] border border-white/[0.06] rounded-xl p-8 mb-8">
          <h2 className="text-xl font-semibold mb-4">Aceite da Proposta</h2>
          <p className="text-slate-400 mb-6">
            Ao clicar em "Aceitar Proposta", você concorda com os termos e condições
            estabelecidos para execução deste projeto.
          </p>
          {!aceito ? (
            <button
              onClick={() => setAceito(true)}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-600 text-white font-semibold hover:opacity-90 transition-opacity"
            >
              Aceitar Proposta
            </button>
          ) : (
            <div className="text-center py-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
              <div className="text-emerald-400 font-semibold text-lg">✓ Proposta Aceita!</div>
              <p className="text-slate-400 text-sm mt-2">
                Entraremos em contato em breve para iniciar o projeto.
              </p>
            </div>
          )}
        </section>

        {/* Contato */}
        <section className="text-center">
          <h3 className="text-lg font-semibold mb-4">Dúvidas?</h3>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-slate-400">
            <span>{CONFIG.contato.nome}</span>
            <span className="hidden md:inline text-slate-600">·</span>
            <span>{CONFIG.contato.email}</span>
            <span className="hidden md:inline text-slate-600">·</span>
            <span>{CONFIG.contato.whatsapp}</span>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-white/[0.06] text-center">
          <p className="text-slate-500 text-sm">
            Manu Devs · Assistente IA · OpenClaw
          </p>
          <p className="text-slate-600 text-sm mt-1">Pedro Paulo Campos</p>
        </footer>
      </div>
    </main>
  );
}
