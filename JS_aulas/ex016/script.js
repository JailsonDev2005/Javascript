let lista = []


function Adicionar() {
    let Valorinput = Number(document.getElementById("txtnum").value);
    let select = document.getElementById("txtselect");
    

    if (Valorinput <= 0 || Valorinput > 100){
        alert("Valor invalido");
        return;
    }else{
        let option = document.createElement("option");

        
        lista.push(Valorinput)
        
        option.textContent = `Valor ${Valorinput} Adicionado`
        select.append(option)

        document.getElementById("txtnum").value = ""
    }
    
}

function Finalizar(){
    let res = document.getElementById("res");

    if(lista.length === 0){
        alert("Adicioner algum valor")
    }else{
        let soma = lista.reduce((total, valor) => total + valor, 0)
        let media = soma / lista.length;

        res.innerHTML = `
            <p>Ao todo temos ${lista.length} números cadastrados.</p>
            <p>O maior valor encontrado foi ${Math.max(...lista)}.</p>
            <p>O menor valor encontrado foi ${Math.min(...lista)}.</p>
            <p>A soma de todos os valores é ${soma}.</p>
            <p>A média de todos os valores é ${media}.</p>
        `;
    }
}