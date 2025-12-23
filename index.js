// 1. Criação da função que calcula e retorna o resultado
function calcularNivel(vitorias, derrotas) {
    // Calculando o saldo
    let saldoVitorias = vitorias - derrotas;
    let nivel;

    // Estrutura de decisão baseada no SALDO (conforme a lógica de ranqueadas)
    if (saldoVitorias < 10) {
        nivel = "Ferro";
    } else if (saldoVitorias >= 11 && saldoVitorias <= 20) {
        nivel = "Bronze";
    } else if (saldoVitorias >= 21 && saldoVitorias <= 50) {
        nivel = "Prata";
    } else if (saldoVitorias >= 51 && saldoVitorias <= 80) {
        nivel = "Ouro";
    } else if (saldoVitorias >= 81 && saldoVitorias <= 90) {
        nivel = "Diamante";
    } else if (saldoVitorias >= 91 && saldoVitorias <= 100) {
        nivel = "Lendário";
    } else if (saldoVitorias >= 101) {
        nivel = "Imortal";
    } else {
        // Caso caia em um "buraco" (ex: número 10 exato), definimos um padrão
        nivel = "Ferro"; 
    }

    // Retorna a mensagem formatada
    return `O Herói tem de saldo de ${saldoVitorias} está no nível de ${nivel}`;
}

// 2. Chamando a função e guardando na variável
// Mude os números abaixo para testar (vitórias, derrotas)
let resultado = calcularNivel(80, 20); 

// 3. Exibindo o resultado
console.log(resultado);