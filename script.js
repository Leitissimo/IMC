var peso = document.getElementById("peso")
var altura = document.getElementById("altura")
const result = document.getElementById("resultado")
const result2 = document.getElementById("resultado2")
function calcular() {
    var imc = peso.value/(altura.value)**2
    if (altura.value != 0){
    result.textContent = "Seu IMC é de: "+ imc.toFixed(2)
        if (imc < 18.5){
            result2.textContent = "Você está abaixo do peso normal"
        } 
        if (imc >= 18.5 && imc <= 24.9){
            result2.textContent = "Você está no peso normal"
        }
        if (imc > 24.9 && imc <= 29.9){
            result2.textContent = "Você está com excesso de peso"
        }
        if (imc > 29.9 && imc <= 34.9){
            result2.textContent = "Você está com obesidade classe I"
        }
        if (imc > 34.9 && imc <= 39.9){
            result2.textContent = "Você está com obesidade classe II"
        }
        if (imc > 40){
            result2.textContent = "Você está com obesidade classe III"
        }
    } else {
        alert("Por favor a altura não pode ser zero e use metros como unidade")
    }
}