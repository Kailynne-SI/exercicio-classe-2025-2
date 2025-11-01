export default class ContaBancaria {
  #numero;
  #titular;
  #saldo;

  constructor(numero, titular, saldoInicial = 0) {
    this.#numero = numero;
    this.#titular = titular;
    this.#saldo = saldoInicial;
  }

  depositar(valor) {
    this.#saldo += valor;
  }

  sacar(valor) {
    if (valor > this.#saldo) return "Saldo insuficiente!";
    this.#saldo -= valor;
  }

  get saldo() { return this.#saldo; }
}
