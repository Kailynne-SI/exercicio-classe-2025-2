export default class Cliente {
  #nome;
  #cpf;
  #email;

  constructor(nome, cpf, email) {
    this.#nome = nome;
    this.#cpf = cpf;
    this.#email = email;
  }

  exibirDados() {
    return `Cliente: ${this.#nome} | CPF: ${this.#cpf} | Email: ${this.#email}`;
  }
}
