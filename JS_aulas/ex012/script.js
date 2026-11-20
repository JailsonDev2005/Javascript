function Contar(){
    let inicio = document.getElementById("txtinicio").value;
    let fim = document.getElementById("txtfim").value;
    let passo = document.getElementById("txtpasso").value;
    let resultado = document.getElementById("res");

    let i = Number(inicio);
    let f = Number(fim);
    let p = Number(passo);

    resultado.innerHTML = ""

    if(inicio == 0 || fim == 0 || passo == 0){
        alert("Não tem como conta os campo estão inválido")
        }else{
        for(let c = i; c <= f; c += p){
                resultado.innerHTML += `👉 ${c} `
            }    
        }
}