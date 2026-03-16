console.log(`bem vindo ao painel do sistema!`)
let user = prompt('digite o nome do motorista: ')
let typeComb = parseInt(prompt('qual o tipo de combustivel? '))
let consumoEsp
if(typeComb == 1){
    console.log(`você usa gasolina`)
    consumoEsp = 12
}
else if(typeComb == 2){
    console.log(`você usa etanol`)
    consumoEsp = 8,5
}
else if(typeComb == 3){
    console.log(`você usa diesel`)
    consumoEsp = 15
}
switch(typeComb){
    case 1:
    console.log('gasolina = 12,0 km/L');
        break;
    case 2:
        console.log('etanol = 8,5 km/L');
        break;
    case 3:
        console.log('diesel = 15,0 km/L');
        break;
    default:
    console.log('combustivel indisponivel')
}
let distance = parseInt(prompt('quantos quilometros você percorreu? '))
let litrosAb = parseInt(prompt('quantos litros foram abastecidos? '))
let comsumoReal = parseFloat(distance/litrosAb)
switch(true){
    case comsumoReal >= consumoEsp*1.1:
    console.log('excelente! acima do esperado');
    break;
    case comsumoReal >= consumoEsp * 0.9:
    console.log('regular, dentro do esperado.');
    break;
    case comsumoReal >= consumoEsp * 0.7:
    console.log('crítico! veículo requer manutenção!')
    break;
}



let nome = prompt("Digite o nome do correntista:")
let tipoConta = parseInt(prompt("Tipo da sua conta:1 - Corrente | 2 - Poupança | 3 - Salário"));
let operação = parseInt(prompt("Tipo de operação:1 - Saque | 2 - Depósito | 3 - Consultar Saldo "));
let saldo = parseFloat(prompt("Esse é o seu saldo"));
let valor = parseFloat(prompt("Esse é o valor"));
let limite
let operação
switch (Tipo de conta){
    case 1:
    limite=3000;
    break;
    case 2:
    limite=1500;
    break;
    case3:
    limite=2000;
    break;
    default:
    console.log("Tipo de conta Inválido!")
}
switch (Operação){
    case 1:
    operação=Saque;
    break;
    case 2:
    operação=Depósito;
    break;
    case 3:
    operação=Consultar Saldo;
    break;
    default:
    console.log("Operação Inválida!")
    console.log("Correntista:" + nome)
    console.log("Operação:" + operação)
}
switch(true)



