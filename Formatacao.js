function aplicarFormatacao(aba, estrutura) {
  aba.getRange(4, 2, estrutura.length, 3).setNumberFormat("R$ #,##0.00");
  aba.getRange(4, 5, estrutura.length, 1).setNumberFormat("0%");

  aba.setColumnWidth(1, 250);
  aba.setColumnWidth(2, 130);
  aba.setColumnWidth(3, 130);
  aba.setColumnWidth(4, 130);
  aba.setColumnWidth(5, 80);

  aba.getRange("B3:E50").setHorizontalAlignment("center");
}

function aplicarCoresGastoReal(aba) {
  const ultimaLinha = aba.getLastRow();
  const range = aba.getRange(4, 3, ultimaLinha - 3, 1); // coluna C

  const valores = range.getValues();
  const limites = aba.getRange(4, 2, ultimaLinha - 3, 1).getValues();

  const cores = [];

  for (let i = 0; i < valores.length; i++) {
    let gasto = parseFloat(valores[i][0]);
    let limite = parseFloat(limites[i][0]);

    let cor = "white";

    if (!isNaN(limite) && limite > 0 && !isNaN(gasto)) {
      if (gasto > limite) {
        cor = "#f4c7c3"; // vermelho
      } else if (gasto === limite) {
        cor = "#fff2cc"; // amarelo
      } else {
        cor = "#d9ead3"; // verde
      }
    }

    cores.push([cor]);
  }

  // 🔥 aplica tudo de uma vez (muito mais rápido)
  range.setBackgrounds(cores);
}

function aplicarCorSaldoFinal(aba) {

  SpreadsheetApp.flush(); // força atualização das fórmulas

  const cel = aba.getRange("B2");
  const valor = Number(cel.getValue());

  let cor = "white";

  if (valor < 0) {
    cor = "#f4c7c3"; // vermelho
  } else if (valor <= 1000) {
    cor = "#fff2cc"; // amarelo
  } else {
    cor = "#d9ead3"; // verde
  }

  cel.setBackground(cor);
}