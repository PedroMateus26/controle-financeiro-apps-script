function getAbaHistoricoDados() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  let aba = ss.getSheetByName("HISTORICO_DADOS");

  if (!aba) {
    aba = ss.insertSheet("HISTORICO_DADOS");

    aba.appendRow([
      "MES",
      "ITEM",
      "LIMITE",
      "GASTO"
    ]);
  }

  return aba;
}

function salvarSnapshotMensal() {

  const ui = SpreadsheetApp.getUi();

  const resposta = ui.prompt(
    "💾 Salvar Mês",
    "Ex: ABRIL_2026",
    ui.ButtonSet.OK_CANCEL
  );

  if (resposta.getSelectedButton() !== ui.Button.OK) return;

  const mes = resposta.getResponseText().trim().toUpperCase();

  if (!mes) {
    ui.alert("Digite um mês válido!");
    return;
  }

  const aba = getAba();
  const historico = getAbaHistoricoDados();

  const ultimaLinha = aba.getLastRow();

  const dados = aba.getRange(4, 1, ultimaLinha - 3, 3).getValues();
  const salarioLiquido = aba.getRange("B1").getValue();
  const saldoFinal = aba.getRange("B2").getValue();

  // remove snapshot antigo do mesmo mês
  const dadosHistorico = historico.getDataRange().getValues();

  for (let i = dadosHistorico.length - 1; i >= 1; i--) {
    if (dadosHistorico[i][0] === mes) {
      historico.deleteRow(i + 1);
    }
  }
  // 💰 metadados do mês
  historico.appendRow([
    mes,
    "SALARIO_LIQUIDO",
    salarioLiquido,
    ""
  ]);

  historico.appendRow([
    mes,
    "SALDO_FINAL",
    saldoFinal,
    ""
  ]);
  // salva snapshot novo
  dados.forEach(linha => {

    const item = linha[0];
    const limite = linha[1];
    const gasto = linha[2];

    if (!item) return;

    historico.appendRow([
      mes,
      item,
      limite,
      gasto
    ]);
  });
  // 🔥 linha separadora visual
historico.appendRow([
  "----------",
  "FINAL HISTÓRICO DO MÊS",
  mes,
  "----------",
  "----------"
]);

const linhaSeparador = historico.getLastRow();

historico.getRange(linhaSeparador, 1, 1, 4)
  .setBackground("#202124")
  .setFontColor("white")
  .setFontWeight("bold");
  ui.alert(`Snapshot ${mes} salvo com sucesso!`);
}

function listarSnapshots() {

  const historico = getAbaHistoricoDados();

  const dados = historico.getDataRange().getValues();

  const snapshots = new Set();

  for (let i = 1; i < dados.length; i++) {

    const mes = dados[i][0];

    if (
      mes &&
      mes !== "SNAPSHOT"
    ) {
      snapshots.add(mes);
    }
  }

  return [...snapshots];
}

function escolherSnapshot() {

  const ui = SpreadsheetApp.getUi();

  const snapshots = listarSnapshots();

  if (snapshots.length === 0) {
    ui.alert("Nenhum snapshot encontrado!");
    return null;
  }

  const lista = snapshots.join("\n");

  const resposta = ui.prompt(
    "📂 Carregar Snapshot",
    `Snapshots disponíveis:\n\n${lista}\n\nDigite exatamente o nome do snapshot:`,
    ui.ButtonSet.OK_CANCEL
  );

  if (resposta.getSelectedButton() !== ui.Button.OK) {
    return null;
  }

  const snapshotEscolhido = resposta
    .getResponseText()
    .trim()
    .toUpperCase();

  if (!snapshots.includes(snapshotEscolhido)) {
    ui.alert("Snapshot não encontrado!");
    return null;
  }

  return snapshotEscolhido;
}

function carregarSnapshot() {

  const ui = SpreadsheetApp.getUi();

  const snapshot = escolherSnapshot();

  if (!snapshot) return;

  const historico = getAbaHistoricoDados();
  const dados = historico.getDataRange().getValues();

  const aba = getAba();

  // mapa dos itens atuais da planilha
  const ultimaLinha = aba.getLastRow();
  const itensPlanilha = aba.getRange(4, 1, ultimaLinha - 3, 1).getValues();

  const mapaLinhas = {};

  for (let i = 0; i < itensPlanilha.length; i++) {

    const nome = itensPlanilha[i][0];

    if (nome) {
      mapaLinhas[nome] = i + 4;
    }
  }

  // limpa gastos atuais
  aba.getRange(4, 3, ultimaLinha - 3, 1).clearContent();

  // percorre histórico
  for (let i = 1; i < dados.length; i++) {

    const mes = dados[i][0];
    const item = dados[i][1];
    const limite = dados[i][2];
    const gasto = dados[i][3];

    if (mes !== snapshot) continue;

    // salário
    if (item === "SALARIO_LIQUIDO") {
      aba.getRange("B1").setValue(limite);
      continue;
    }

    // saldo final ignora
    if (item === "SALDO_FINAL") {
      continue;
    }

    // item normal
    const linha = mapaLinhas[item];

if (linha) {

  const nomeLinha = aba.getRange(linha, 1).getValue();

  // só escreve gasto em itens reais
  if (
    !nomeLinha.includes("TOTAL") &&
    !nomeLinha.includes("🏠") &&
    !nomeLinha.includes("🎓") &&
    !nomeLinha.includes("💪") &&
    !nomeLinha.includes("🏦") &&
    !nomeLinha.includes("📊")
  ) {

    aba.getRange(linha, 2).setValue(limite);
    aba.getRange(linha, 3).setValue(gasto);
  }
}
  }

const estrutura = montarEstrutura();

aplicarLogicaTabela(aba, estrutura);
aplicarCoresGastoReal(aba);
aplicarCorSaldoFinal(aba);


  ui.alert(`Snapshot ${snapshot} carregado com sucesso!`);
}