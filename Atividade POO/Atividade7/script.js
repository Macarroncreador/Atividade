// Classe base Animal
class Animal {
  fazerSom() {
    console.log("Som genérico...");
  }
}
// Subclasse Cachorro sobrescreve o método
class Cachorro extends Animal {
  fazerSom() {
    console.log("Au au!");
  }
}
// Subclasse Gato sobrescreve o método
class Gato extends Animal {
  fazerSom() {
    console.log("Miau!");
  }
}
// Array com diferentes animais
const animais = [new Cachorro(), new Gato()];

// Chama o método fazerSom() de cada um
animais.forEach(animal => animal.fazerSom());
