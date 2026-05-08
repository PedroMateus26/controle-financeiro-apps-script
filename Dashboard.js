function getOuCriarDashboard() {

  const ss = SpreadsheetApp.getActiveSpreadsheet();

  let aba = ss.getSheetByName("DASHBOARD");

  if (!aba) {
    aba = ss.insertSheet("DASHBOARD");
  }

  return aba;
}

function gerarDashboard() {

  const dashboard = getOuCriarDashboard();

  dashboard.clear();

  const aba = getAba();

  const salario = aba.getRange("B1").getValue();
  const sobra = aba.getRange("B2").getValue();

  const ultimaLinha = aba.getLastRow();

  const dados = aba.getRange(4, 1, ultimaLinha - 3, 5).getValues();

  let gastoTotal = 0;

  dados.forEach(linha => {

    const nome = linha[0];
    const gasto = linha[2];

    if (
      nome &&
      nome.includes("TOTAL") &&
      nome.includes("GERAL")
    ) {
      gastoTotal = gasto;
    }
  });

  const comprometimento =
    salario > 0
      ? gastoTotal / salario
      : 0;

  // título
  dashboard.getRange("A1:D1")
    .merge()
    .setValue("📊 DASHBOARD FINANCEIRO")
    .setFontSize(18)
    .setFontWeight("bold")
    .setBackground("#202124")
    .setFontColor("white");

  // labels
  dashboard.getRange("A3:A6").setValues([
    ["💰 Salário"],
    ["💸 Gasto Total"],
    ["🏦 Sobra"],
    ["📈 % Comprometimento"]
  ]);

  // valores
  dashboard.getRange("B3:B6").setValues([
    [salario],
    [gastoTotal],
    [sobra],
    [comprometimento]
  ]);

  // formatos
  dashboard.getRange("B3:B5")
    .setNumberFormat("R$ #,##0.00");

  dashboard.getRange("B6")
    .setNumberFormat("0%");

  // estilo
  dashboard.getRange("A3:B6")
    .setFontWeight("bold")
    .setBorder(true, true, true, true, true, true);

  dashboard.setColumnWidth(1, 220);
  dashboard.setColumnWidth(2, 180);
  gerarGraficoCategorias(dashboard, aba);
  gerarGraficoEvolucaoMensal(dashboard);
  SpreadsheetApp.getUi()
    .alert("Dashboard gerado!");
}

function gerarGraficoCategorias(dashboard, aba) {

  const ultimaLinha = aba.getLastRow();

  const dados = aba.getRange(4, 1, ultimaLinha - 3, 5).getValues();

  const categorias = [];

  dados.forEach(linha => {

    const nome = linha[0];
    const gasto = linha[2];

    if (
      nome &&
      nome.includes("TOTAL") &&
      !nome.includes("GERAL")
    ) {

      let categoria = nome
        .replace("TOTAL ", "")
        .trim();

      categorias.push([
        categoria,
        gasto
      ]);
    }
  });

  // escreve tabela auxiliar
  dashboard.getRange("D3:E20").clear();

  dashboard.getRange(3, 4, categorias.length, 2)
    .setValues(categorias);

  // cria gráfico
  const grafico = dashboard.newChart()
    .setChartType(Charts.ChartType.PIE)
    .addRange(
      dashboard.getRange(3, 4, categorias.length, 2)
    )
    .setPosition(2, 7, 0, 0)
    .setOption("title", "Gastos por Categoria")
    .setOption("pieHole", 0.3)
    .build();

  dashboard.insertChart(grafico);
}

function gerarGraficoEvolucaoMensal(dashboard) {

  const historico = getAbaHistoricoDados();

  const dados = historico.getDataRange().getValues();

  const evolucao = [];

  for (let i = 1; i < dados.length; i++) {

    const mes = dados[i][0];
    const item = dados[i][1];
    const valor = dados[i][2];

    if (item === "SALDO_FINAL") {

      evolucao.push([
        mes,
        valor
      ]);
    }
  }

  // escreve tabela auxiliar
  dashboard.getRange("D25:E100").clear();

  dashboard.getRange(25, 4, evolucao.length, 2)
    .setValues(evolucao);

  // cria gráfico
  const grafico = dashboard.newChart()
    .setChartType(Charts.ChartType.LINE)
    .addRange(
      dashboard.getRange(25, 4, evolucao.length, 2)
    )
    .setPosition(20, 7, 0, 0)
    .setOption("title", "Evolução Mensal da Sobra")
    .setOption("curveType", "function")
    .setOption("legend", {
      position: "none"
    })
    .build();

  dashboard.insertChart(grafico);
}