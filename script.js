let numero1 = document.getElementById('numero1');
let numero2 = document.getElementById('numero2');
let botao = document.getElementById('calcular');
let res = document.getElementById('resultado');

botao.addEventListener('click',function(){
    let n1 = parseInt(numero1.value);
    let n2 = parseInt(numero2.value);
    res.innerHTML = calcular(n1, n2);
});