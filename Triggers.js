function onEdit(e) {

  const aba = e.source.getActiveSheet();

  // só reage na planilha principal
  if (aba.getName() !== "Página1") return;

  aplicarCorSaldoFinal(aba);

  aplicarCoresGastoReal(aba);
}