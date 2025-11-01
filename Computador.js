export default class Computador {
  #marca;
  #processador;
  #ram;

  constructor(marca, processador, ram) {
    this.#marca = marca;
    this.#processador = processador;
    this.#ram = ram;
  }

  ligar() {
    return `Ligando o ${this.#marca} com ${this.#processador} e ${this.#ram}GB RAM...`;
  }
}
