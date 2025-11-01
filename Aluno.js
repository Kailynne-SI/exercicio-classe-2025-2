export default class Aluno {
  #nome;
  #matricula;
  #nota;

  constructor(nome, matricula, nota) {
    this.#nome = nome;
    this.#matricula = matricula;
    this.#nota = nota;
  }

  calcularMedia() {
    return this.#nota >= 7 ? "Aprovado" : "Reprovado";
  }
}
