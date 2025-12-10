// Classe Pessoa com método interno
class Pessoa {
  constructor(nome, idade) {
    this.nome = nome;
    this.idade = idade;
  }
  // Método que retorna uma frase apresentando a pessoa
  apresentar() {
    return `Olá, meu nome é ${this.nome} e tenho ${this.idade} anos.`;
  }
}
const eu = new Pessoa("Rafa", 25);
// Chamando o método apresentar()
console.log(eu.apresentar());