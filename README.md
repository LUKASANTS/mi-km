# MI-KM — Ministério Internacional Kerigma

Protótipo navegável da plataforma do MI-KM. Etapa 1 — visual e navegação.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Inter via `next/font`
- Sem banco / sem PWA ainda — dados mockados nas páginas

## Como rodar

```bash
npm install
npm run dev
```

Abrir <http://localhost:3000>.

## Build de produção

```bash
npm run build
npm run start
```

## Rotas

- `/` — Home (hero, destaques, eventos, CTA)
- `/ministerios` — 5 ministérios (Ziv, Dança, Kar't, Karisma, Crianças)
- `/cultos` — placeholder "em breve"
- `/eventos` — placeholder "em breve"
- `/devocional` — placeholder "em breve"
- `/radio` — placeholder "em breve"
- `/contato` — placeholder "em breve"

## Identidade visual

- **Base:** branco + azul claro (`kerigma.sky`, `kerigma.blue`, `kerigma.blueDark`)
- **Acento:** vermelho da logo (`kerigma.red`) só em CTAs e destaques pequenos
- **Texto:** `kerigma.ink` (azul-marinho suave)

Tons definidos em `tailwind.config.ts` no namespace `kerigma`.

## Próximas etapas

1. Conteúdo real para Cultos / Eventos / Devocional / Rádio / Contato
2. Painel admin
3. Integração com Supabase
4. PWA (instalável)
