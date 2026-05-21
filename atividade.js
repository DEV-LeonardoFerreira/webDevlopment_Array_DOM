const alunos = [
    {
        nome: 'Ana',
        idade: 20,
        curso: 'Engenharia de Sofware',
        nota: 8.5
    },
    {
        nome: 'Carlos',
        idade: 22,
        curso: 'Sistemas de Informação',
        nota: 7.8
    },
    {
        nome: 'Mariana',
        idade: 19,
        curso: 'Front-End',
        nota: 9.2
    },
    {
        nome: 'João',
        idade: 21,
        curso: 'Web-Development',
        nota: 5.9
    }
];

const listaAlunos = document.getElementById('lista-alunos');

alunos.forEach((aluno) => {
    const situacao = aluno.nota >= 7 ? 'Aprovado' : 'Revisar Conteúdo';

    listaAlunos.innerHTML += `
        <div class='card'>
            <h2>${aluno.nome}</h2>
            <p><strong>Curso:</strong> ${aluno.curso}</p>
            <p><strong>Notas:</strong> ${aluno.nota.toFixed(2)}</p>
            <p><strong>Situação:</strong> ${situacao}</p>
        </div>
    `;
});