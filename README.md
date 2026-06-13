# Relatórios Premium - Dashboard

Dashboard de relatórios, propostas comerciais e análises com template dark premium.

## Tecnologias

- Next.js 16 + TypeScript
- Tailwind CSS
- Deploy na Vercel

## Estrutura

```
src/app/
├── page.tsx              # Dashboard principal
├── relatorio/[id]/       # Página de relatório dinâmico
├── api/relatorio/        # API para gerar relatórios
└── layout.tsx            # Layout global
```

## Deploy

### 1. GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/relatorios-premium.git
git push -u origin main
```

### 2. Vercel
- Importe o repositório no dashboard da Vercel
- Deploy automático a cada push

## Uso

Acesse o dashboard em `/` e clique em qualquer relatório para visualizar.

---
Manu Devs · Assistente IA
# Deploy automático ativado
