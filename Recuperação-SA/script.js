// Máscara de telefone da seção CONTATO.
// A função recebe o valor digitado e deve devolver o valor já com a máscara.
function mascaraTelefone(input) {
    // Implemente aqui a lógica da máscara de telefone.
    let valor = input.value.replace(/\D/g, "");
    valor = valor.substring(0, 11);
    if (valor.length > 10) {
        valor = valor.replace(/^(\d{2})(\d{5})(\d{4}).*/, "($1) $2-$3");
    }
    else if (valor.length > 6){
        valor = valor.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, "($1) $2-$3");
    }
    else if (valor.length > 2){
        valor = valor.replace(/^(\d{2})(\d{0,5})/, "($1) $2");
    }
    else if (valor.length > 0){
        valor = valor.replace(/^(\d*)/, "($1");
    }
    input.value = valor;
}


// Faça o campo "telefone" (#telefone) usar esta máscara enquanto o usuário digita.
// Adicione aqui o código que liga o campo à função mascaraTelefone.