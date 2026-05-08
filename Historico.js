function getOuCriarAbaHistorico() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let aba = ss.getSheetByName("HISTÓRICO");

  if (!aba) {
    aba = ss.insertSheet("HISTÓRICO");

    aba.appendRow(["Data", "Mês", "Item", "Valor", "Categoria"]);
  }

  return aba;
}

function salvarHistorico(item, valor) {
  const aba = getOuCriarAbaHistorico();

  const agora = new Date();

  const mes = Utilities.formatDate(
    agora,
    Session.getScriptTimeZone(),
    "yyyy-MM"
  );

  const categoria = identificarCategoria(item);

  aba.appendRow([agora, mes, item, valor, categoria]);
}

function identificarCategoria(item) {
  item = item.toUpperCase();

  if (item.includes("INTERNET") || item.includes("ÁGUA") || item.includes("LUZ") || item.includes("ALIMENTAÇÃO")) {
    return "RESIDENCIAL";
  }

  if (item.includes("FACULDADE") || item.includes("CURSO")) {
    return "EDUCAÇÃO";
  }

  if (item.includes("PERSONAL")) {
    return "SAÚDE";
  }

  if (item.includes("CARTÃO") || item.includes("SEGURO") || item.includes("CONSIGNADO") || item.includes("PIC")) {
    return "BANCÁRIO";
  }

  return "OUTROS";
}
