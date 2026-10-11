# Manual de Identidade Visual & Brand System — Birth Hub 360° (2026)

## 1. Visão Geral
O **Birth Hub 360°** é o Sistema Operacional de Revenue Intelligence. O design visual combina a precisão técnica de um Command Center com uma estética fluida, moderna e humanizada, obtida através da **paleta Neon** e de uma **trinca tipográfica exclusiva com toque arredondado**.

---

## 2. Trinca Tipográfica Oficial (Exclusiva)
Todas as fontes antigas (Plus Jakarta Sans, Bodoni Moda, Cabin, JetBrains Mono e Playfair Display) foram descontinuadas. O ecossistema opera exclusivamente com:

| Família | Função no Sistema | Pesos | Configuração & Toque Arredondado |
| :--- | :--- | :--- | :--- |
| **Sora** | **Display, Títulos & Ações** | `400`, `600`, `700`, `800` | Naturalmente circular, com terminais curvos amigáveis (`letter-spacing: -0.02em`). |
| **Inter** | **Interface, Menus, Formulários & Corpo** | `400`, `500`, `600`, `700` | Toque arredondado ativo via `font-feature-settings: "cv05", "cv11", "ss01"` e `letter-spacing: -0.012em`. |
| **IBM Plex Mono** | **Dados, Métricas, KPIs & Código** | `400`, `500`, `600`, `700` | Precisão numérica tabular, contadores de receita e badges de sistema. |

---

## 3. Paleta de Cores Oficial

### A. Paleta Neon Canônica
- **Azul Neon (Neon Blue):** `#00D4FF` (`--neon-blue`, `--brand`, `--orbit-blue`)
- **Rosa Neon (Neon Pink):** `#FF2D9B` (`--neon-pink`, `--brand-2`, `--pink`)
- **Dourado Neon (Neon Gold):** `#FFC107` (`--neon-gold`, `--warn`, `--gold`)
- **Preto Neon (Canvas Dark):** `#0D0D0D` (`--neon-black`, `--bg` no tema escuro)
- **Fundo Cards (Surface Dark):** `#14141A` (`--neon-card`, `--surface` no tema escuro)
- **Branco Neon (Ink Dark):** `#F8F9FF` (`--neon-white`, `--ink` no tema escuro)
- **Bordas Glow Neon:** `rgba(0, 212, 255, 0.22)` (`--neon-border`, `--line` no tema escuro)

### B. Modo Claro (Light Canvas)
- **Fundo Claro:** `#F8FAFC` (`--bg`)
- **Superfície Clara:** `#FFFFFF` (`--surface`)
- **Superfície Sutil:** `#F1F5F9` (`--surface-subtle`)
- **Texto Principal Claro:** `#0B132B` (`--ink`)
- **Texto Muted:** `#475569` (`--ink-muted`)

### C. Cores Semânticas
- **Sucesso / Ok:** `#22C55E` (`--ok`)
- **Alerta / Atenção:** `#FFC107` (`--warn`)
- **Crítico / Risco:** `#EF4444` (`--critical`)
- **Informativo:** `#3B82F6` (`--info`)
- **Íris / IA:** `#8B7DFF` (`--iris`)

### D. Acentos Coolors de Navegação (Sidebar)
- **Amarelo (Finanças):** `#FFC107`
- **Laranja (Comercial / Pipeline):** `#FF6B35`
- **Rosa (Marketing):** `#FF2D9B`
- **Roxo (Automações IA):** `#8B7DFF`
- **Azul (Integrações / Bitrix):** `#00D4FF`
- **Verde (Sucesso / Equipe):** `#4ADE80`
- **Violeta (Configurações):** `#C4B5FD`
- **Teal (Conexões):** `#2DD4BF`
- **Slate (Neutro):** `#94A3B8`

---

## 4. Gradientes Oficiais
- **Brand Title:** `linear-gradient(135deg, #00D4FF 0%, #FF2D9B 50%, #FFC107 100%)`
- **CTA Action:** `linear-gradient(135deg, #FF2D9B 0%, #00D4FF 100%)`
- **Vancouver Plus:** `linear-gradient(135deg, #0EA5E9 0%, #3B82F6 50%, #8B5CF6 100%)`
- **Órbita 360°:** `conic-gradient(from 0deg, #FFC107, #FF2D9B, #00D4FF, #FFC107)`

---

## 5. Geometria e Raios de Borda Suavizados
- **Controles, Inputs e Selects:** `12px` (`--radius-control`)
- **Cards e Painéis:** `16px` (`--radius-card`)
- **Modais e Gavetas:** `20px` (`--radius-modal`)
- **Botões e Badges (Pílula):** `9999px` (`--radius-pill`)
