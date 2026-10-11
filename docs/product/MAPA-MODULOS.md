# Mapa de Módulos — BirthHub 360°

**Repo:** [MaarkssN/Birthub-360](https://github.com/MaarkssN/Birthub-360)  
**SHA base:** `33edc320f0e60394ac56994bc6f47e1eb48bdd3d` (main)  
**Data:** 2026-10-10  
**Autores:** Cartógrafo de Produto (estrutura) + Agente 02 (propósito / status / melhorias)  
**Escopo:** inventário estrutural — freeze de features novas (só handoff)

## Como ler

| Coluna | Dono |
| --- | --- |
| Tab ID, Rota, Feature path, Componente, Evidência | Cartógrafo |
| Propósito, Status, Melhorias | Agente 02 — preencher |

Status operacional (02): `ok` \| `parcial` \| `quebrado` \| `não verificado`

## Fontes de verdade (estrutura)

- `src/components/layout/tabMeta.ts` — `TabType` + rótulos
- `src/lib/navigationBus.ts` — `TAB_ROUTE_SET`
- `src/App.tsx` — `<Route path=...>` sob `/app/*`
- `documentacao-aplicacao/inventario/mapa-de-navegacao.md` — jornada (pode divergir da Sidebar atual)
- `.agents/PLAN-V4/03-PRODUCT/04-THREE-PILLARS-NAVIGATION-CONVERGENCE.md` — visão canônica 3 pilares
- `.agents/PLAN-V4/03-PRODUCT/03-PRODUCT-SURFACE-MAP.md` — superfície primária

## Visão canônica (produto)

```text
COMMAND CENTER → CRM → PROSPECÇÃO → COPILOTO IA → ADMIN/OPS
```

A Sidebar no código ainda organiza por **8 pilares de comando** (`tabMeta.ts`). A convergência para 3 pilares está planejada (doc PLAN-V4), sem quebrar rotas.

---

## Índice estrutural completo

### Command Center / Performance

| Tab ID | Rótulo | Rota | Feature / componente | Propósito (02) | Status (02) | Melhorias (02) | Evidência |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `dashboard` | Command Center | `/app` e `/app/dashboard` | `src/features/dashboard/components/AdaptiveDashboard.js` | _(02)_ | _(02)_ | _(02)_ | `App.tsx` index + path `dashboard` |
| `workspace` | Meu Espaço | `/app/workspace` | `src/features/workspace/components/WorkspaceHome.js` | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |
| `daily-plan` | Plano Diário | `/app/daily-plan` | `src/features/commercial-intelligence/components/DailyPlanHub.js` | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |
| `analytics` | Analytics | `/app/analytics` | `src/features/analytics/components/Analytics.js` | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |
| `winloss` | Win/Loss | `/app/winloss` | `src/features/analytics/components/WinLossAnalysis.js` | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |
| `reports` | Relatórios Avançados | `/app/reports` | `src/features/intelligence/components/ReportsHub.js` | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |

### Pilar CRM / Hub Comercial

| Tab ID | Rótulo | Rota | Feature / componente | Propósito (02) | Status (02) | Melhorias (02) | Evidência |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `crm` | Pipeline CRM | `/app/crm` | `src/components/CrmBoard.js` | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |
| `crm360` | Gestão de Negócios | `/app/crm360` | `src/features/crm360/components/CrmOverview.js` | _(02)_ | _(02)_ | _(02)_ | `App.tsx`; handoff onda-4 resolvido |
| `propostas` | Propostas | `/app/propostas` | `src/features/crm360/components/PropostasList.js` | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |
| `companies` | Empresas | `/app/companies` | `src/features/companies/components/CompanyList.js` | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |
| `contacts` | Decisores | `/app/contacts` | `src/features/contacts/components/ContactList.js` | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |
| `activities` | Tarefas & Atividades | `/app/activities` | `src/features/activities/components/ActivityList.js` | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |
| `calendar` | Calendário | `/app/calendar` | `src/features/calendar/components/Calendar.js` | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |
| `mesa-tratamento` | Mesa de Tratamento | `/app/mesa-tratamento` | `src/features/mesa-tratamento/components/MesaTratamento.js` | _(02)_ | _(02)_ | _(02)_ | `RequireRole` MESA_TRATAMENTO_ROLES |

### Prospecção / Inteligência de Mercado

| Tab ID | Rótulo | Rota | Feature / componente | Propósito (02) | Status (02) | Melhorias (02) | Evidência |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `prospect` | Prospecção | `/app/prospect` | `src/features/prospecting/components/ProspectingHub.js` | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |
| _(sub)_ | Prospecção Inteligente | `/app/prospect/inteligente` | `src/features/market-intelligence/components/ProspeccaoInteligenteHub.js` | _(02)_ | _(02)_ | _(02)_ | rota filha, sem TabType próprio |
| `market-intelligence` | Pesquisa de Mercado | `/app/market-intelligence` | `src/pages/Ldr.js` | _(02)_ | _(02)_ | _(02)_ | subrotas hub/accounts/deck |
| _(sub)_ | MI Hub | `/app/market-intelligence/hub` | `.../InteligenciaMercadoHub.js` | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |
| _(sub)_ | Account 360 | `/app/market-intelligence/accounts/:id` | `.../Account360.js` | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |
| _(sub)_ | Lead deck | `/app/market-intelligence/deck` | `.../LeadApprovalDeck.js` | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |
| `outbound` | Outbound AI | `/app/outbound/*` | `src/features/prospecting/outbound/App.js` | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |
| `cadence` | Cadências | `/app/cadence` | `src/features/cadence/components/CadenceHub.js` | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |
| `dialer` | Discador 3CX | `/app/dialer` | **mesmo** `CadenceHub` (lazy DialerFrontend) | _(02)_ | _(02)_ | _(02)_ | possível alias/placeholder — validar UX |
| `voice-hub` | Voice Hub | `/app/voice-hub` | `src/features/voice-hub/pages/VoiceStudio.js` | _(02)_ | _(02)_ | _(02)_ | **não editar** (12; PRs #686/#688) |

### Orquestração / Capacitação

| Tab ID | Rótulo | Rota | Feature / componente | Propósito (02) | Status (02) | Melhorias (02) | Evidência |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `playbooks` | Playbooks Comerciais | `/app/playbooks` | `src/features/sales-orchestration/components/PlaybooksHub.js` | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |
| `jornadas` | Jornadas Comerciais | `/app/jornadas` | `.../JornadasComerciaisHub.js` | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |
| `processos` | Processos de Vendas | `/app/processos` | `.../ProcessosVendasHub.js` | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |
| `roteiros` | Roteiros de Abordagem | `/app/roteiros` | `.../RoteirosHub.js` | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |
| `qualification_matrix` | Matriz de Qualificação | `/app/qualification_matrix` | `src/features/playbook/components/QualificationMatrixPage.js` | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |
| `objections_matrix` | Matriz de Objeções | `/app/objections_matrix` | `.../ObjectionsMatrixPage.js` | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |
| `roleplay` | Roleplay | `/app/roleplay` | `src/features/roleplay/components/RoleplayHub.js` | _(02)_ | _(02)_ | _(02)_ | rótulo antigo "Dojo" só em docs institucionais |
| `topic_training` | Academy | `/app/topic_training` | `src/features/intelligence/components/TopicTrainingAcademy.js` | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |
| `chatbook` | Chatbook | `/app/chatbook` | `src/features/chatbook/components/ChatbookHub.js` | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |
| `editor` | Editor de Documentos | `/app/editor` | `src/features/document-editor/components/Editor.js` | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |

### Previsibilidade

| Tab ID | Rótulo | Rota | Feature / componente | Propósito (02) | Status (02) | Melhorias (02) | Evidência |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `forecast` | Forecast | `/app/forecast` | `src/features/predictability/components/ForecastHub.js` | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |
| `metas` | Metas e Projeções | `/app/metas` | `.../MetasHub.js` | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |
| `pipeline_ponderado` | Pipeline Ponderado | `/app/pipeline_ponderado` | `.../PipelinePonderadoHub.js` | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |

### Copiloto / IA

| Tab ID | Rótulo | Rota | Feature / componente | Propósito (02) | Status (02) | Melhorias (02) | Evidência |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `intelligence` | Assistente de Vendas | `/app/intelligence` | `src/features/intelligence/components/IntelligenceHub.js` | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |
| _(sub)_ | Elite Agent NBA | `/app/intelligence/elite-agent` | `.../EliteCommercialAgentWorkspace.js` | _(02)_ | _(02)_ | _(02)_ | subtela |
| `copiloto_ia` | Copiloto IA | `/app/copiloto_ia` | **mesmo** `EliteCommercialAgentWorkspace` | _(02)_ | _(02)_ | _(02)_ | alias de rota |
| `commercial_intelligence` | Inteligência de Vendas | `/app/commercial_intelligence` | `src/features/commercial-intelligence/components/CommercialIntelligenceHub.js` | _(02)_ | _(02)_ | _(02)_ | `RequireRole` COMMERCIAL_INTELLIGENCE_ROLES |
| `knowledge` | Base de Conhecimento | `/app/knowledge` | `src/features/knowledge/components/Base.js` | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |
| `sdr-diagnostic` | Diagnóstico SDR | `/app/sdr-diagnostic` | `.../JoaoReisDiagnosticHub.js` | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |

### Automação & Admin

| Tab ID | Rótulo | Rota | Feature / componente | Propósito (02) | Status (02) | Melhorias (02) | Evidência |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `automations` | Automações | `/app/automations` | `src/features/automations/components/Automations.js` | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |
| `integrations` | Integrações | `/app/integrations` | `src/features/integrations/components/Integrations.js` | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |
| `bitrix` | Guia Prático Bitrix24 | `/app/bitrix` | `src/features/intelligence/components/BitrixGuideHub.js` | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |
| `notifications` | Notificações | `/app/notifications` | `src/features/notifications/components/Notifications.js` | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |
| `usage` | Consumo de IA | `/app/usage` | `src/features/billing/components/Billing.js` | _(02)_ | _(02)_ | _(02)_ | `RequireRole` ADMIN |
| `team` | Equipe | `/app/team` | `src/features/team/components/Team.js` | _(02)_ | _(02)_ | _(02)_ | `RequireRole` ADMIN |
| `module-access` | Acesso a Módulos | `/app/module-access` | `src/features/module-access/components/ModuleAccessAdmin.js` | _(02)_ | _(02)_ | _(02)_ | `RequireRole` |
| `settings` | Ajustes Globais | `/app/settings` | `src/features/settings/components/Settings.js` | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |

### Ajustes por pilar (placeholders)

| Tab ID | Rótulo | Rota | Feature / componente | Propósito (02) | Status (02) | Melhorias (02) | Evidência |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `settings_hub` | Ajustes do Hub | `/app/settings_hub` | `PillarSettingsPlaceholder` | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |
| `settings_market` | Ajustes de Mercado | `/app/settings_market` | idem | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |
| `settings_sales` | Ajustes de Orquestração | `/app/settings_sales` | idem | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |
| `settings_performance` | Ajustes de Performance | `/app/settings_performance` | idem | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |
| `settings_predictability` | Ajustes de Previsibilidade | `/app/settings_predictability` | idem | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |
| `settings_ai` | Ajustes de IA | `/app/settings_ai` | idem | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |
| `settings_automation` | Ajustes de Automação | `/app/settings_automation` | idem | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |
| `settings_engagement` | Ajustes de Engajamento | `/app/settings_engagement` | idem | _(02)_ | _(02)_ | _(02)_ | `App.tsx` |

---

## Rotas top-level (fora de `/app/*`)

| Path | Componente | Notas |
| --- | --- | --- |
| `/` | `Landing360` | marketing |
| `/welcome` | `WelcomeScreen` | |
| `/login` | `LoginScreen` | |
| `/reset-password` | `ResetPasswordScreen` | |
| `/privacy` `/terms` | pages | |
| `/book/:slug` | `PublicBookingPage` | booking público |
| `/social-selling` | `SocialSellingHub` | fora do CRM; `RequireModuleAccess` |
| `/setup` | `SetupWizard` | onboarding |
| `/landing-new` | `LandingInnovative` (voice-hub) | |
| `/design-lab/*` | DesignLab | lab interno |
| `/hub` | redirect → `/app` | |

---

## Achados estruturais (Cartógrafo) — prioridade de revisão

1. **`dialer` → `CadenceHub`** — mesmo componente de `cadence`; risco de UX/duplicação. Validar com 02 + 12.
2. **`copiloto_ia` alias de Elite Agent** — não é hub conversacional separado; alinhar rótulo vs expectativa PLAN-V4.
3. **`market-intelligence` → `Ldr`** na raiz da tab — subrotas hub/accounts/deck; documentar jornada.
4. **Dois mapas de navegação** — jornada Captar→Analisar (`mapa-de-navegacao.md`) vs 8 pilares (`tabMeta`) vs 3 pilares (PLAN-V4). Drift documental.
5. **Placeholders `settings_*`** — 8 rotas com `PillarSettingsPlaceholder`; provavelmente parciais.
6. **Não tocar em código** neste PR: só este doc + run. voice-hub / prisma / ui / App / Sidebar fora de escopo.

## Contagem

- TabTypes em `tabMeta.ts`: **56**
- Rotas `/app/*` mapeadas acima (incluindo subrotas MI/prospect/elite): **~55+ paths**
- Placeholders settings_*: **8**

## Próximo passo (02)

Preencher colunas Propósito / Status / Melhorias; opcional `docs/product/modules/<slug>.md` por módulo P0.
