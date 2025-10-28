//class contato
class contato {
    constructor(nome, sobrenome, email, cpf, telefone, tipoContato) {
        this.nome = nome;
        this.sobrenome = sobrenome;
        this.email = email;
        this.cpf = cpf;
        this.telefone = telefone;
        this.tipoContato = tipoContato;
    }
}

function Post(form) {
    event.preventDefault();

    const termosCheckbox = document.getElementById('termos-condicoes');
    const submitBtn = document.getElementById('submit-btn'); // ✅ declarado aqui

    if (!termosCheckbox.checked) {
        alert("Por favor, aceite os Termos e Condições antes de enviar o formulário.");
        termosCheckbox.focus();
        return false;
    }

    let data = new contato(
        form.elements.namedItem("nome").value,
        form.elements.namedItem("sobrenome").value,
        form.elements.namedItem("email").value,
        form.elements.namedItem("cpf").value,
        form.elements.namedItem("telefone").value,
        form.elements.namedItem("contato").value
    );

    console.log("=== Dados capturados do Formulário ===");
    console.log(data);

    if (Enviar()) {
        // ✅ reseta tudo corretamente
        form.reset();
        termosCheckbox.checked = false;
        submitBtn.disabled = true;
        submitBtn.classList.remove('active');
    }

    return false;
}

function Enviar() {
    var nome = document.getElementById("nomeid");

    if (nome && nome.value.trim() !== "") {
        alert('Obrigado sr(a) ' + nome.value + ', os seus dados foram encaminhados com sucesso!');
        return true;
    } else {
        alert("Por favor, preencha o nome antes de enviar.");
        return false;
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const termosCheckbox = document.getElementById('termos-condicoes');
    const submitBtn = document.getElementById('submit-btn');
    
    if (termosCheckbox && submitBtn) {
        termosCheckbox.addEventListener('change', function() {
            submitBtn.disabled = !this.checked;

            if (this.checked) {
                submitBtn.classList.add('active');
            } else {
                submitBtn.classList.remove('active');
            }
        });
        
        submitBtn.addEventListener('click', function(event) {
            if (this.disabled) {
                event.preventDefault();
                alert("Para enviar o formulário, marque a opção 'Sim. Li e concordo com os Termos e Condições'.");
                termosCheckbox.focus();
            }
        });
    }
});