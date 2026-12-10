
import { supabase } from './supabase.js';

// Captura o formulário de login
const formulario = document.querySelector('.acesso-form');

formulario.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    // Pega os dados digitados pelo usuário
    const email = document.getElementById('email').value.trim();
    const senha = document.getElementById('senha').value;

    // Confere se os campos foram preenchidos
    if (!email || !senha) {
        alert('Preencha todos os campos!');
        return;
    }

    // Tenta fazer o login no Supabase
    const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: senha
    });

    // Mostra o erro caso o login não funcione
    if (error) {
        if (error.message.includes('Invalid login credentials')) {
            alert('E-mail ou senha incorretos!');
        } else {
            alert('Erro ao entrar: ' + error.message);
        }
        return;
    }

    // Login realizado com sucesso
    alert('Login realizado com sucesso!');

    // Vai para a página do usuário
    window.location.href = 'dashboard.html';
});
