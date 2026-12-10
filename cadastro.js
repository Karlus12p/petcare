
import { supabase } from './supabase.js';

const formulario = document.querySelector('.acesso-form');

formulario.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const telefone = document.getElementById('telefone').value.trim();
    const animal = document.getElementById('animal').value.trim();
    const especie = document.getElementById('especie').value;
    const senha = document.getElementById('senha').value;
    const confirmarSenha = document.getElementById('confirmar-senha').value;
    const termos = document.getElementById('termos').checked;

    if (senha !== confirmarSenha) {
        alert('As senhas não são iguais!');
        return;
    }

    if (!termos) {
        alert('Você precisa aceitar os termos.');
        return;
    }

    // Envia os dados para criar a conta no Supabase.
    const { data, error } = await supabase.auth.signUp({
        email: email,
        password: senha,
        options: {
            data: {
                nome: nome,
                telefone: telefone,
                animal: animal,
                especie: especie
            }
        }
    });

    if (error) {
        if (error.message.includes('already registered')) {
            alert('Este e-mail já está cadastrado!');
        } else {
            alert('Erro ao cadastrar: ' + error.message);
        }
        return;
    }

    alert('Cadastro realizado com sucesso!');

    window.location.href = 'login.html';

});
