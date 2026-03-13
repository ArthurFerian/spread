// Exercício 1 — Copiando um Array
const numero = [1, 2, 3]
const copiaNumeros = [...numero]

console.log(numero, copiaNumeros);

// Exercício 2 — Adicionando Elemento

const frutas = ["Maçã", "Banana"]
const novaLista = [...frutas, "laranja"]

console.log(frutas, novaLista);


// Exercício 3 — Adicionando no início

const cores = ["Azul", "Verde"]
const novasCores = ["Vermelho", ...cores]

console.log(cores, novasCores);


// Exercício 4 — Juntando Arrays

const frontend = ["HTML", "CSS"]
const backend = ["Node", "SQL"]
const cursos = [...backend, ...frontend]

console.log(frontend, backend, cursos);


// Exercício 5 — Lista de alunos

const alunos = ["Ana", "Carlos", "Marina"]
const novoAluno = [...alunos, "João"]

console.log(alunos, novoAluno);


// Exercício 6 — Atualizando lista de tarefas

const tarefas = ["Estudar", "Treinar"]
const novaTarefa = [...tarefas, "Ler livro"]

console.log(tarefas, novaTarefa);


// Exercício 7 — Copiando e alterando objeto

const aluno = {
 nome: "Lucas",
 idade: 17
}
const alunoAtualizado = {...aluno, 
    curso: "Desenvolvimento de Sistemas"
}

console.log(aluno, alunoAtualizado);


// Exercício 8 — Alterando propriedade

const produto = {
 nome: "Notebook",
 preco: 3000
}
const produtoAtualizado = {...produto, 
     nome: "Notebook",
 preco: 3500
}

console.log(produtoAtualizado);


// Exercício 9 — Simulando lista de tarefas

const tarefas2 = []
const novasTarefas = [...tarefas2, "Estudar JS", "Fazer exercício", "Dormir cedo"]

console.log(novasTarefas);

// Exercício 10 — Lista de compras

const compras = ["Arroz", "Feijão"]
const novasCompras = [...compras, "Macarrão", "Leite", "Ovos"]

console.log(novasCompras);

// Desafio Final 

let tarefas3 = ["Estudar", "Treinar"]
let novasTarefas3 = [...tarefas3, "Progamar"]

novasTarefas3.push("Assistir aula")

console.log(novasTarefas3);
