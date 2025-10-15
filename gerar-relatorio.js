const estanteDeLivros = [
    {
        titulo: "O Hobbit",
        autor: "J.R.R. Tolkien",
        ano: 1937,
        disponivel: true,
        generos: ["fantasia", "aventura"]
    },
    {
        titulo: "1984",
        autor: "George Orwell",
        ano: 1949,
        disponivel: false,
        generos: ["ficção", "distopia"]
    },
    {
        titulo: "A Metamorfose",
        autor: "Franz Kafka",
        ano: 1915,
        disponivel: true,
        generos: ["ficção", "filosofia"]
    },
    {
        titulo: "Duna",
        autor: "Frank Herbert",
        ano: 1965,
        disponivel: true,
        generos: ["ficção", "fantasia", "sci-fi"]
    }
];


function gerarRelatorioDeLivros(lista){
    const livrosAcimaDe1939 = lista.filter((livro) => livro.ano >= 1940);
    const livrosMapeados = livrosAcimaDe1939.map((livro) => {
        return {
            titulo: livro.titulo,
            autor: livro.autor
        };
    });

   const livrosOrdenados = livrosMapeados.sort((a, b) => a.titulo.localeCompare(b.titulo));

   return JSON.stringify(livrosOrdenados, null, " ");
}


const relatorio = gerarRelatorioDeLivros(estanteDeLivros);
console.log(relatorio);
