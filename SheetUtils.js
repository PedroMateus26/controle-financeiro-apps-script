function getAba() {
  return SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
}

function limpar(aba) {
  aba.clear();
}