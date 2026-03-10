function confirmar(){

let nome = document.getElementById("nome").value

if(nome == ""){

alert("Digite seu nome")

}else{

document.getElementById("mensagem").innerText =
"Obrigado " + nome + "! Sua presença foi confirmada."

}

}