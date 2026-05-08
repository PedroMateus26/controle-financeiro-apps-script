function criarPlanilhaHierarquica() {
  const aba = getAba();

  limpar(aba);
  criarCabecalho(aba);

  const estrutura = montarEstrutura();

  renderizarTabela(aba, estrutura);
  getOuCriarAbaConfig();
  aplicarLogicaTabela(aba, estrutura);
  aplicarFormatacao(aba, estrutura);
  aplicarCoresGastoReal(aba, estrutura);
  aplicarCorSaldoFinal(aba);
}

function onOpen() {

  const ui = SpreadsheetApp.getUi();

  // =========================
  // MENU PRINCIPAL
  // =========================
  ui.createMenu('🪙 CONTROLE FINANCEIRO')

    .addItem(
      '🚀 GERAR ESTRUTURA COMPLETA',
      'criarPlanilhaHierarquica'
    )

    .addSeparator()

    .addItem(
      '💾 Salvar Mês',
      'salvarSnapshot'
    )

    .addItem(
      '📂 Carregar Snapshot',
      'carregarSnapshot'
    )

    .addSeparator()

    .addItem(
      '💸 LANÇAR GASTO',
      'mostrarPrompt'
    )

    .addSeparator()

    .addItem(
      '📊 Gerar Dashboard',
      'gerarDashboard'
    )

    .addToUi();

  // =========================
  // MENU CONFIG
  // =========================
  ui.createMenu('⚙️ CONFIGURAÇÕES')

    .addItem(
      '➕ ADICIONAR ITEM',
      'adicionarItem'
    )

    .addItem(
      '✏️ EDITAR ITEM',
      'editarItem'
    )

    .addItem(
      '🗑️ REMOVER ITEM',
      'removerItem'
    )

    .addToUi();
}

function onEdit(e) {
  const aba = e.source.getActiveSheet();

  if (e.range.getColumn() === 3) {
    aplicarCoresGastoReal(aba);
  }
}