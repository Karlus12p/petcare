
import { supabase } from './supabase.js';

// Verifica se existe um usuário conectado
async function verificarUsuario() {

    const { data, error } = await supabase.auth.getSession();

    // Se não estiver logado, manda para o login
    if (error || !data.session) {
        window.location.href = 'login.html';
        return;
    }

    // Pega os dados do usuário
    const usuario = data.session.user;
    const dados = usuario.user_metadata || {};

    // Mostra as informações na página
    document.getElementById('boas-vindas').textContent =
        `Olá, ${dados.nome || 'Tutor'}!`;

    document.getElementById('email-usuario').textContent =
        `E-mail: ${usuario.email}`;

    document.getElementById('telefone-usuario').textContent =
        `Telefone: ${dados.telefone || 'Não informado'}`;

    document.getElementById('animal-usuario').textContent =
        `Pet: ${dados.animal || 'Não informado'}`;

    document.getElementById('especie-usuario').textContent =
        `Espécie: ${dados.especie || 'Não informada'}`;
}

// Executa a verificação ao abrir a página
verificarUsuario();

// Faz logout quando clicar no botão Sair
document.getElementById('btn-sair').addEventListener('click', async () => {

    const { error } = await supabase.auth.signOut();

    if (error) {
        alert('Não foi possível sair da conta.');
        return;
    }

    alert('Você saiu da sua conta!');
    window.location.href = 'login.html';
});
