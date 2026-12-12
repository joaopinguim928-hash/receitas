document.addEventListener('DOMContentLoaded', () => {
    loadReceitas();
});

function showModal(modalId) {
    document.getElementById(`modal-${modalId}`).style.display = "block";
}

function closeModal(modalId) {
    document.getElementById(`modal-${modalId}`).style.display = "none";
}

document.getElementById('adicionar-form').addEventListener('submit', function(event) {
    event.preventDefault();
    const nome = document.getElementById('nome').value;
    const ingredientes = document.getElementById('ingredientes').value;
    const instrucoes = document.getElementById('instrucoes').value;

    const receitas = JSON.parse(localStorage.getItem('receitas')) || [];
    const novaReceita = { id: Date.now(), nome, ingredientes, instrucoes };
    receitas.push(novaReceita);
    localStorage.setItem('receitas', JSON.stringify(receitas));

    closeModal('adicionar');
    loadReceitas();
    document.getElementById('adicionar-form').reset();
});

function loadReceitas() {
    const receitas = JSON.parse(localStorage.getItem('receitas')) || [];
    const tableBody = document.getElementById('receitas-table-body');
    tableBody.innerHTML = '';

    receitas.forEach(receita => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${receita.id}</td>
            <td>${receita.nome}</td>
            <td>
                <button class="btn btn-info mr-2" onclick="verReceita(${receita.id})">Ver</button>
                <button class="btn btn-danger" onclick="deletarReceita(${receita.id})">Deletar</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

function verReceita(id) {
    const receitas = JSON.parse(localStorage.getItem('receitas')) || [];
    const receita = receitas.find(r => r.id === id);

    if (receita) {
        document.getElementById('ver-nome').innerText = receita.nome;
        document.getElementById('ver-ingredientes').innerText = receita.ingredientes;
        document.getElementById('ver-instrucoes').innerText = receita.instrucoes;
        showModal('ver');
    }
}

function deletarReceita(id) {
    let receitas = JSON.parse(localStorage.getItem('receitas')) || [];
    receitas = receitas.filter(r => r.id !== id);
    localStorage.setItem('receitas', JSON.stringify(receitas));
    loadReceitas();
}