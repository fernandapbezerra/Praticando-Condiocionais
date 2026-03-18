//Nível Básico:
//1.Verificar Maior Idade:
//let idade = Number(prompt("Digite a sua idade: "));
//if (idade >= 18) {
  //  console.log("Você é maior de idade. Pode entrar!");
//} else {
  //  console.log("Você é menor de idade. Acesso restrito");
//}

//2.Verificar se um número é positivo ou negativo:
//numero = Number(prompt("Digite um número: "));

//if (numero > 0){
  //  console.log("O número é positivo.");
//}
//else{
  //  console.log("O número é negativo.");
//}

//3.Aprovação em uma prova:
//let nota = Number (prompt("Digite sua nota"))

//if(nota >= 60){
  //      console.log("Aprovado")
    //}
    //else{
      //  console.log("Reprovado!");
    //}

//4.Verificar se um número é positivo, negativo ou zero:
//let numero = Number(prompt("Digite um número: "));

//if (numero > 0) {
  //  console.log("O número é positivo.");
//} 
//else if (numero < 0) {
  //  console.log("O número é negativo.");
//} 
//else {
    
  //  console.log("O número é zero.");
//}

//5. Classificação de idade:
//let idade = Number(prompt("Digite a sua idade: "));

//if (idade <= 12) {
  //  console.log("Você é Criança!");
//} 
//else if (idade <= 17) {
  //  console.log("Você é Adolescente!");
//} 
//else {
  //  console.log("Você é Adulto!");
//}

//6.Verificar se um número é par ou ímpar:
//let numero = Number(prompt("Digite um número: "));

//if (numero % 2 === 0) {
  //  console.log("O número é par.");
//} else {
  //  console.log("O número é ímpar.");
//}

//Nível Intermediário:
//1.Calculadora simples:
//let num1 = Number(prompt("Digite o primeiro número:"));
//let operacao = prompt("Digite a operação (+, -, *, /):");
//let num2 = Number(prompt("Digite o segundo número:"));

//let resultado;

//if (operacao === "+") {
  //  resultado = num1 + num2;
//} 
//else if (operacao === "-") {
 //   resultado = num1 - num2;
//} 
//else if (operacao === "*") {
  //  resultado = num1 * num2;
//} 
//else if (operacao === "/") {

  //  if (num2 === 0) {
    //    resultado = "Erro: Divisão por zero!";
    //} else {
      //  resultado = num1 / num2;
    //}
//} 
//else {
  //  resultado = "Operação inválida!";
//}

//console.log("Resultado: " + resultado);

//2.Maior entre três números:
//let num1 = Number(prompt("Digite o número 1:"));
//let num2 = Number(prompt("Digite o número 2:"));
//let num3 = Number(prompt("Digite o número 3:"));

//let maior;

//if (num1 >= num2 && num1 >= num3) {
  //  maior = num1;
//} else if (num2 >= num3) {
  //  maior = num2;
//} else {
  //  maior = num3;
//}

//console.log("O maior número digitado foi: " + maior);
//alert("O maior número é: " + maior);