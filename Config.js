function getOuCriarAbaConfig() {

  const ss = SpreadsheetApp.getActiveSpreadsheet();

  let aba = ss.getSheetByName("CONFIG");

  if (!aba) {

    aba = ss.insertSheet("CONFIG");

    aba.appendRow([
      "CATEGORIA",
      "ITEM",
      "LIMITE"
    ]);

    const dadosIniciais = [

      ["RESIDENCIAL", "Internet (Fixo)", 160],
      ["RESIDENCIAL", "Limpeza/Tia (Fixo)", 450],
      ["RESIDENCIAL", "Água (Variável)", 300],
      ["RESIDENCIAL", "Luz (Variável)", 300],
      ["RESIDENCIAL", "Alimentação", 1000],

      ["EDUCAÇÃO", "Faculdade Filho (Fixo)", 850],
      ["EDUCAÇÃO", "Cursos Filosofia (Fixo)", 250],

      ["SAÚDE E BEM-ESTAR", "Personal Trainer (Fixo)", 250],

      ["GASTOS BANCÁRIOS", "Consignado (Fixo)", 800],
      ["GASTOS BANCÁRIOS", "Seguro (Fixo)", 300],
      ["GASTOS BANCÁRIOS", "PIC Capitalização (Fixo)", 210],
      ["GASTOS BANCÁRIOS", "Cartão de Crédito", 800],
    ];

    aba.getRange(2, 1, dadosIniciais.length, 3)
      .setValues(dadosIniciais);
  }

  return aba;
}

function getCategorias() {

  const aba = getOuCriarAbaConfig();

  const dados = aba.getDataRange().getValues();

  const mapa = {};

  // começa da linha 2
  for (let i = 1; i < dados.length; i++) {

    const categoria = dados[i][0];
    const item = dados[i][1];
    const limite = dados[i][2];

    if (!categoria || !item) continue;

    // cria categoria se não existir
    if (!mapa[categoria]) {

      mapa[categoria] = {
        nome: categoria,
        emoji: getEmojiCategoria(categoria),
        itens: []
      };
    }

    mapa[categoria].itens.push({
      nome: item,
      limite: limite
    });
  }

  return Object.values(mapa);
}

function getEmojiCategoria(categoria) {

  categoria = categoria.toUpperCase();

  if (categoria.includes("RESIDENCIAL")) {
    return "🏠";
  }

  if (categoria.includes("EDUCA")) {
    return "🎓";
  }

  if (categoria.includes("SAÚDE")) {
    return "💪";
  }

  if (categoria.includes("BANC")) {
    return "🏦";
  }

  return "📁";
}

function getOuCriarAbaSistema() {

  const ss = SpreadsheetApp.getActiveSpreadsheet();

  let aba = ss.getSheetByName("CONFIG_SISTEMA");

  if (!aba) {

    aba = ss.insertSheet("CONFIG_SISTEMA");

    aba.getRange("A1").setValue("SALARIO");
    aba.getRange("B1").setValue(0);

    // opcional: esconder aba
    aba.hideSheet();
  }

  return aba;
}

function salvarSalarioSistema(valor) {
  const sistema = getOuCriarAbaSistema();
  sistema.getRange("B1").setValue(Number(valor));
}

function obterSalarioSistema() {
  const sistema = getOuCriarAbaSistema();
  return Number(sistema.getRange("B1").getValue()) || 0;
}