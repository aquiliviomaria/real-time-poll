# Bola de Ouro 2026 — Votação em Tempo Real

Uma experiência de votação ao vivo onde podes votar no teu jogador favorito e acompanhar os resultados a mudar em tempo real, à medida que outros participantes também votam.

---

## Captura de Ecrã

Screenshot From 2026-08-25 21-22-39.png
Screenshot From 2026-08-25 21-22-51.png

---

## O que é isto?

É uma aplicação de votação em tempo real construída à volta da Bola de Ouro 2026. Entras com o teu nome, escolhes o teu jogador favorito e vês o ranking a actualizar-se ao vivo com os votos de todos os participantes.

Podes trocar o teu voto a qualquer momento. O ranking reordena-se automaticamente e anima a mudança de posições.

---

## Como funciona

1. Abre a aplicação e introduz o teu nome
2. Vê os quatro candidatos ordenados por votos em tempo real
3. Clica em **Votar** no teu favorito
4. Acompanha o ranking a mudar conforme os outros participantes votam
5. Muda o teu voto a qualquer altura clicando noutro candidato

---

## Candidatos

| Jogador | País |
|---|---|
| Lionel Messi | 🇦🇷 Argentina |
| Kylian Mbappé | 🇫🇷 França |
| Lamine Yamal | 🇪🇸 Espanha |
| Harry Kane | 🏴󠁧󠁢󠁥󠁮󠁧󠁿 Inglaterra |

---

## Funcionalidades

- Votação ao vivo com actualização instantânea para todos os participantes
- Ranking dinâmico com animação suave quando as posições mudam
- Cada utilizador pode votar e trocar o voto quantas vezes quiser
- Contador de pessoas online em tempo real
- Fotos e bandeiras dos jogadores
- Interface responsiva para desktop e mobile

---

## Arranque local

Precisas de ter [Node.js](https://nodejs.org) e [Docker](https://www.docker.com) instalados.

```bash
# 1. Clonar o repositório
git clone <url-do-repositorio>
cd real-time-poll

# 2. Copiar as variáveis de ambiente
cp .env.example .env

# 3. Instalar dependências
npm install

# 4. Subir a base de dados PostgreSQL
docker compose up -d postgres

# 5. Preparar a base de dados
npm run prisma:generate --workspace server
npm run prisma:migrate --workspace server -- --name init
npm run prisma:seed --workspace server

# 6. Iniciar o servidor
npm run dev:server

# 7. Iniciar o frontend (noutro terminal)
npm run dev:client
```

A aplicação fica disponível em `http://localhost:5174`.

---

## Deploy (Render + Vercel)

### 1. Base de dados — PostgreSQL no Render

1. [render.com](https://render.com) → **New → PostgreSQL**
2. Dá um nome, escolhe o plano **Free** e cria
3. Em **Connections**, copia o **Internal Database URL**

### 2. Backend — Web Service no Render

1. **New → Web Service** → liga o repositório GitHub
2. Configuração:

| Campo | Valor |
|---|---|
| Root Directory | `server` |
| Runtime | `Node` |
| Build Command | `npm install && npx prisma generate && npx prisma migrate deploy` |
| Start Command | `npm start` |

3. Variáveis de ambiente:

| Variável | Valor |
|---|---|
| `DATABASE_URL` | Internal Database URL do passo anterior |
| `PORT` | `3001` |
| `CLIENT_URL` | URL do Vercel (preenche depois) |
| `NODE_ENV` | `production` |
| `RATE_LIMIT_WINDOW_MS` | `60000` |
| `RATE_LIMIT_MAX_REQUESTS` | `100` |

4. Após o deploy, vai a **Shell** e corre: `node prisma/seed.js`

### 3. Frontend — Vercel

1. [vercel.com](https://vercel.com) → **Add New Project** → importa o repositório
2. Configuração:

| Campo | Valor |
|---|---|
| Root Directory | `client` |
| Framework Preset | `Vite` |
| Output Directory | `dist` |

3. Variável de ambiente:

| Variável | Valor |
|---|---|
| `VITE_BACKEND_URL` | URL do Web Service do Render |

4. Faz deploy e copia o URL gerado

### 4. Ligar os dois

No Render, actualiza a variável `CLIENT_URL` com o URL real do Vercel e guarda — o redeploy é automático.

---

## Feito com

- React + Vite
- Node.js + Express
- Socket.IO — actualizações em tempo real
- Prisma + PostgreSQL
- Lucide React — ícones
