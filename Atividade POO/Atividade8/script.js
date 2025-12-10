// Classe base Veiculo
class Veiculo {
  constructor(marca, ano) {
    this.marca = marca;
    this.ano = ano;
  }
}
// Classe Carro herda de Veiculo
class Carro extends Veiculo {
  constructor(marca, ano, modelo) {
    super(marca, ano); // chama o constructor da classe mãe
    this.modelo = modelo;
  }
}
const carro = new Carro("Toyota", 2020, "Corolla");
console.log(carro);
