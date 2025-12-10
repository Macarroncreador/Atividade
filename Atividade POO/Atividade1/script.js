console.log("Arquivo JS carregado!");

// Classe Pessoa representa um indivíduo com nome e idade
class Pessoa {
  // O constructor é chamado quando criamos um novo objeto
  constructor(nome, idade) {
    this.nome = nome;   // armazena o nome da pessoa
    this.idade = idade; // armazena a idade
  }
}
// Criando dois objetos da classe Pessoa
const pessoa1 = new Pessoa("Maria", 20);
const pessoa2 = new Pessoa("João", 25);
// Exibindo no console os valores guardados nos objetos
console.log(pessoa1);
console.log(pessoa2)