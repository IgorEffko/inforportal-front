
const form = document.getElementById("perfilJornalistaForm");
const resultado = document.getElementById("resultado");

form.addEventListener("submit", async function (event) {
    event.preventDefault();

    resultado.textContent = "Salvando perfil...";
    resultado.className = "";

    const dados = {
        nome: document.getElementById("nome").value.trim(),
        email: document.getElementById("email").value.trim(),
        mtr: document.getElementById("mtr").value.trim(),
        biografia: document.getElementById("biografia").value.trim()
    };

    try {
        const resposta = await axios.post(
            "http://localhost:3000/jornalistas",
            dados
        );

        resultado.textContent = resposta.data.mensagem;
        resultado.className = "mensagem-sucesso";

        form.reset();

    } catch (erro) {
        console.error("Erro ao salvar perfil:", erro);

        resultado.textContent =
            erro.response?.data?.erro ||
            "Não foi possível salvar o perfil.";

        resultado.className = "mensagem-erro";
    }
});
