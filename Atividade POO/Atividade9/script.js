// Classe base Forma
class Forma {
  // Método padrão que será sobrescrito
  area() {
    return 0;
  }
}
// Subclasse Quadrado
class Quadrado extends Forma {
  constructor(lado) {
    super();
    this.lado = lado;
  }
  // Fórmula da área do quadrado
  area() {
    return this.lado * this.lado;
  }
}
// Subclasse Triangulo
class Triangulo extends Forma {
  constructor(base, altura) {
    super();
    this.base = base;
    this.altura = altura;
  }
  // Fórmula da área do triângulo
  area() {
    return (this.base * this.altura) / 2;
  }
}
const q = new Quadrado(4);
const t = new Triangulo(6, 3);
console.log("Área do quadrado:", q.area());
console.log("Área do triângulo:", t.area());
