# 🏆 TrophyCase — Beta 1.0

![Status](https://img.shields.io/badge/status-Beta%201.0-e5b82e?style=for-the-badge)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)

O **TrophyCase** é uma plataforma gamer onde jogadores podem registrar os jogos que zeraram, avaliar com notas, marcar favoritos, destacar platinas/100% e explorar os perfis da comunidade.

---

## ✨ Funcionalidades (Beta 1.0)

- **Autenticação completa:** Login e criação de conta via e-mail/senha ou **Google OAuth** (via Supabase Auth), com fallback automático para **modo local**.
- **Carregamento instantâneo (Zero Login Flash):** Detecção síncrona de sessão e restauração automática da última aba visitada (`Perfil` ou `Feed`) antes da renderização inicial.
- **Perfil Gamer:**
  - Estatísticas em tempo real: **Zerados**, **Nota Média** e **Platinas / 100%**.
  - Sub-abas organizadas para **Jogos Favoritos** e **Jogos Zerados** (com filtro por status).
  - Personalização de nickname e **avatar de personagens** icônicos (Joel, Ellie, Arthur Morgan, Kratos, Geralt, CJ, Leon, entre outros).
- **Conquistas & Registro de Jogos:**
  - Catálogo amplo com busca rápida por nome ou Steam AppID.
  - Classificação por status: `Platina`, `Zerado (História)`, `100% Conquistas` e `Apenas Favorito`.
  - Suporte a capas locais com fallback automático para a CDN da Steam.
- **Comunidade (Stories):** Barra de perfis no estilo *Story* acima do Feed para visualizar estatísticas, favoritos e jogos zerados de outros jogadores.
- **Responsivo:** Layout adaptado para desktop e mobile (incluindo navegação inferior e *safe-area* para celulares).

---

## 🛠️ Tecnologias Utilizadas

- **Front-end:** HTML5, CSS3 e JavaScript (Vanilla)
- **Backend / Auth / Banco de Dados:** [Supabase](https://supabase.com/)
- **Persistência local:** `localStorage` (cache de sessão, aba ativa e modo local)
- **Fontes:** Google Fonts (`Orbitron` e `Roboto`)

---

## 📁 Estrutura do Projeto

```text
├── index.html          # Estrutura principal e pré-boot de sessão
├── style.css           # Tema dark/gamer, responsividade e controle de boot
├── script.js           # Lógica de autenticação, Supabase, catálogo e UI
├── games-catalog.json  # (Opcional) Catálogo externo de jogos
├── logo.png            # Logo e favicon do projeto
└── assets/
    ├── chars/          # Avatares dos personagens
    └── *.png           # Capas locais dos jogos
```

---

## 🚀 Como Rodar Localmente

1. Clone o repositório:
   ```bash
   git clone https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
   cd SEU-REPOSITORIO
   ```
2. Abra a pasta no **VS Code** e inicie com a extensão **Live Server** (ou qualquer servidor HTTP local, como `npx serve .`).
3. Configure suas credenciais do Supabase no topo do `script.js`:
   ```javascript
   const SUPABASE_URL = "SUA_SUPABASE_URL";
   const SUPABASE_ANON_KEY = "SUA_SUPABASE_ANON_KEY";
   ```

### Tabelas esperadas no Supabase

- **`profiles`**: `id` (uuid, PK), `nick` (text), `platform` (text), `badge` (text)
- **`user_games`**: `id` (uuid/bigint, PK), `user_id` (uuid, FK), `game_key` (text), `title` (text), `cover` (text), `status` (text), `rating` (numeric), `favorite` (boolean), `created_at` (timestamp)

---

## 🗺️ Roadmap (Próximas Atualizações)

- [ ] Feed social completo com atividades e avaliações da comunidade
- [ ] Lista de **Interesses** (Quero jogar / Quero zerar / Quero platinar)
- [ ] Busca dinâmica em tempo real de jogos
- [ ] Sistema de comentários e curtidas em conquistas

---

## 📄 Licença

Projeto em fase **Beta 1.0**. Sinta-se à vontade para abrir *issues* e sugerir melhorias.
