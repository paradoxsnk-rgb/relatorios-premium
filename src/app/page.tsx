"use client";

import Link from "next/link";
import { useState } from "react";

interface Relatorio {
  id: string;
  titulo: string;
  tipo: string;
  data: string;
  status: "ok" | "warn" | "info";
}

const relatoriosIniciais: Relatorio[] = [
  {
    id: "openclaw-2026-06-13",
    titulo: "OpenClaw 2026.6.6 - Release Notes",
    tipo: "Sistema",
    data: "13/06/2026",
    status: "ok",
  },
  {
    id: "proposta-modelo",
    titulo: "Proposta Comercial - Modelo",
    tipo: "Proposta",
    data: "13/06/2026",
    status: "info",
  },
];

export default function Dashboard() {
  const [relatorios] = useState<Relatorio[]>(relatoriosIniciais);

  const getBadgeColor = (status: string) => {
    switch (status) {
      case "ok":
        return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
      case "warn":
        return "bg-amber-500/10 text-amber-400 border-amber-500/20";
      case "info":
        return "bg-blue-500/10 text-blue-400 border-blue-500/20";
      default:
        return "bg-slate-500/10 text-slate-400 border-slate-500/20";
    }
  };

  return (
    <main className="min-h-screen p-6 md:p-12 max-w-7xl mx-auto">
      {/* Header */}
      <header className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-purple-500/10 text-purple-400 border border-purple-500/20">
            Manu Devs
          </span>
          <span className="text-slate-500 text-sm">
            {new Date().toLocaleDateString("pt-BR", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-3">
          Relatórios Premium
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl">
          Dashboard de relatórios, propostas comerciais e análises. 
          Acesse de qualquer lugar, compartilhe com clientes.
        </p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
        <div className="bg-[#111118] border border-white/[0.06] rounded-xl p-6 card-glow transition-all">
          <div className="text-slate-400 text-sm mb-2">Total de Relatórios</div>
          <div className="text-3xl font-bold text-white">{relatorios.length}</div>
          <div className="text-emerald-400 text-sm mt-2">+1 hoje</div>
        </div>
        <div className="bg-[#111118] border border-white/[0.06] rounded-xl p-6 card-glow transition-all">
          <div className="text-slate-400 text-sm mb-2">Propostas Enviadas</div>
          <div className="text-3xl font-bold text-white">0</div>
          <div className="text-slate-500 text-sm mt-2">Este mês</div>
        </div>
        <div className="bg-[#111118] border border-white/[0.06] rounded-xl p-6 card-glow transition-all">
          <div className="text-slate-400 text-sm mb-2">Status do Sistema</div>
          <div className="text-3xl font-bold text-emerald-400">Online</div>
          <div className="text-slate-500 text-sm mt-2">Vercel + GitHub</div>
        </div>
      </div>

      {/* Lista de Relatórios */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center">
            <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold">Relatórios Disponíveis</h2>
          <span className="text-slate-500 text-sm">({relatorios.length})</span>
        </div>

        <div className="space-y-3">
          {relatorios.map((rel) => (
            <Link
              key={rel.id}
              href={`/relatorio/${rel.id}`}
              className="block bg-[#111118] border border-white/[0.06] rounded-xl p-5 hover:border-purple-500/30 transition-all group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#16161f] flex items-center justify-center group-hover:bg-purple-500/10 transition-colors">
                    <svg className="w-5 h-5 text-slate-400 group-hover:text-purple-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-medium text-white group-hover:text-purple-300 transition-colors">
                      {rel.titulo}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-slate-500 text-sm">{rel.tipo}</span>
                      <span className="text-slate-600">·</span>
                      <span className="text-slate-500 text-sm">{rel.data}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${getBadgeColor(rel.status)}`}>
                    {rel.status === "ok" ? "Ativo" : rel.status === "warn" ? "Atenção" : "Novo"}
                  </span>
                  <svg className="w-5 h-5 text-slate-500 group-hover:text-purple-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-16 pt-8 border-t border-white/[0.06] text-center">
        <p className="text-slate-500 text-sm">
          Manu Devs · Assistente IA · OpenClaw 2026.6.6
        </p>
        <p className="text-slate-600 text-sm mt-1">
          Pedro Paulo Campos
        </p>
      </footer>
    </main>
  );
}
