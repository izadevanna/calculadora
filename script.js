const visor = document.getElementById('visor');

function adicionar(valor) {
  if (visor.value === '0' && valor !== '.') {
    visor.value = valor;
  } else {
    visor.value += valor;
  }
}

function limpar() {
  visor.value = '0';
}

function calcular() {
  try {
    const resultado = eval(visor.value);
    visor.value = resultado;
  } catch {
    visor.value = 'Erro';
  }
}