// Array com frases sobre programação
const frases = [
    "\"Não se preocupe se não funcionar direito. Se tudo funcionasse, você estaria desempregado.\" — Mosher's Law of Software Engineering",
    "\"Primeiro, resolva o problema. Depois, escreva o código.\" — John Johnson",
    "\"Consertar bugs é duas vezes mais difícil do que escrever o código em primeiro lugar.\" — Brian Kernighan",
    "\"Qualquer programador pode escrever código que um computador entende. Bons programadores escrevem código que humanos entendem.\" — Martin Fowler",
    "\"O único modo de aprender uma nova linguagem de programação é escrevendo programas nela.\" — Dennis Ritchie"
];

// Selecionando os elementos do HTML
const botao = document.getElementById('btn-quote');
const displayFrase = document.getElementById('quote-display');

// Função para alterar a frase na tela de forma aleatória
botao.addEventListener('click', () => {
    // Gera um índice aleatório com base no tamanho da lista de frases
    const indiceAleatorio = Math.floor(Math.random() * frases.length);
    
    // Altera o texto exibido na tela
    displayFrase.innerText = frases[indiceAleatorio];
});
