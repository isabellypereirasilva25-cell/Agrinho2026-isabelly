// Array com mensagens inspiradoras sobre o tema
const mensagens = [
    "🌱 Produzir mais com menos recursos é o segredo do futuro!",
    "💧 Cada gota d'água economizada no campo garante o abastecimento das cidades amanhã.",
    "🚜 A tecnologia é a maior aliada da preservação ambiental no agronegócio.",
    "🌳 Solo vivo e florestas em pé ajudam a garantir o clima perfeito para a próxima colheita."
];

// Selecionando os elementos da página
const botao = document.getElementById('btn-mensagem');
const paragrafoMensagem = document.getElementById('mensagem-alerta');

// Evento de clique no botão
botao.addEventListener('click', () => {
    // Escolhe uma mensagem aleatória do array
    const indiceAleatorio = Math.floor(Math.random() * mensagens.length);
    const mensagemEscolhida = mensagens[indiceAleatorio];
    
    // Exibe a mensagem e remove a classe 'hidden' para que ela apareça
    paragrafoMensagem.textContent = mensagemEscolhida;
    paragrafoMensagem.classList.remove('hidden');
});