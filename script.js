const botao = document.getElementById('botaoCor');

botao.addEventListener('click', function() {
    // Gera uma cor aleatória em formato hexadecimal
    const corAleatoria = '#' + Math.floor(Math.random()*16777215).toString(16);
    
    // Aplica a cor ao fundo do corpo da página
    document.body.style.backgroundColor = corAleatoria;
});