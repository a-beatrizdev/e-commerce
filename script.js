class Produto {

    constructor(nome, descricao, preco, imagem){

        this.nome = nome;

        this.descricao = descricao;

        this.preco = preco;

        this.imagem = imagem;
    }
}



class Carrinho {

    constructor(){

        this.itens = [];
    }



    adicionarProduto(produto){

        this.itens.push(produto);

        this.render();
    }



    removerProduto(index){

        this.itens.splice(index, 1);

        this.render();
    }



    calcularTotal(){

        let total = 0;

        this.itens.forEach(item => {

            total += item.preco;
        });

        return total;
    }



    pagar(){

        if(this.itens.length <= 0){

            alert("Seu carrinho está vazio!");

            return;
        }



        document.getElementById("mensagem").innerHTML =

        "Pagamento efetuado com sucesso, estamos preparando sua compra para ser entregue!";



        this.itens = [];



        this.render();
    }



    render(){

        const lista =
            document.getElementById("listaCarrinho");



        lista.innerHTML = "";



        this.itens.forEach((item, index) => {

            const div =
                document.createElement("div");



            div.classList.add("item-carrinho");



            div.innerHTML = `

                <div>

                    <h4>${item.nome}</h4>

                    <p>R$ ${item.preco}</p>

                </div>



                <button

                    class="remover"

                    onclick="
                        loja.carrinho.removerProduto(${index})
                    ">

                    X

                </button>
            `;



            lista.appendChild(div);
        });



        document.getElementById("total").innerHTML =

            `Total: R$ ${this.calcularTotal()}`;
    }
}



class Loja {

    constructor(){

        this.produtos = [];

        this.carrinho = new Carrinho();
    }



    adicionarProduto(produto){

        this.produtos.push(produto);
    }



    renderProdutos(){

        const areaProdutos =
            document.getElementById("produtos");



        areaProdutos.innerHTML = "";



        this.produtos.forEach((produto, index) => {

            const card =
                document.createElement("div");



            card.classList.add("card");



            card.innerHTML = `

                <img src="${produto.imagem}">

                <h3>${produto.nome}</h3>

                <div class="descricao">

                    ${produto.descricao}

                </div>

                <p>R$ ${produto.preco}</p>



                <!-- BOTÕES -->
                <div class="botoes-card">



                    <!-- COMPRAR -->
                    <button

                        class="btn-card-comprar"

                        onclick="
                            alert('Compra rápida realizada!')
                        ">

                        ⚡ COMPRAR AGORA

                    </button>



                    <!-- CARRINHO -->
                    <button

                        class="btn-card-carrinho"

                        onclick="
                            loja.carrinho.adicionarProduto(
                                loja.produtos[${index}]
                            )
                        ">

                        🛒 ADICIONAR AO CARRINHO

                    </button>

                </div>
            `;



            areaProdutos.appendChild(card);
        });
    }
}



window.loja = new Loja();



// PRODUTOS

loja.adicionarProduto(

    new Produto(

        "Camisas Stranger",

        "Camisas exclusivas inspiradas no Mundo Invertido.",

        120,

        "img/camisas.jpeg"
    )
);



loja.adicionarProduto(

    new Produto(

        "Chinelo Hellfire",

        "Conforto e estilo sombrio para fãs de Stranger Things.",

        80,

        "img/chinelo.jpeg"
    )
);



loja.adicionarProduto(

    new Produto(

        "Kit Especial",

        "Kit misterioso com itens secretos do Mundo Invertido.",

        200,

        "img/kit.jpeg"
    )
);



loja.adicionarProduto(

    new Produto(

        "Livros Hawkins",

        "Coleção de livros misteriosos da cidade de Hawkins.",

        150,

        "img/livros.jpeg"
    )
);



loja.renderProdutos();



// =========================================
// FUNÇÃO ABRIR PORTAL
// =========================================

function abrirPortal(){

    // PEGA ÁREA DOS PRODUTOS
    const produtos =
        document.getElementById("produtos");



    // ROLA SUAVEMENTE
    produtos.scrollIntoView({

        behavior: "smooth"
    });



    // EFEITO VISUAL
    produtos.style.transform =
        "scale(1.02)";



    // VOLTA AO NORMAL
    setTimeout(() => {

        produtos.style.transform =
            "scale(1)";

    }, 400);
}