# Organização de Projetos Vercel

## Regra Principal

**Cada projeto = Repositório GitHub separado = Link Vercel único**

Nunca sobrescreve outro projeto. Cada cliente/campanha tem seu próprio link.

---

## Tipos de Projeto

| Tipo | Padrão de Nome | Exemplo |
|------|---------------|---------|
| Relatório | `relatorio-[tema]` | relatorio-openclaw-2026.vercel.app |
| Proposta | `proposta-[cliente]` | proposta-indiasemlimites.vercel.app |
| Site | `site-[cliente]` | site-lmcpesca.vercel.app |
| Dashboard | `dashboard-[tema]` | dashboard-vendas.vercel.app |
| Landing Page | `lp-[campanha]` | lp-blackfriday.vercel.app |
| Gateway Pagamento | `pagamentos-[nome]` | pagamentos-pedro.vercel.app |

---

## Fluxo de Criação

```
1. Pedro pede: "Cria proposta para cliente X"
2. Eu crio: novo repo GitHub + projeto Vercel
3. Resultado: link único entregue
4. Nunca afeta outros projetos
```

---

## Templates Base

Local: `/templates/`

- `relatorio-premium/` - Relatórios dark mode
- `proposta-comercial/` - Propostas com aceite
- `landing-page/` - Páginas de captura
- `site-institucional/` - Sites completos
- `dashboard-interativo/` - Dashboards com dados

---

## Projetos Ativos

| Projeto | Link | Tipo | Status |
|---------|------|------|--------|
| relatorios-premium | vercel-relatorios-ivory.vercel.app | Dashboard | ✅ Online |

---

*Atualizado: 13/06/2026*
