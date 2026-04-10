document.addEventListener('DOMContentLoaded', () => {
    // --- REQUISITO 1: Manipulação de Dados Estáticos (5 variáveis/constantes) ---
    const NOME_JOGO = "O HUMANO";
    const DESENVOLVEDOR = "Matheus C. Lopes";
    const CATEGORIA = "Aventura / Plataforma";
    const VERSAO_BETA = "v1.0.4";
    const IDADE_MINIMA = 11;

    // Alerta de boas-vindas simples
    alert("Bem vindo ao meu site");

    // --- REQUISITOS 2, 3 e 4: Prompt, Lógica de Idade e Blur via DOM ---
    const idadeUsuario = prompt("Qual a sua idade?");
    const secaoContato = document.getElementById('contato');

    if (secaoContato) {
        if (idadeUsuario >= IDADE_MINIMA) {
            alert("Acesso Liberado");
            secaoContato.style.filter = "none"; 
        } else {
            alert("Acesso Negado");
            secaoContato.style.filter = "blur(15px)";
            secaoContato.style.pointerEvents = "none";
        }
    }

    // --- REQUISITO 5: Interatividade com Input de Texto (Saudação) ---
    const btnSaudacao = document.getElementById('btn-saudacao');
    const inputNome = document.getElementById('input-nome');
    const msgSaudacao = document.getElementById('msg-saudacao');

    if (btnSaudacao && inputNome && msgSaudacao) {
        btnSaudacao.addEventListener('click', () => {
            const nome = inputNome.value;
            if (nome.trim() !== "") {
                msgSaudacao.innerText = `Olá, ${nome}! Bem vindo ao mundo de MAELSTRON: O ÚLTIMO HUMANO`;
                msgSaudacao.style.color = "var(--cor-primaria)";
            } else {
                msgSaudacao.innerText = "Por favor, digite seu nome.";
            }
        });
    }

    // --- Scroll suave e troca da classe ativo ---
    const linksNavegacao = document.querySelectorAll('#links-navegacao a');
    linksNavegacao.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const idAlvo = this.getAttribute('href');
            const secaoAlvo = document.querySelector(idAlvo);

            if (secaoAlvo) {
                secaoAlvo.scrollIntoView({ behavior: 'smooth' });
                linksNavegacao.forEach(l => l.classList.remove('ativo'));
                this.classList.add('ativo');
            }
        });
    });
});
