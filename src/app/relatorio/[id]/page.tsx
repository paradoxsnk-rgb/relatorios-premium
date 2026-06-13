"use client";

import { useParams } from "next/navigation";
import Link from "next/link";

interface Secao {
  titulo: string;
  itens: string[];
}

interface RelatorioData {
  titulo: string;
  badge: string;
  data: string;
  categoria: string;
  stats: { label: string; valor: string; delta?: string; deltaType?: "up" | "down" | "flat" }[];
  secoes: Secao[];
  tags: string[];
}

const relatoriosDB: Record<string, RelatorioData> = {
  "openclaw-2026-06-13": {
    titulo: "OpenClaw 2026.6.6",
    badge: "Release Notes",
    data: "13 de Junho de 2026",
    categoria: "Sistema",
    stats: [
      { label: "PRs de Segurança", valor: "14", delta: "+3", deltaType: "up" },
      { label: "Melhorias Telegram", valor: "9", delta: "Novo", deltaType: "flat" },
      { label: "Fixes iMessage", valor: "6", delta: "Estável", deltaType: "flat" },
      { label: "Providers Novos", valor: "3", delta: "+1", deltaType: "up" },
    ],
    secoes: [
      {
        titulo: "Segurança",
        itens: [
          "Boundaries mais rigorosas em transcripts, sandbox, host environment",
          "Exec approvals agora falham fechado em timeout",
          "Proteção contra bypass de agentes deletados",
          "Validação de loopback tools e Discord moderation",
        ],
      },
      {
        titulo: "Telegram",
        itens: [
          "Account-scoped topics roteiam para agente correto",
          "Streamed text sobrevive tool calls",
          "/compact funciona em ingress genérico",
          "Callback handling usa APIs concretas",
          "Unauthorized DM text fica fora de cache",
        ],
      },
      {
        titulo: "iMessage",
        itens: [
          "Recovery de inbound restart always-on",
          "Durable echo markers",
          "Block streaming e idle approval discovery",
          "Outbound transport hardened",
        ],
      },
      {
        titulo: "Browser & MCP",
        itens: [
          "Existing-session CDP support",
          "WebSocket validation discovered",
          "Streamable HTTP loopback transport",
          "OAuth/SSE authorization handling corrigido",
        ],
      },
      {
        titulo: "Performance",
        itens: [
          "Cached model metadata (startup mais rápido)",
          "Lazy slash-command loading",
          "First-event tracing com slow-reply diagnostics",
          "Trim de dense text-delta snapshots",
        ],
      },
      {
        titulo: "Providers",
        itens: [
          "OpenRouter OAuth onboarding",
          "Claude Fable 5 adaptive thinking",
          "Gemma 4 reasoning replay preservado",
          "Local models skip guardian review",
        ],
      },
    ],
    tags: ["OpenClaw", "2026.6.6", "Security", "Telegram", "iMessage", "Performance"],
  },
  "proposta-modelo": {
    titulo: "Proposta Comercial",
    badge: "Modelo",
    data: "13 de Junho de 2026",
    categoria: "Proposta",
    stats: [
      { label: "Valor Estimado", valor: "R$ 5.000", delta: "Negociável", deltaType: "flat" },
      { label: "Prazo", valor: "30 dias", delta: "Flexível", deltaType: "flat" },
      { label: "Entregáveis", valor: "5", delta: "+2 extras", deltaType: "up" },
      { label: "Garantia", valor: "7 dias", delta: "Padrão", deltaType: "flat" },
    ],
    secoes: [
      {
        titulo: "Escopo do Projeto",
        itens: [
          "Análise de requisitos e briefing completo",
          "Desenvolvimento de solução personalizada",
          "Testes e validação",
          "Deploy e configuração",
          "Treinamento e documentação",
        ],
      },
      {
        titulo: "Investimento",
        itens: [
          "Valor total: R$ 5.000,00",
          "Parcelamento: até 3x sem juros",
          "Entrada: 50% para início",
          "Condições especiais para pagamento à vista",
        ],
      },
    ],
    tags: ["Proposta", "Modelo", "Comercial"],
  },
};

export default function RelatorioPage() {
  const params = useParams();
  const id = params.id as string;
  const relatorio = relatoriosDB[id];

  if (!relatorio) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Relatório não encontrado</h1>
          <Link href="/" className="text-purple-400 hover:text-purple-300">
            ← Voltar ao dashboard
          </Link>
        </div>
      </main>
    );
  }

  const getDeltaColor = (type?: string) => {
    switch (type) {
      case "up":
        return "text-emerald-400";
      case "down":
        return "text-red-400";
      default:
        return "text-slate-400";
    }
  };

  return (
    <main className="min-h-screen p-6 md:p-12 max-w-5xl mx-auto">
      {/* Header */}
      <header className="mb-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-purple-400 transition-colors mb-6"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Voltar ao dashboard
        </Link>

        <div className="flex items-center gap-3 mb-4">
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-purple-500/10 text-purple-400 border border-purple-500/20">
            {relatorio.badge}
          </span>
          <span className="text-slate-500 text-sm">{relatorio.data}</span>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-3">
          {relatorio.titulo}
        </h1>

        <div className="flex items-center gap-4 text-slate-400 text-sm">
          <span>{relatorio.categoria}</span>
          <span className="text-slate-600">·</span>
          <span>{relatorio.secoes.length} seções</span>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        {relatorio.stats.map((stat, i) => (
          <div
            key={i}
            className="bg-[#111118] border border-white/[0.06] rounded-xl p-5 card-glow transition-all"
          >
            <div className="text-slate-400 text-sm mb-2">{stat.label}</div>
            <div className="text-2xl font-bold text-white">{stat.valor}</div>
            {stat.delta && (
              <div className={`text-sm mt-2 ${getDeltaColor(stat.deltaType)}`}>
                {stat.delta}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Seções */}
      <div className="space-y-8">
        {relatorio.secoes.map((secao, i) => (
          <section key={i} className="bg-[#111118] border border-white/[0.06] rounded-xl p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center">
                <span className="text-purple-400 font-bold text-sm">{i + 1}</span>
              </div>
              <h2 className="text-lg font-semibold">{secao.titulo}</h2>
            </div>

            <ul className="space-y-3">
              {secao.itens.map((item, j) => (
                <li key={j} className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-2 flex-shrink-0" />
                  <span className="text-slate-300">{item}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      {/* Tags */}
      <div className="mt-10 flex flex-wrap gap-2">
        {relatorio.tags.map((tag, i) => (
          <span
            key={i}
            className="px-3 py-1 rounded-full text-xs font-medium bg-[#16161f] text-slate-400 border border-white/[0.06]"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Footer */}
      <footer className="mt-16 pt-8 border-t border-white/[0.06] text-center">
        <p className="text-slate-500 text-sm">
          Manu Devs · Assistente IA · OpenClaw 2026.6.6
        </p>
        <p className="text-slate-600 text-sm mt-1">Pedro Paulo Campos</p>
      </footer>
    </main>
  );
}
