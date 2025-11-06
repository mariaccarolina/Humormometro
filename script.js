// selecionar as tags que vamos usar (botão, select, p):

//selecionando o botão
const btn = document.getElementById("btnMostrar");//camelCase
//selecionando o select
const select = document.getElementById("humor");
//selecionando o p
const mensagem = document.getElementById("mensagem");


// usar o "foqueiro" pra pegar o evento de "click"
btn.addEventListener("click", function(){
//pegando o value da tag select
    const valor = select.value;
//se "Humor"
//=== estritamente igual
    if(valor === "feliz"){
        mensagem.textContent = "Ficamos felizes que você está bem!";
        document.body.style.backgroundColor = "yellow";
    }else if(valor === "neutro"){
        mensagem.textContent = "Que seu dia melhore 200%";
        document.body.style.backgroundColor = "tomato";
    }else if(valor === "triste"){
        mensagem.textContent = "Que pena que você está triste, mas lembre-se o decimo está chegando 🤑";
         document.body.style.backgroundColor = "green"
    }else{
        mensagem.textContent = "Escolha um humor para começar!"
    }
})