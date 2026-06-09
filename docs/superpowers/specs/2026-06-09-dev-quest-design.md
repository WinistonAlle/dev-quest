# Dev Quest — Design Spec
**Data:** 2026-06-09  
**Status:** Aprovado pelo usuário

---

## Visão Geral

Habit tracker + to-do list com tema dev, estética pixel art 8-bit. O usuário controla um avatar de desenvolvedor sentado no seu setup. Completar hábitos e tarefas gera moedas e XP que evoluem o personagem e o ambiente ao redor.

**Público-alvo:** Desenvolvedores e pessoas da área tech.  
**Plataforma:** Web first (Expo Router + React Native Web), mobile app depois sem reescrever código.  
**Modelo de negócio:** Freemium — plano gratuito funcional + plano Plus com itens premium.

---

## Tech Stack

| Camada | Tecnologia |
|--------|-----------|
| Frontend | Expo Router + React Native Web |
| Estilização | NativeWind (Tailwind para RN) |
| Backend / Auth / DB | Supabase (PostgreSQL) |
| Storage (assets) | Supabase Storage |
| Deploy web | Vercel |
| Assets pixel art | LPC (Liberated Pixel Cup) open source + customizações |

### Estrutura de Pastas

```
app/
  (auth)/
    onboarding.tsx
    login.tsx
  (app)/
    index.tsx          # tela principal — avatar + desk
    habits.tsx         # lista de hábitos e to-dos
    shop.tsx           # lojinha
    achievements.tsx   # conquistas
  _layout.tsx
components/
  avatar/              # renderização pixel art do personagem
  desk/                # renderização pixel art do setup
  habits/
  shop/
lib/
  supabase.ts
  game/                # lógica de coins, XP, streaks
```

---

## Onboarding

4 telas antes de criar conta (expandir com mais perguntas na implementação):

1. **Objetivo principal** — "O que você quer melhorar?" (múltipla escolha)
   - Aprender programação / evoluir tecnicamente
   - Ser mais produtivo no trabalho
   - Criar hábitos saudáveis (exercício, sono, água)
   - Equilíbrio trabalho/vida pessoal
   - Tudo acima

2. **Nível atual** — "Como você se descreve hoje?"
   - Junior começando a carreira
   - Mid/Senior querendo evoluir
   - Freelancer/empreendedor
   - Estudante

3. **Preview do personagem** — Mostra avatar inicial (setup básico) vs. setup dos sonhos desbloqueável. "É aqui que você começa. Vai depender de você até onde chega."

4. **Funil Plus (soft)** — 3 hábitos sugeridos baseados nas respostas + badge "Fundador" exclusivo pra quem assinar agora.
   - Botão principal: "Começar grátis"
   - Botão secundário: "Desbloquear tudo — [preço a definir]/mês"

Após onboarding → cria conta (email ou Google OAuth).

---

## Core Game Loop

### Moedas vs XP (separados)
- **XP** → sobe de nível → desbloqueia slots de customização
- **Moedas** → compra itens na loja

### Hábitos Recorrentes
- Usuário define: nome, frequência (diário/semanal), dificuldade
- Recompensas base:

| Dificuldade | Moedas | XP |
|-------------|--------|-----|
| Fácil | 10 | 15 |
| Médio | 20 | 30 |
| Difícil | 40 | 60 |

- **Streak bonus:** 7 dias seguidos → +50% moedas naquele dia
- **Marco 30 dias:** item surpresa exclusivo
- **Penalidade:** quebrar streak só perde o multiplicador, nunca perde moedas já ganhas

### To-dos Avulsos
- Nome + dificuldade definidos pelo usuário
- Recompensa maior (tarefa única vale mais):

| Dificuldade | Moedas |
|-------------|--------|
| Fácil | 15 |
| Médio | 35 |
| Difícil | 70 |

### Tela Principal
Avatar sentado no desk, lista de hábitos do dia embaixo. Check → animação pixel art de satisfação + moedas voando.

---

## Sistema de Personagem e Setup

### Avatar
| Categoria | Free | Plus |
|-----------|------|------|
| Skin tone | 6 opções | — |
| Cabelo | Estilos e cores básicos | Estilos exclusivos |
| Roupa | Camiseta, moletom, hoodie (cores básicas) | Hoodies temáticos (Python, JS, Rust, etc.) |
| Acessórios | Óculos, headphone, boné | Acessórios exclusivos |

### Setup (slots desbloqueados por nível)
| Slot | Início (free) | Evolução com moedas | Plus (top tier) |
|------|--------------|---------------------|-----------------|
| Monitor | CRT velho | Monitor 24" | Ultrawide, dual monitor |
| Teclado | Membrana | Mecânico | Custom RGB |
| Cadeira | Simples | Gamer | Herman Miller |
| Mesa | Básica | Mesa normal | Standing desk, mesa L |
| Ambiente | Quarto bagunçado | Planta, quadros | Funko Pops, iluminação pro |
| Periféricos | Mouse simples | Mouse gamer | Stream deck, webcam |

---

## Loja

- Navegação por categoria
- Cada item: prévia pixel art + preço em moedas + nível mínimo necessário
- Itens Plus: aparecem com cadeado → ao clicar exibe benefício + CTA para assinar
- Compra instantânea — item aplicado imediatamente ao avatar/setup

---

## Conquistas (automáticas)

| Badge | Trigger |
|-------|---------|
| Primeiro Commit | Completa o primeiro hábito |
| Code Streak | 7 dias seguidos |
| Senior Dev | Alcança nível 10 |
| No Days Off | 30 dias seguidos |
| Big Brain | Completa 100 to-dos |
| Setup Master | Compra item de cada categoria |
| Early Adopter | Badge exclusivo — primeiros 500 usuários |
| Dark Mode Gang | Ativa tema escuro (Plus) |
| Full Stack | Hábitos ativos em 3 categorias diferentes |

Tela de conquistas: badges completos visíveis, faltantes com silhueta (FOMO de completar).

---

## Plano Plus

| Recurso | Free | Plus |
|---------|------|------|
| Hábitos e to-dos | Ilimitados | Ilimitados |
| Itens de setup | Básicos | Todos, incluindo top tier |
| Customização avatar | Básica | Skins e roupas exclusivas |
| Stats | Básicos | Detalhados + histórico completo |
| Themes | Padrão | Themes exclusivos |
| Badge perfil | — | Badge especial |
| Personagem | Estático | Animado |

**Oferta Lifetime Deal:** apresentada no onboarding e na tela de upgrade — dev odeia assinatura mensal mas converte bem em pagamento único.

---

## Fora do Escopo (MVP)

- Social / leaderboards
- Notificações push
- Modo offline
- Import/export de dados
- Integrações externas (GitHub commits automáticos, etc.)
