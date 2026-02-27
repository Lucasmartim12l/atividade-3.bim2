const api = "http://localhost:3000/produtos";

/* LISTAR PRODUTOS */
if (document.getElementById("lista")) {
    fetch(api)
        .then(res => res.json())
        .then(data => {
            const lista = document.getElementById("lista");

            data.forEach(produto => {
                const li = document.createElement("li");
                li.innerHTML = `
                    <strong>${produto.nome}</strong> - 
                    R$ ${produto.preco} <br>
                    ${produto.descricao}
                    <hr>
                `;
                lista.appendChild(li);
            });
        });
}

/* CADASTRAR PRODUTO */
if (document.getElementById("formProduto")) {
    document.getElementById("formProduto").addEventListener("submit", function(e) {
        e.preventDefault();

        const nome = document.getElementById("nome").value;
        const preco = document.getElementById("preco").value;
        const descricao = document.getElementById("descricao").value;

        fetch(api, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ nome, preco, descricao })
        })
        .then(res => res.json())
        .then(data => {
            alert(data.mensagem);
            window.location.href = "index.html";
        });
    });
}