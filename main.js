import Produto from "./classes/Produto.js";
import Funcionario from "./classes/Funcionario.js";
import Cliente from "./classes/Cliente.js";
import ContaBancaria from "./classes/ContaBancaria.js";
import Computador from "./classes/Computador.js";
import Calculadora from "./classes/Calculadora.js";
import ConversorTemperatura from "./classes/ConversorTemperatura.js";
import Moeda from "./classes/Moeda.js";
import Aluno from "./classes/Aluno.js";
import Filme from "./classes/Filme.js";

// Testes
console.log("\n=== Produtos ===");
const p = new Produto("Café", 15, 3);
console.log("Total:", p.calcularTotal());

console.log("\n=== Funcionário ===");
const f = new Funcionario("João", "Dev", 3000);
f.aumentarSalario(10);
console.log("Novo salário:", f.salario);

console.log("\n=== Cliente ===");
const c = new Cliente("Alice", "123.456.789-00", "alice@email.com");
console.log(c.exibirDados());

console.log("\n=== Conta Bancária ===");
const conta = new ContaBancaria("001", "Maria", 100);
conta.depositar(50);
conta.sacar(30);
console.log("Saldo:", conta.saldo);

console.log("\n=== Computador ===");
const pc = new Computador("Dell", "i7", 16);
console.log(pc.ligar());

console.log("\n=== Calculadora ===");
const calc = new Calculadora();
console.log("Soma:", calc.somar(10, 20));

console.log("\n=== Conversor de Temperatura ===");
console.log("20°C para °F:", ConversorTemperatura.celsiusParaFahrenheit(20));

console.log("\n=== Moeda ===");
const moeda = new Moeda("Real", 50);
console.log("Convertido para USD:", moeda.converterParaDolar().toFixed(2));

console.log("\n=== Aluno ===");
const aluno = new Aluno("Pedro", 123, 8);
console.log("Status:", aluno.calcularMedia());

console.log("\n=== Filme ===");
const filme = new Filme("Interestelar", "Ficção", 169);
console.log(filme.reproduzir());
