function busca_presidiario() {
    fetch('dados.json')
        .then(response => response.json())
        .then(dados => {
            const tabela = document.getElementById('tabela');

            dados.forEach(pessoa => {
                let linha = document.createElement('tr');

                linha.innerHTML = `
                    <td>${pessoa.Nome}</td>
                    <td>${pessoa.idade}</td>
                    <td>${pessoa["antesedente criminal"]}</td>
                    <td>${pessoa.preso}</td>
                `;

                tabela.appendChild(linha);
            });
        })
        .catch(erro => console.error('Erro ao carregar JSON:', erro));
}