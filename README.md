
# Portal Tropicália — Next.js profissional

Projeto visual para apresentação institucional do portal web do jogo educativo Tropicália.

## Tecnologias

- Next.js 16+
- TypeScript
- Tailwind CSS
- Supabase
- Supabase Auth
- Supabase Storage
- Vercel

## Rodar localmente

```bash
npm install
npm run dev
```

Abra:

```text
http://localhost:3000
```

## Variáveis de ambiente

Copie `.env.local.example` para `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xirumccgvkwwplwrawxl.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=SUA_ANON_KEY
```

## Rotas públicas

- /
- /login
- /register
- /forgot-password

## Rotas privadas / demonstrativas

- /dashboard
- /students
- /classes
- /missions
- /questions
- /rankings
- /hall-of-fame
- /reports
- /settings
- /institutions

## Observação

O projeto está pronto para apresentação e também preparado para conexão real com Supabase.
Algumas telas usam dados de demonstração para facilitar apresentação a terceiros mesmo antes do CRUD completo.
