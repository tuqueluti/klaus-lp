# Guia Rápido: Como Editar a Landing Page KLAUS

Landing Page construída no mesmo padrão escaneável e de alta conversão da `ffdecoraru-lp`, aplicada integralmente ao Manual de Identidade Visual **KLAUS — Limpeza com Drones, Venda e Mentoria**.

## 1. Onde alterar WhatsApp, soluções B2B, estados ativos e FAQs
Abra [`src/data/klaus-data.ts`](./src/data/klaus-data.ts):
- **Número de WhatsApp (`+55 48 99145-6151` / `5548991456151`) e estados ativos:** bloco `BRAND_CONTACT`.
- **8 cards orbitais da Hero:** lista `HERO_ORBIT_ITEMS`.
- **8 soluções de limpeza predial, industrial e mentoria:** lista `KLAUS_SOLUTIONS`.
- **Perguntas frequentes (Contratantes B2B e Candidatos à Mentoria):** listas `FAQS_B2B` e `FAQS_MENTORIA`.

## 2. Comandos úteis
```bash
npm run dev     # Abre localmente em http://localhost:4330
npm run build   # Valida TypeScript e gera a pasta dist/ pronta para hospedagem
```
