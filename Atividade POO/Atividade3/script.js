// Classe Calculadora: contém métodos para cálculos básicos
class Calculadora {
  // Método para somar dois valores
  somar(a, b) {
    return a + b;
  }
  // Método para multiplicar dois valores
  multiplicar(a, b) {
    return a * b;
  }
}
const calc = new Calculadora();
// Testando os métodos
console.log(calc.somar(5, 3));
console.log(calc.multiplicar(4, 2));