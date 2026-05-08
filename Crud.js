function adicionarItem() {

  const ui = SpreadsheetApp.getUi();

  const categoria = ui.prompt(
    "Nova Categoria",
    "Digite a categoria:",
    ui.ButtonSet.OK_CANCEL
  );

  if (categoria.getSelectedButton() !== ui.Button.OK) return;

  const item = ui.prompt(
    "Novo Item",
    "Digite o nome do item:",
    ui.ButtonSet.OK_CANCEL
  );

  if (item.getSelectedButton() !== ui.Button.OK) return;

  const limite = ui.prompt(
    "Limite",
    "Digite o limite:",
    ui.ButtonSet.OK_CANCEL
  );

  if (limite.getSelectedButton() !== ui.Button.OK) return;

  const nomeCategoria = categoria.getResponseText().trim();
  const nomeItem = item.getResponseText().trim();

  const valorLimite = parseFloat(
    limite.getResponseText().replace(",", ".")
  );

  if (!nomeCategoria || !nomeItem || isNaN(valorLimite)) {

    ui.alert("Dados inválidos!");

    return;
  }

  const abaConfig = getOuCriarAbaConfig();

  abaConfig.appendRow([
    nomeCategoria.toUpperCase(),
    nomeItem,
    valorLimite
  ]);

  // recria planilha
  criarPlanilhaHierarquica();

  ui.alert("Item adicionado com sucesso!");
}

function editarItem() {

  const ui = SpreadsheetApp.getUi();

  const respostaItem = ui.prompt(
    "Editar Item",
    "Digite o nome do item:",
    ui.ButtonSet.OK_CANCEL
  );

  if (respostaItem.getSelectedButton() !== ui.Button.OK) return;

  const itemBusca = normalizarTexto(
    respostaItem.getResponseText()
  );

  // 💰 edição salário líquido
if (
  itemBusca.includes("SALARIO")
) {

  const respostaSalario = ui.prompt(
    "Novo Salário",
    "Digite o novo salário líquido:",
    ui.ButtonSet.OK_CANCEL
  );

  if (
    respostaSalario.getSelectedButton()
    !== ui.Button.OK
  ) return;

  const novoSalario = parseFloat(
    respostaSalario
      .getResponseText()
      .replace(",", ".")
  );

  if (isNaN(novoSalario)) {

    ui.alert("Valor inválido!");

    return;
  }

  const aba = getAba();

  aba.getRange("B1")
    .setValue(novoSalario);

  SpreadsheetApp.flush();

  salvarSalarioSistema(novoSalario);

  aplicarCorSaldoFinal(aba);

  ui.alert("Salário atualizado!");

  return;
}

  if (!itemBusca || itemBusca.trim() === "") {

  ui.alert("Digite um item válido!");

  return;
}

  const abaConfig = getOuCriarAbaConfig();

  const dados = abaConfig.getDataRange().getValues();

  let linhaEncontrada = null;

  for (let i = 1; i < dados.length; i++) {

    const nomeItem = dados[i][1];

    if (!nomeItem) continue;

    const nomeNormalizado =
      normalizarTexto(nomeItem);

    // match parcial inteligente
    if (
      nomeNormalizado.includes(itemBusca) ||
      itemBusca.includes(nomeNormalizado)
    ) {

      linhaEncontrada = i + 1;
      break;
    }
  }

  if (!linhaEncontrada) {

    ui.alert("Item não encontrado!");

    return;
  }

  const respostaLimite = ui.prompt(
    "Novo Limite",
    "Digite o novo limite:",
    ui.ButtonSet.OK_CANCEL
  );

  if (respostaLimite.getSelectedButton() !== ui.Button.OK) return;

  const novoLimite = parseFloat(
    respostaLimite.getResponseText()
      .replace(",", ".")
  );

  if (isNaN(novoLimite)) {

    ui.alert("Limite inválido!");

    return;
  }

  abaConfig
    .getRange(linhaEncontrada, 3)
    .setValue(novoLimite);

  criarPlanilhaHierarquica();

  ui.alert("Item atualizado com sucesso!");
}
function removerItem() {

  const ui = SpreadsheetApp.getUi();

  const resposta = ui.prompt(
    "Remover Item",
    "Digite o nome do item:",
    ui.ButtonSet.OK_CANCEL
  );

  if (resposta.getSelectedButton() !== ui.Button.OK) return;

  const itemBusca = normalizarTexto(
    resposta.getResponseText()
  );

  if (!itemBusca || itemBusca.trim() === "") {

  ui.alert("Digite um item válido!");

  return;
}

  if (!itemBusca) {

    ui.alert("Digite um item válido!");

    return;
  }

  const abaConfig = getOuCriarAbaConfig();

  const dados = abaConfig.getDataRange().getValues();

  let linhaEncontrada = null;

  for (let i = 1; i < dados.length; i++) {

    const nomeItem = dados[i][1];

    if (!nomeItem) continue;

    const nomeNormalizado =
      normalizarTexto(nomeItem);

    // match parcial
    if (
      nomeNormalizado.includes(itemBusca) ||
      itemBusca.includes(nomeNormalizado)
    ) {

      linhaEncontrada = i + 1;
      break;
    }
  }

  if (!linhaEncontrada) {

    ui.alert("Item não encontrado!");

    return;
  }

  const nomeRemovido = abaConfig
    .getRange(linhaEncontrada, 2)
    .getValue();

  const confirmar = ui.alert(
    "Confirmação",
    `Deseja remover "${nomeRemovido}"?`,
    ui.ButtonSet.YES_NO
  );

  if (confirmar !== ui.Button.YES) return;

  abaConfig.deleteRow(linhaEncontrada);

  criarPlanilhaHierarquica();

  ui.alert("Item removido com sucesso!");
}