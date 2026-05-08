function criarCabecalho(aba) {

  const sistema = getOuCriarAbaSistema();

  const salario =
    sistema.getRange("B1").getValue() || 0;

  aba.getRange("A1:B1")
    .setValues([["SALÁRIO LÍQUIDO:", salario]])
    .setBackground("white")
    .setFontWeight("bold");

  aba.getRange("A2:B2")
    .setValues([["SALDO FINAL (SOBRA):", ""]])
    .setFontWeight("bold");
}

function montarEstrutura() {
  const dados = getCategorias();

  const estrutura = [
    ["ITEM / CATEGORIA", "LIMITE ESTIMADO", "GASTO REAL", "SALDO DISP.", "% USO"]
  ];

  dados.forEach(secao => {
    // título da seção
    estrutura.push([`${secao.emoji} ${secao.nome}`, "", "", "", ""]);

    // itens
    secao.itens.forEach(item => {
      estrutura.push([item.nome, item.limite, 0, "", ""]);
    });

    // total da seção
    estrutura.push([`TOTAL ${secao.nome}`, "", "", "", ""]);
  });

  // total geral
  estrutura.push(["📊 TOTAL GERAL", "", "", "", ""]);

  return estrutura;
}

function renderizarTabela(aba, estrutura) {
  aba.getRange(3, 1, estrutura.length, 5).setValues(estrutura);
}

function aplicarLogicaTabela(aba, estrutura) {

  const inicio = 3;

  let inicioBloco = null;

  estrutura.forEach((linha, index) => {

    const row = inicio + index;

    const nome = linha[0];

    if (index === 0) {

      aba.getRange(row, 1, 1, 5)
        .setBackground("#202124")
        .setFontColor("white")
        .setFontWeight("bold");

      return;
    }

    // categoria
    const ehCategoria =
      nome &&
      !nome.includes("TOTAL") &&
      linha[1] === "" &&
      linha[2] === "";

    // total
    const ehTotal =
      nome.includes("TOTAL") &&
      !nome.includes("GERAL");

    // item real
    const ehItem =
      !ehCategoria &&
      !ehTotal &&
      !nome.includes("TOTAL GERAL");

    // =========================
    // CATEGORIA
    // =========================
    if (ehCategoria) {

      inicioBloco = row + 1;

      aba.getRange(row, 1, 1, 5)
        .setFontWeight("bold");
    }

    // =========================
    // TOTAL
    // =========================
    if (ehTotal) {

      const fimBloco = row - 1;

      aba.getRange(row, 2)
        .setFormula(`=SUM(B${inicioBloco}:B${fimBloco})`);

      aba.getRange(row, 3)
        .setFormula(`=SUM(C${inicioBloco}:C${fimBloco})`);

      aba.getRange(row, 4)
        .setFormula(`=B${row}-C${row}`);

      aba.getRange(row, 5)
        .setFormula(`=IFERROR(C${row}/B${row})`);

      aba.getRange(row, 1, 1, 5)
        .setFontWeight("bold")
        .setBackground("#f3f3f3")
        .setBorder(
          null,
          null,
          true,
          null,
          null,
          null,
          "black",
          SpreadsheetApp.BorderStyle.SOLID_MEDIUM
        );
    }

    // =========================
    // TOTAL GERAL
    // =========================
    if (nome.includes("TOTAL GERAL")) {

      const linhasTotais = [];

      estrutura.forEach((l, i) => {

        if (
          l[0].includes("TOTAL") &&
          !l[0].includes("GERAL")
        ) {
          linhasTotais.push(inicio + i);
        }
      });

      const formulaB =
        linhasTotais.map(l => `B${l}`).join("+");

      const formulaC =
        linhasTotais.map(l => `C${l}`).join("+");

      aba.getRange(row, 2)
        .setFormula(`=${formulaB}`);

      aba.getRange(row, 3)
        .setFormula(`=${formulaC}`);

      aba.getRange(row, 4)
        .setFormula(`=B${row}-C${row}`);

      aba.getRange("B2")
        .setFormula(`=B1-C${row}`);

      aba.getRange(row, 1, 1, 5)
        .setFontWeight("bold")
        .setBackground("white")
        .setBorder(
          true,
          true,
          true,
          true,
          null,
          null,
          "black",
          SpreadsheetApp.BorderStyle.SOLID_MEDIUM
        );
    }

    // =========================
    // ITEM REAL
    // =========================
    if (ehItem) {

      aba.getRange(row, 4)
        .setFormula(`=B${row}-C${row}`);

      aba.getRange(row, 5)
        .clearContent();
    }
  });
}