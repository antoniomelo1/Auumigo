/**
 * Adote um Auumigo - script.js
 * Funcionalidade: Filtra os cards de animais e controla o Acordeão do FAQ.
 */

function filtrarAnimais() {
    // 1. Obter os valores selecionados nos dropdowns (filtros)
    // Converte para minúsculas para garantir a comparação com as classes do card
    const filtroEspecie = document.getElementById('filtroEspecie').value.toLowerCase();
    const filtroStatus = document.getElementById('filtroStatus').value.toLowerCase();
    
    // 2. Obter todos os cards de animais
    const cards = document.querySelectorAll('.pet-cards .card');

    // 3. Iterar sobre cada card para aplicar a lógica de filtragem
    cards.forEach(card => {
        // Pega todas as classes do card em minúsculas
        const cardClasses = card.className.toLowerCase();

        // Verifica se o card atende aos critérios de espécie
        // O card atende se o filtro for 'todos' OU se a classe do card contiver a string do filtro
        const atendeEspecie = filtroEspecie === 'todos' || cardClasses.includes(filtroEspecie);
        
        // Verifica se o card atende aos critérios de status
        const atendeStatus = filtroStatus === 'todos' || cardClasses.includes(filtroStatus);

        // 4. Exibir ou ocultar o card
        if (atendeEspecie && atendeStatus) {
            // Se atender a ambos os filtros, exibe o card
            card.style.display = 'block'; 
        } else {
            // Caso contrário, oculta o card
            card.style.display = 'none';
        }
    });
}

// --- FUNCIONALIDADE ACORDEÃO (FAQ) ---
function inicializarAcordeao() {
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const content = item.querySelector('.accordion-content');
            const icon = item.querySelector('.icon');

            // Alterna a classe 'active' no conteúdo
            content.classList.toggle('active');

            // Atualiza o ícone e o estilo do header
            if (content.classList.contains('active')) {
                icon.textContent = '-'; // Sinal de menos (aberto)
                header.style.backgroundColor = '#eee';
            } else {
                icon.textContent = '+'; // Sinal de mais (fechado)
                header.style.backgroundColor = '#f5f5f5';
            }
        });
    });
}
// --- FIM FUNCIONALIDADE ACORDEÃO ---


// Inicializa todas as funcionalidades ao carregar a página
document.addEventListener('DOMContentLoaded', () => {
    // Inicialização do Filtro de Animais
    const selectEspecie = document.getElementById('filtroEspecie');
    if (selectEspecie) {
        selectEspecie.addEventListener('change', filtrarAnimais);
    }
    
    const selectStatus = document.getElementById('filtroStatus');
    if (selectStatus) {
        selectStatus.addEventListener('change', filtrarAnimais);
    }

    // Chama a função de filtro na carga inicial para garantir o estado
    filtrarAnimais(); 
    
    // Inicialização do Acordeão
    inicializarAcordeao();
});