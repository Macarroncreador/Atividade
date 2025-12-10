// Classe Turma armazena vários alunos dentro de um array
class Turma {
  constructor() {
    this.alunos = []; // inicia a lista de alunos vazia
  }
  // Adiciona um novo aluno na lista
  adicionarAluno(nome) {
    this.alunos.push(nome);
  }
  // Lista todos os alunos no console
  listarAlunos() {
    console.log("Alunos da turma:");
    this.alunos.forEach(aluno => console.log(aluno));
  }
}
const turma = new Turma();
turma.adicionarAluno("Ana");
turma.adicionarAluno("Bruno");
turma.listarAlunos();
