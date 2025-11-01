export default class Calculadora {
  somar(a, b) { return a + b; }
  subtrair(a, b) { return a - b; }
  multiplicar(a, b) { return a * b; }
  dividir(a, b) { return b === 0 ? "Erro: divisão por zero" : a / b; }
}
