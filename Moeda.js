export default class Moeda {
  #nome;
  #valorReal;

  constructor(nome, valorReal) {
    this.#nome = nome;
    this.#valorReal = valorReal;
  }

  converterParaDolar(cotacaoDolar = 5.70) {
    return this.#valorReal / cotacaoDolar;
  }
}
