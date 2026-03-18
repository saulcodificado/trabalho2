1)
console.log(`bem vindo ao painel do sistema!`)

let user = prompt('digite o nome do motorista: ')
let typeComb = parseInt(prompt('qual o tipo de combustivel? (1 - Gasolina, 2 - Etanol, 3 - Diesel) '))
let consumoEsp

switch(typeComb){
    case 1:
        console.log('gasolina = 12,0 km/L');
        consumoEsp = 12;
        break;
    case 2:
        console.log('etanol = 8,5 km/L');
        consumoEsp = 8.5;
        break;
    case 3:
        console.log('diesel = 15,0 km/L');
        consumoEsp = 15;
        break;
    default:
        console.log('combustivel indisponivel')
}

let distance = parseFloat(prompt('quantos quilometros você percorreu? '))
let litrosAb = parseFloat(prompt('quantos litros foram abastecidos? '))
let consumoReal = distance / litrosAb
let avaliacao
let status

switch(true){
    case consumoReal >= consumoEsp * 1.1:
        avaliacao = "Excelente, acima do esperado!"
        status = "liberado para frota"
        break;
    case consumoReal >= consumoEsp * 0.9:
        avaliacao = "Regular, dentro do esperado."
        status = "liberado para frota"
        break;
    case consumoReal >= consumoEsp * 0.7:
        avaliacao = "Ruim, abaixo do esperado."
        status = "encaminhado para revisão"
        break;
    default:
        avaliacao = "Crítico, veículo requer manutenção!"
        status = "encaminhado para revisão"
}

console.log(`Motorista: ${user}`)
console.log(`Consumo esperado: ${consumoEsp.toFixed(2)} km/L`)
console.log(`Consumo real: ${consumoReal.toFixed(2)} km/L`)
console.log(`Avaliação: ${avaliacao}`)
console.log(`Status: ${status}`)



2)

let nome = prompt("Nome do correntista: ");
let tipoConta = parseInt(prompt("Tipo de conta (1-Corrente, 2-Poupança, 3-Salário): "));
let operacao = parseInt(prompt("Operação (1-Saque, 2-Depósito, 3-Consultar Saldo): "));
let saldo = parseFloat(prompt("Saldo atual da conta: "));

let valor = 0;
let limiteSaque;
let nomeOperacao;

switch (tipoConta) {
  case 1:
    limiteSaque = 3000;
    break;
  case 2:
    limiteSaque = 1500;
    break;
  case 3:
    limiteSaque = 2000;
    break;
  default:
    console.log("Seu tipo de conta é inválido!");
    return;
}

switch (operacao) {
  case 1:
    nomeOperacao = "Saque";
    valor = parseFloat(prompt("Valor do saque: "));
    break;
  case 2:
    nomeOperacao = "Depósito";
    valor = parseFloat(prompt("Valor do depósito: "));
    break;
  case 3:
    nomeOperacao = "Consulta de Saldo";
    break;
  default:
    console.log("Operação inválida.");
    return;
}

if (operacao === 1 && valor > limiteSaque) {
  console.log("Saque foi negado o valor tá acima do limite diário.");
} else if (operacao === 1 && valor > saldo) {
  console.log("Saque foi negado o teu saldo não é suficiente.");
} else if (operacao === 1) {
  saldo -= valor;
  console.log("Saque feito com sucesso.");
} else if (operacao === 2) {
  saldo += valor;
  console.log("Depósito realizado com sucesso.");
} else {
  console.log("Saldo atual: R$ " + saldo.toFixed(2));
}

let statusSaldo = saldo > 0 ? "Saldo positivo" : "Saldo zerado/negativo";

console.log("Cliente:", nome);
console.log("Operação:", nomeOperacao);
console.log("Saldo final: R$ " + saldo.toFixed(2));
console.log("Status:", statusSaldo);


3)

console.log("painel de passagens")

let nome = prompt("Digite o nome do passageiro: ")
let categoria = parseInt(prompt("Categoria (1-Adulto, 2-Estudante, 3-Idoso, 4-Criança): "))
let destino = parseInt(prompt("Destino (1-A, 2-B, 3-C, 4-D): "))
let quantidade = parseInt(prompt("Quantidade de passagens: "))
let desconto
let precoBase

switch(categoria){
    case 1:
        desconto = 0
        break;
    case 2:
        desconto = 50
        break;
    case 3:
        desconto = 50
        break;
    case 4:
        desconto = 100
        break;
    default:
        console.log("Categoria inválida.")
}

switch(destino){
    case 1:
        precoBase = 45
        break;
    case 2:
        precoBase = 72
        break;
    case 3:
        precoBase = 110
        break;
    case 4:
        precoBase = 138
        break;
    default:
        console.log("Destino inválido.")
}

let subtotal = precoBase * quantidade
let valorDesconto = subtotal * (desconto / 100)
let total = subtotal - valorDesconto

let pagamento
if(total < 100){
    pagamento = "pagamento a vista"
}
else{
    pagamento = "parcelavel até 3x sem juros"
}

let embarque

if(total == 0){
    embarque = "Embarque gratuito liberado."
}
else if(total < 100){
    embarque = "Dirija-se ao guichê para pagamento."
}
else if(total < 200){
    embarque = "Pagamento via terminal disponível."
}
else{
    embarque = "Atendimento prioritário no guichê VIP."
}

console.log(`Passageiro: ${nome}`)
console.log(`Destino: ${destino}`)
console.log(`Quantidade: ${quantidade}`)
console.log(`Subtotal: R$ ${subtotal.toFixed(2)}`)
console.log(`Desconto: R$ ${valorDesconto.toFixed(2)}`)
console.log(`Total: R$ ${total.toFixed(2)}`)
console.log(`Forma de pagamento: ${pagamento}`)
console.log(`Embarque: ${embarque}`)
