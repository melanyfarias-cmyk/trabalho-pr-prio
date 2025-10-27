document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formMatricula');
    const nomeInput = document.getElementById('nome');
    const emailInput = document.getElementById('email');
    const mensagemErro = document.getElementById('mensagemErro');

    // Função simples para validar o email
    function isValidEmail(email) {
        // Regex básica para formato de email
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }

    form.addEventListener('submit', function(event) {
        event.preventDefault(); // Impede o envio padrão do formulário

        let valido = true;
        let erros = [];

        // 1. Validação do Nome
        if (nomeInput.value.trim() === '') {
            valido = false;
            erros.push('O campo Nome é obrigatório.');
        }

        // 2. Validação do Email
        if (emailInput.value.trim() === '') {
            valido = false;
            erros.push('O campo Email é obrigatório.');
        } else if (!isValidEmail(emailInput.value.trim())) {
            valido = false;
            erros.push('Por favor, insira um email válido.');
        }

        // 3. Exibir resultado
        if (valido) {
            // Se tudo estiver válido, simula o sucesso da matrícula
            mensagemErro.style.display = 'block';
            mensagemErro.style.color = 'green';
            mensagemErro.textContent = 'Sucesso! Matrícula realizada. Cheque seu email para o link de pagamento.';
            form.reset(); // Limpa o formulário

            // Em um site real, aqui você enviaria os dados para um servidor (backend)
            console.log('Dados prontos para envio:', {
                nome: nomeInput.value,
                email: emailInput.value
            });

        } else {
            // Se houver erros, exibe as mensagens
            mensagemErro.style.display = 'block';
            mensagemErro.style.color = 'red';
            // Junta as mensagens de erro em uma lista
            mensagemErro.innerHTML = erros.join('<br>');
        }
    });
});