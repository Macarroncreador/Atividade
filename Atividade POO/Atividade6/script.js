// Classe base com método mostrarDados
class Funcionario {
  constructor(nome, salario) {
    this.nome = nome;
    this.salario = salario;
  }
  // Método que retorna informações básicas
  mostrarDados() {
    return `Nome: ${this.nome} | Salário: R$${this.salario}`;
  }
}
// Classe Gerente que reaproveita o método da classe mãe
class Gerente extends Funcionario {
  constructor(nome, salario, departamento) {
    super(nome, salario);
    this.departamento = departamento;
  }
  // Sobrescreve o método, mas aproveita o original com super
  mostrarDados() {
    return `${super.mostrarDados()} Departamento: ${this.departamento}`;
  }
}

const gerente2 = new Gerente("Paulo", 9000, "TI");

console.log(gerente2.mostrarDados());
