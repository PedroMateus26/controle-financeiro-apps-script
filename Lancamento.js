function mostrarPrompt() {
  const ui = SpreadsheetApp.getUi();
  const res = ui.prompt('💸 Lançar Gasto', 'Ex: água 60,30 | R$ 60,30 água', ui.ButtonSet.OK_CANCEL);

  if (res.getSelectedButton() !== ui.Button.OK) return;

  const { item, valor } = parseEntrada(res.getResponseText());

  if (!item) {
    ui.alert("Digite um item válido! Ex: água 60,30");
    return;
  }

  if (valor === null || isNaN(valor)) {
    ui.alert("Valor inválido! Ex: 60,30");
    return;
  }

  aplicarGasto(item, valor);
}

function normalizarTexto(texto) {
  return texto
    .toUpperCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // remove acentos
    .replace(/[^A-Z0-9\s]/g, " ")    // remove símbolos
    .replace(/\s+/g, " ")
    .trim();
}

// Extrai valor (aceita 60,30 | 60.30 | R$ 60,30 | $60.30 etc.)
function extrairValor(texto) {
  const match = texto.match(/-?\d+(?:[.,]\d+)?/);

  if (!match) return null;

  let num = match[0];

  if (num.includes(",") && num.includes(".")) {
    num = num.replace(/\./g, "").replace(",", ".");
  } else {
    num = num.replace(",", ".");
  }

  return parseFloat(num);
}

// Remove o número encontrado do texto para sobrar só o item
function removerValorDoTexto(texto) {
  return texto.replace(/-?\d{1,3}(?:[.\s]\d{3})*(?:[.,]\d+)?|-?\d+(?:[.,]\d+)?/, " ");
}

// Junta tudo: pega valor e item em qualquer ordem
function parseEntrada(textoOriginal) {
  const valor = extrairValor(textoOriginal);
  const textoSemValor = removerValorDoTexto(textoOriginal);
  const item = normalizarTexto(textoSemValor);

  return { item, valor };
}

function aplicarGasto(item, valor) {
  const ui = SpreadsheetApp.getUi();

  if (!item || item.trim() === "") {
    ui.alert("Digite um item válido!");
    return;
  }

  const aba = getAba();
  const itemNormalizado = normalizarTexto(item);

  // 💰 SALÁRIO LÍQUIDO
  if (itemNormalizado.includes("SALARIO")) {
    const celSalario = aba.getRange("B1");

    const atual = Number(celSalario.getValue()) || 0;
    celSalario.setValue(atual + Number(valor));

    SpreadsheetApp.flush();

    aplicarCorSaldoFinal(aba);
    salvarHistorico("SALARIO", valor);

    return;
  }

  const ultimaLinha = aba.getLastRow();

  const dados = aba
    .getRange(4, 1, ultimaLinha - 3, 3)
    .getValues();

  let melhorLinha = null;
  let melhorScore = 0;

  for (let i = 0; i < dados.length; i++) {
    const nomeLinha = dados[i][0];
    const limite = dados[i][1];

    if (!nomeLinha) continue;

    const nomeNormalizado = normalizarTexto(nomeLinha);

    // ignora categorias e totais
    if (nomeNormalizado.includes("TOTAL")) continue;

    // só considera item real se tiver limite numérico
    if (typeof limite !== "number") continue;

    const palavras = itemNormalizado.split(" ");
    let score = 0;

    palavras.forEach(palavra => {
      if (palavra && nomeNormalizado.includes(palavra)) {
        score++;
      }
    });

    if (score > melhorScore) {
      melhorScore = score;
      melhorLinha = i + 4;
    }
  }

  if (!melhorLinha || melhorScore === 0) {
    ui.alert("Item não encontrado!");
    return;
  }

  const cel = aba.getRange(melhorLinha, 3);

  const atual = Number(cel.getValue()) || 0;
  cel.setValue(atual + Number(valor));

  SpreadsheetApp.flush();

  aplicarCoresGastoReal(aba);
  aplicarCorSaldoFinal(aba);

  salvarHistorico(item, valor);
}