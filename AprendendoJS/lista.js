const inputLista = document.getElementById("input-lista");
const botaoAdicionarLista = document.getElementById("botao-adicionar-lista");
const botaoRemoverLista = document.getElementById("botao-remover-lista");
const lista = document.getElementById("lista");

function adicionarLista() {
    let novaLista = document.createElement("li");
    novaLista.innerText = inputLista.value;
    lista.appendChild(novaLista);
}

function removerLista() {
    for(let i = 0; i < lista.children.length; i ++) {
        if (lista.children[i].innerText == inputLista.value){
            lista.children[i].remove();
        }
    }
}

botaoAdicionarLista.addEventListener("click", () => adicionarLista())
botaoRemoverLista.addEventListener("click", () => removerLista())