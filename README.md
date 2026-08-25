# Bola de Ouro 2026 — Votação em Tempo Real

Uma experiência de votação ao vivo onde podes votar no teu jogador favorito e acompanhar os resultados a mudar em tempo real, à medida que outros participantes também votam.

---

## Captura de Ecrã

<!-- Coloca aqui uma captura de ecrã da aplicação -->
<!-- Exemplo: ![App](docs/screenshot.png) -->

---

## O que é isto?

É uma aplicação de votação em tempo real construída à volta da Bola de Ouro 2026. Entras com o teu nome, escolhes o teu jogador favorito e vês o ranking a actualizar-se ao vivo com os votos de todos os participantes.

Podes trocar o teu voto a qualquer momento. O ranking reordena-se automaticamente e anima a mudança de posições para que não percas nenhuma alteração.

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
- Interface que funciona em desktop e mobile

---

## Arranque rápido

Precisas de ter [Node.js](https://nodejs.org) e [Docker](https://www.docker.com) instalados.

```bash
# 1. Clonar o repositório
git clone <url-do-repositorio>
cd real-time-poll

# 2. Copiar as variáveis de ambiente
cp .env.example .env

# 3. Instalar dependências
npm install

# 4. Subir a base de dados
docker compose up -d mysql

# 5. Preparar a base de dados
npm run prisma:generate --workspace server
npm run prisma:migrate --workspace server -- --name init
npm run prisma:seed --workspace server

# 6. Iniciar o servidor
npm run dev:server

# 7. Iniciar o frontend (noutro terminal)
npm run dev:client
```

A aplicação fica disponível em `http://localhost:5173`.

---

## Feito com

- React + Vite
- Node.js + Express
- Socket.IO — actualizações em tempo real
- Prisma + MySQL
- Lucide React — ícones
