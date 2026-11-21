function Taboada(){
    let numero = document.getElementById("txtnum");
    let resSelect = document.getElementById("txtselect");

    if (numero.value.length == 0){
        alert("Não e possivel fazer a taboada de zero")
    }else{
        let n = Number(numero.value)
        let c = 1
        resSelect.innerHTML = ""

        while (c <= 10) {
            let option = document.createElement("option")
            option.text = `${n} x ${c} = ${n * c}`
            resSelect.appendChild(option)
            c += 1
        }
    }
}