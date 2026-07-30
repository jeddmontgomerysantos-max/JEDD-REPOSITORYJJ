export default function criarUsuario(nome, idade) {
    return { nome, idade }
}

export function validarIdade(idade) {
    return idade >= 18
}