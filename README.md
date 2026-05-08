# 🪙 Controle Financeiro Inteligente — Google Sheets + Apps Script

Sistema financeiro pessoal construído com:

- Google Sheets
- Google Apps Script
- Dashboard analítico
- CRUD dinâmico
- Persistência mensal
- Histórico financeiro
- Automação de lançamentos
- Parsing inteligente de texto

---

# 🚀 Visão Geral

O projeto começou como uma planilha financeira simples e evoluiu para um mini sistema financeiro orientado a dados.

Hoje o sistema possui:

✅ CRUD completo de itens
✅ Estrutura dinâmica via configuração
✅ Dashboard analítico
✅ Persistência de snapshots
✅ Histórico mensal
✅ Parsing inteligente de lançamentos
✅ Regras automáticas de coloração
✅ Geração dinâmica da planilha
✅ Sistema modularizado

---

# 📊 Funcionalidades

## 💸 Lançamento Inteligente

Aceita entradas flexíveis como:

```text
agua 60
R$ 60,30 água
paguei internet 100
cartao 500
salario 7000
```

O sistema:

- remove acentos
- normaliza texto
- identifica valores
- encontra itens parecidos
- lança automaticamente

---

# 📊 Dashboard Financeiro

Dashboard automático contendo:

- salário líquido
- gasto total
- sobra financeira
- percentual comprometido
- gráfico de categorias
- evolução mensal

---

# ⚙️ CRUD Dinâmico

Menu de configurações:

- ➕ adicionar item
- ✏️ editar item
- 🗑️ remover item

Tudo atualizado automaticamente na estrutura da planilha.

---

# 💾 Persistência

O sistema salva:

- snapshots mensais
- histórico financeiro
- salário persistido
- evolução temporal

Permite:

- salvar meses
- carregar meses antigos
- restaurar estados completos

---

# 🧠 Arquitetura

## Estrutura Modular

```text
Main.gs
Crud.gs
Dashboard.gs
Config.gs
Persistencia.gs
Lancamento.gs
Planilha.gs
Triggers.gs
Formatacao.gs
```

---

# 📂 Estrutura das Abas

| Aba | Responsabilidade |
|---|---|
| Página principal | Controle financeiro |
| CONFIG | Estrutura dinâmica |
| CONFIG_SISTEMA | Configuração global |
| HISTÓRICO | Histórico de lançamentos |
| HISTORICO_DADOS | Snapshots mensais |
| DASHBOARD | Analytics |

---

# 🚀 Como Executar o Projeto

O projeto pode ser executado de duas formas:

1. Manualmente pelo Google Apps Script
2. Profissionalmente usando VSCode + CLASP

---

# 🥇 Opção 1 — Execução Manual

# 1️⃣ Criar Nova Planilha

Abra:

```text
https://sheets.google.com
```

Crie uma nova planilha.

---

# 2️⃣ Abrir Apps Script

Na planilha:

```text
Extensões → Apps Script
```

---

# 3️⃣ Criar Arquivos .gs

Crie os arquivos:

```text
Main.gs
Crud.gs
Dashboard.gs
Config.gs
Persistencia.gs
Lancamento.gs
Planilha.gs
Triggers.gs
Formatacao.gs
```

---

# 4️⃣ Copiar o Código

Copie o conteúdo correspondente para cada arquivo.

---

# 5️⃣ Executar o Sistema

Execute manualmente:

```javascript
criarPlanilhaHierarquica()
```

Na primeira execução o Google solicitará permissões.

Aceite as permissões.

---

# 6️⃣ Atualizar a Planilha

Atualize a página do Google Sheets.

O menu aparecerá:

```text
🪙 CONTROLE FINANCEIRO
⚙️ CONFIGURAÇÕES
```

---

# 🥇 Opção 2 — VSCode + GitHub + CLASP (Recomendado)

Essa é a forma profissional de desenvolver o projeto.

Permite:

✅ editar tudo no VSCode
✅ usar GitHub normalmente
✅ versionamento real
✅ push automático para Apps Script
✅ workflow profissional

---

# 1️⃣ Instalar Node.js

Baixe:

```text
https://nodejs.org
```

Instale a versão LTS.

---

# 2️⃣ Instalar CLASP

No terminal:

```bash
npm install -g @google/clasp
```

Teste:

```bash
clasp -v
```

---

# 3️⃣ Login Google

No terminal:

```bash
clasp login
```

Faça login na mesma conta da planilha.

---

# 4️⃣ Clonar o Repositório

```bash
git clone URL_DO_REPOSITORIO
```

Abra a pasta no VSCode.

---

# 5️⃣ Criar Nova Planilha

Crie uma nova planilha Google.

Depois:

```text
Extensões → Apps Script
```

---

# 6️⃣ Copiar Script ID

No Apps Script:

```text
Configurações do Projeto → Script ID
```

---

# 7️⃣ Conectar CLASP ao Projeto

No terminal:

```bash
clasp clone SEU_SCRIPT_ID
```

Exemplo:

```bash
clasp clone 1AbCdEfGhIjKlMnOpQrStUvWxYz
```

---

# 8️⃣ Enviar Arquivos para Apps Script

No terminal:

```bash
clasp push
```

Todos os arquivos `.gs` serão enviados automaticamente.

---

# 9️⃣ Executar o Sistema

No Apps Script execute:

```javascript
criarPlanilhaHierarquica()
```

Depois atualize a planilha.

---

# 🔄 Workflow Diário

## Enviar alterações para Apps Script

```bash
clasp push
```

---

## Baixar alterações do Apps Script

```bash
clasp pull
```

---

## Salvar alterações no GitHub

```bash
git add .
git commit -m "nova feature"
git push
```

---

# 🎯 Como Usar

## 💸 Lançar Gasto

Menu:

```text
🪙 CONTROLE FINANCEIRO → 💸 LANÇAR GASTO
```

Exemplos:

```text
agua 60
ifood 90
cartao 300
salario 5000
```

---

# 💾 Salvar Snapshot

Menu:

```text
🪙 CONTROLE FINANCEIRO → 💾 Salvar Mês
```

---

# 📂 Carregar Snapshot

Menu:

```text
🪙 CONTROLE FINANCEIRO → 📂 Carregar Snapshot
```

---

# 📊 Gerar Dashboard

Menu:

```text
🪙 CONTROLE FINANCEIRO → 📊 Gerar Dashboard
```

---

# ⚙️ Adicionar Itens

Menu:

```text
⚙️ CONFIGURAÇÕES → ➕ ADICIONAR ITEM
```

---

# ⚙️ Editar Itens

Menu:

```text
⚙️ CONFIGURAÇÕES → ✏️ EDITAR ITEM
```

---

# ⚙️ Remover Itens

Menu:

```text
⚙️ CONFIGURAÇÕES → 🗑️ REMOVER ITEM
```

---

# 🔄 Sistema Reativo

O sistema atualiza automaticamente:

- cores
- saldo
- percentuais
- totais

inclusive quando valores são alterados manualmente.

---

# 🎨 Regras Visuais

## Coluna Gasto Real

| Situação | Cor |
|---|---|
| abaixo do limite | verde |
| igual ao limite | amarelo |
| acima do limite | vermelho |

---

# 🎯 Tecnologias Utilizadas

- Google Apps Script
- Google Sheets
- JavaScript
- Charts API
- SpreadsheetApp API

---

# 🚀 Roadmap Futuro

## 🤖 IA

- categorização automática
- insights financeiros
- previsões
- NLP avançado

---

## 📥 Integrações

- CSV Nubank
- OFX
- extratos bancários

---

## 🌐 Interface

- Sidebar HTML
- Web App
- Mobile

---

# 🧠 Conceitos Praticados

O projeto utiliza diversos conceitos reais de engenharia de software:

- modularização
- CRUD
- persistência
- arquitetura orientada a dados
- analytics
- parsing de texto
- automação
- triggers
- desacoplamento
- dashboards

---

# 📄 Licença

Projeto open-source para estudos e evolução pessoal.

