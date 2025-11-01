export default class Funcionario {
  #nome;
  #cargo;
  #salario;

  constructor(nome, cargo, salario) {
    this.#nome = nome;
    this.#cargo = cargo;
    this.#salario = salario;
  }

  aumentarSalario(percentual) {
    this.#salario += this.#salario * (percentual / 100);
  }

  get salario() { return this.#salario; }
}
