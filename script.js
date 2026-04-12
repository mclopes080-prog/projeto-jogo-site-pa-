    document.addEventListener('DOMContentLoaded', () => {

    const IDADEMINIMA = 11;

    // Alerta de boas-vindas simples
    alert("Bem vindo ao meu site");

    // --- REQUISITOS 2, 3 e 4: Prompt, Lógica de Idade e Blur via DOM ---
    const idadeUsuario = prompt("Qual a sua idade?");
    const paginaContato = document.getElementById('contato');

    if (paginaContato) {
        if (idadeUsuario >= IDADEMINIMA) {
            alert("Acesso Liberado");
            paginaContato.style.filter = "none"; 
        } else {
            alert("Acesso Negado");
            paginaContato.style.filter = "blur(15px)";
            paginaContato.style.pointerEvents = "none";
        }
    }

    // --- REQUISITO 5: Interatividade com Input de Texto (Bem Vindo) ---
    const btnBemVindo = document.getElementById('btnbemvindo');
    const inputNome = document.getElementById('inputnome');
    const msgBemVindo = document.getElementById('msgbemvindo');

    if (btnBemVindo && inputNome && msgBemVindo) {
        btnBemVindo.addEventListener('click', () => {
            const nome = inputNome.value;
            if (nome.trim() !== "") {
                msgBemVindo.innerText = `Olá, ${nome}! Bem vindo ao mundo de MAELSTRON: O ÚLTIMO HUMANO`;
                msgBemVindo.style.color = "var(--cor-primaria)";
            } else {
                msgBemVindo.innerText = "Por favor, digite seu nome.";
            }
        });
    }

    // --- Scroll suave e troca da classe ativo ---
    const linksNavegacao = document.querySelectorAll('#linksnavegacao a');
    linksNavegacao.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const idAlvo = this.getAttribute('href').replace('#', '');
            const paginaAlvo = document.getElementById(idAlvo);

            if (paginaAlvo) {
                paginaAlvo.scrollIntoView({ behavior: 'smooth' });
                linksNavegacao.forEach(l => l.classList.remove('ativo'));
                this.classList.add('ativo');
            }
        });
    });
});
