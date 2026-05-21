// ########### objetos

const produto = {
    // chave: valor, -> caracteristica: valor;
    nome: 'Mouse Gamer',
    preco: 89.90,
    categoria: 'Informatica'
}

console.log(produto);
console.log(produto.nome);

// ############# array - lista
const nomes = ['Ana', 'Carlos', 'Mariana']
// uma lista guarda as informacoes em idices -> 0, ...

console.log(nomes);
console.log(nomes[2]);

const produtos = [
    {
        nome: 'Teclado Mêcanico',
        preco: 199.99,
        categoria: 'Informatica'
    
    },
    {
        nome: 'Cadeira Gamer',
        preco: 899.99,
        categoria: 'Móveis'
    
    },
    {
        nome: 'Monitor 24"',
        preco: 749.90,
        categoria: 'Informatica'
    
    },
    {
        nome: 'Pc Gamer',
        preco: 10049.90,
        categoria: 'Informatica'
    
    }
];

produtos.forEach((produto) => {
    console.log(produto.nome)
})

produtos.forEach((produto) => {
    console.log(`${produto.nome} - R$ ${produto.preco.toFixed(2)}`);
})


// ############# DOM -> Document Object Model

// const listaProdutos = document.createElement('div');
// const listaProdutos = document.addEventListener('click', () => {});
const listaProdutos = document.getElementById('lista-produtos');
// const listaProdutos = document.getElementsByClassName('classe');
// const listaProdutos = document.querySelector('p #lista-produtos .classe');  //pega sempre o primeiro
// const listaProdutos = document.querySelectorAll('p #lista-produtos .classe');  //pega tudo
// const listaProdutos = document.getElementsByTagName('div');

produtos.forEach((produto) => {
    listaProdutos.innerHTML += `
        <div class='card'>
            <h2>${produto.nome}</h2>
            <p><strong>Preço:</strong> R$ ${produto.preco.toFixed(2)}</p>
            <p><strong>Categoria:</strong> R$ ${produto.categoria}</p>
        </div>
    `;
});