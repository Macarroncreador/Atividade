// Classe base: Funcionario
class Funcionario {
  constructor(nome, salario) {
    this.nome = nome;
    this.salario = salario;
  }
}
// Classe Gerente herda tudo da classe Funcionario
class Gerente extends Funcionario {
  constructor(nome, salario, departamento) {
    super(nome, salario); // chama o constructor da classe mãe
    this.departamento = departamento; // adiciona atributo extra
  }
}
const gerente = new Gerente("Carla", 8000, "Financeiro");
// Exibindo o objeto completo
console.log(gerente);
