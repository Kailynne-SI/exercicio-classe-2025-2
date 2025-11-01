export default class Filme {
  #titulo;
  #genero;
  #duracao;

  constructor(titulo, genero, duracao) {
    this.#titulo = titulo;
    this.#genero = genero;
    this.#duracao = duracao;
  }

  reproduzir() {
    return `Reproduzindo "${this.#titulo}" (${this.#genero}) com duração de ${this.#duracao} minutos...`;
  }
}
