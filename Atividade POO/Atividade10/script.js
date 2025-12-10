// Classe base Transporte
class Transporte {
  constructor(tipo) {
    this.tipo = tipo; // tipo do transporte (carro, avião, etc.)
  }
  // Método genérico
  mover() {
    console.log("O transporte está se movendo...");
  }
}
// Subclasse Carro
class Carro extends Transporte {
  // Sobrescreve o método mover
  mover() {
    console.log("O carro está dirigindo.");
  }
}
// Subclasse Aviao
class Aviao extends Transporte {
  mover() {
    console.log("O avião está voando.");
  }
}
const c = new Carro("Carro");
const a = new Aviao("Avião");
// Testando o polimorfismo
c.mover();
a.mover();
