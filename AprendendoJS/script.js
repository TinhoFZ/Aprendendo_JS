const resultado = document.getElementById("resultado");
const um = document.getElementById("um");
const dois = document.getElementById("dois");
const tres = document.getElementById("tres");
const quatro = document.getElementById("quatro");
const cinco = document.getElementById("cinco");
const seis = document.getElementById("seis");
const sete = document.getElementById("sete");
const oito = document.getElementById("oito");
const nove = document.getElementById("nove");
const zero = document.getElementById("zero");
const mais = document.getElementById("mais");
const menos = document.getElementById("menos");

let somar = false;
let subtrair = false;

function adicionarNumero(botao) {
    if (somar) {
        resultado.innerText = Number(resultado.innerText) + Number(botao.innerText);
        somar = false
    } else if (subtrair) {
        resultado.innerText = Number(resultado.innerText) - Number(botao.innerText);
        subtrair = false
    } else {
        resultado.innerText += botao.innerText;
    }
}

um.addEventListener("click", () => adicionarNumero(um));
dois.addEventListener("click", () => adicionarNumero(dois));
tres.addEventListener("click", () => adicionarNumero(tres));
quatro.addEventListener("click", () => adicionarNumero(quatro));
cinco.addEventListener("click", () => adicionarNumero(cinco));
seis.addEventListener("click", () => adicionarNumero(seis));
sete.addEventListener("click", () => adicionarNumero(sete));
oito.addEventListener("click", () => adicionarNumero(oito));
nove.addEventListener("click", () => adicionarNumero(nove));
zero.addEventListener("click", () => adicionarNumero(zero));

mais.addEventListener("click", () => {
        somar = true;
        subtrair = false;
    }
);
menos.addEventListener("click", () => {
        subtrair = true;
        somar = false;
    }
)