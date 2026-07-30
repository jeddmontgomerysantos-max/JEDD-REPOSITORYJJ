import criarUsuario, { validarIdade } from "./usuario.js";

const nome = "Marcos";
const idade = 45;

console.log(criarUsuario(nome, idade));

console.log(validarIdade(idade));