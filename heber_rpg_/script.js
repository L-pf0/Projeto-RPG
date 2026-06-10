/*
 * ============================================================
 * Mochila Arcana de Valdrik — script.js
 * Escola SENAI · Prof. Heber Castro
 * Componente: Desenvolvimento Web Front-End · 1º Semestre
 * Alunos: [Nome do Grupo]
 * Descrição: Inteligência e comportamento do Sistema de
 *            Inventário Arcano, utilizando classes ES6,
 *            métodos de array modernos e manipulação de DOM.
 * ============================================================
 */

/* ============================================================
   REQUISITO 1 — A FORJA DOS ITENS (Classes e Objetos)
   ============================================================ */

// 1.1 — Molde Estruturado: classe Item
class Item {
    // 1.2 — Atributos com this
    constructor(id, nome, preco, categoria, quantidade, imagem) {
        this.id = id;
        this.nome = nome;
        this.preco = preco;
        this.categoria = categoria;
        this.quantidade = quantidade;
        this.imagem = imagem;
    }

    // 1.3 — Método interno: calcula subtotal do item
    calcularSubtotal() {
        return this.preco * this.quantidade;
    }
}

// 1.4 — Inventário inicial imutável com os 4 equipamentos do herói
const inventarioOriginal = [
    new Item(1, "Espada de Aço Valiriano", 500, "Armas", 1, "2.jpg"),
    new Item(2, "Escudo de Carvalho", 180, "Armaduras", 4, "3.jpg"),
    new Item(3, "Poção de Cura Maior", 50, "Poções", 10, "4.jpg"),
    new Item(4, "Elixir de Mana Azul", 75, "Poções", 2, "5.jpg"),
];

/* ============================================================
   ESTADO GLOBAL DA APLICAÇÃO
   ============================================================ */

// Array de trabalho — cópia do original para não corromper a fonte
var mochilaAtual = inventarioOriginal.map(function (item) {
    return new Item(item.id, item.nome, item.preco, item.categoria, item.quantidade, item.imagem);
});

// Largura capturada pelo sensor de janela (Requisito 2.3)
var larguraJanela = window.innerWidth;
var alturaJanela = window.innerHeight;

// Contador de ID para novos itens adicionados
var proximoId = 5;

/* ============================================================
   REQUISITO 2.3 — SENSOR DE JANELA (onresize)
   Monitora redimensionamento e atualiza painel no topo
   ============================================================ */
window.onresize = function () {
    larguraJanela = window.innerWidth;
    alturaJanela = window.innerHeight;
    atualizarSensorJanela();
};

function atualizarSensorJanela() {
    var painel = document.getElementById("sensorTexto");
    painel.textContent =
        "Sensor Arcano · Largura: " + larguraJanela + "px · Altura: " + alturaJanela + "px";
}

// Inicializa o sensor com os valores atuais ao carregar
atualizarSensorJanela();

/* ============================================================
   PARTÍCULAS DE FUNDO — Efeito visual atmosférico
   ============================================================ */
(function criarParticulas() {
    var container = document.getElementById("particles");
    for (var i = 0; i < 40; i++) {
        var p = document.createElement("div");
        p.classList.add("particula");
        p.style.left = Math.random() * 100 + "%";
        p.style.setProperty("--dur", (6 + Math.random() * 10) + "s");
        p.style.setProperty("--delay", (Math.random() * 8) + "s");
        p.style.width = (Math.random() > 0.7 ? 3 : 2) + "px";
        p.style.height = p.style.width;
        container.appendChild(p);
    }
})();

/* ============================================================
   REQUISITO 3.1 — EXIBIÇÃO POR ESTEIRA MÁGICA (.forEach())
   Função que desenha todos os cards na tela
   ============================================================ */
function desenharMochilaNaTela(listaItens) {
    var grade = document.getElementById("gradeInventario");
    var contador = document.getElementById("contadorItens");

    // Limpa a grade antes de renderizar
    grade.innerHTML = "";

    // Atualiza o contador de itens
    contador.textContent = listaItens.length + (listaItens.length === 1 ? " item" : " itens");

    // Estado vazio — mochila sem itens
    if (listaItens.length === 0) {
        grade.innerHTML =
            '<div class="estado-vazio">' +
            '<span class="vazio-icone">🎒</span>' +
            '<p>A mochila está vazia. Compre itens ou restaure o inventário.</p>' +
            '</div>';
        return;
    }

    // Percorre o array usando .forEach() obrigatório (Requisito 3.1)
    listaItens.forEach(function (item) {

        // 4.1 — Sentido de Escassez: verifica quantidade crítica (< 3)
        var ehCritico = item.quantidade < 3;

        // 4.2 — Tag de Perigo via Operador Ternário em UMA linha de atribuição
        var tagPerigo = ehCritico ? '<span class="tag-perigo">ACABANDO!</span>' : '';

        // Constrói o caminho da imagem com fallback via emoji em SVG
        var srcImagem = item.imagem;
        var emojiMap = { "2.jpg": "⚔️", "3.jpg": "🛡️", "4.jpg": "🧪", "5.jpg": "💙" };
        var emojiItem = emojiMap[item.imagem] || "📦";

        // Monta o card dinamicamente no DOM
        var card = document.createElement("div");
        card.classList.add("card-item");

        // Injeta a classe .critico dinamicamente (Requisito 4.1)
        if (ehCritico) {
            card.classList.add("critico");
        }

        card.innerHTML =
            '<div class="card-imagem-wrapper">' +
            // Fallback visual para imagens não encontradas: usa SVG com emoji
            '<svg class="card-imagem" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">' +
            '<rect width="100" height="100" fill="transparent"/>' +
            '<text x="50" y="62" text-anchor="middle" font-size="52" font-family="serif">' +
            emojiItem +
            '</text>' +
            '</svg>' +
            tagPerigo +
            '<span class="card-categoria">' + item.categoria + '</span>' +
            '</div>' +
            '<div class="card-corpo">' +
            '<div class="card-nome">' + item.nome + '</div>' +
            '<div class="card-quantidade ' + (ehCritico ? 'baixo' : '') + '">' +
            '📦 Qtd: ' + item.quantidade + (ehCritico ? ' · ⚠️ Estoque baixo!' : '') +
            '</div>' +
            '<div class="card-rodape">' +
            '<div class="card-preco">' +
            item.preco.toFixed(2) +
            '<small>🪙 por unidade</small>' +
            '</div>' +
            '<div class="card-subtotal">' +
            'Subtotal<br>' +
            '<strong>' + item.calcularSubtotal().toFixed(2) + ' 🪙</strong>' +
            '</div>' +
            '</div>' +
            '</div>';

        grade.appendChild(card);
    });
}

/* ============================================================
   REQUISITO 2.1 — HABILIDADE "COMPRAR E GUARDAR"
   Event Listener no botão de compra (sem onclick no HTML)
   ============================================================ */
document.getElementById("btnComprar").addEventListener("click", function (evento) {
    evento.preventDefault(); // Bloqueia comportamento padrão

    // Lê os campos do formulário
    var campoNome = document.getElementById("campoNome");
    var campoPreco = document.getElementById("campoPreco");
    var campoQtd = document.getElementById("campoQtd");
    var campoCategoria = document.getElementById("campoCategoria");

    var nome = campoNome.value.trim();
    var categoria = campoCategoria.value.trim();

    // 2.2 — Sanitização e Tipagem: converte texto para número via Number()
    var preco = Number(campoPreco.value);
    var quantidade = Number(campoQtd.value);

    // Validação básica antes de adicionar
    if (!nome || !categoria || isNaN(preco) || isNaN(quantidade) || preco <= 0 || quantidade <= 0) {
        exibirMensagem("⚠️ Preencha todos os campos corretamente antes de adicionar!", "ouro-erro");
        return;
    }

    // Cria novo Item instanciando a classe
    var novoItem = new Item(proximoId, nome, preco, categoria, quantidade, "");
    proximoId++;

    // Adiciona ao array de trabalho
    mochilaAtual.push(novoItem);

    // Limpa o formulário
    campoNome.value = "";
    campoPreco.value = "";
    campoQtd.value = "";
    campoCategoria.value = "";

    // Re-renderiza a mochila
    desenharMochilaNaTela(mochilaAtual);
    exibirMensagem("⚔️ " + nome + " foi adicionado(a) à mochila de Valdrik!", "ouro-ok");
});

/* ============================================================
   REQUISITO 3.2 — PECHINCHA ARCANA (.map())
   Aplica 10% de desconto usando .map() sem alterar o original
   ============================================================ */
document.getElementById("btnDesconto").addEventListener("click", function () {
    // .map() cria um NOVO array sem corromper mochilaAtual
    var mochilaComDesconto = mochilaAtual.map(function (item) {
        var itemDescontado = new Item(
            item.id,
            item.nome,
            item.preco * 0.90, // Reduz 10%
            item.categoria,
            item.quantidade,
            item.imagem
        );
        return itemDescontado;
    });

    // Substitui o array de trabalho pelo com desconto
    mochilaAtual = mochilaComDesconto;

    desenharMochilaNaTela(mochilaAtual);
    exibirMensagem("💰 Feitiço de pechincha lançado! Todos os preços reduzidos em 10%.", "ouro-ok");
});

/* ============================================================
   REQUISITO 3.3 — VISÃO ALQUÍMICA (.filter())
   Exibe apenas itens da categoria "Poções"
   ============================================================ */
document.getElementById("btnFiltrarPocoes").addEventListener("click", function () {
    // .filter() retorna apenas os itens que são Poções
    var apenasPocoes = mochilaAtual.filter(function (item) {
        return item.categoria === "Poções";
    });

    desenharMochilaNaTela(apenasPocoes);
    exibirMensagem("🧪 Visão Alquímica ativa — exibindo apenas Poções.", "ouro-ok");
});

/* ============================================================
   BOTÃO "VER TUDO" — Restaura a exibição completa da mochila
   ============================================================ */
document.getElementById("btnTodos").addEventListener("click", function () {
    desenharMochilaNaTela(mochilaAtual);
    exibirMensagem("📦 Exibindo todos os itens da mochila.", "ouro-ok");
});

/* ============================================================
   REQUISITO 4.3 — CONTAGEM DE OURO (Loop clássico for)
   REQUISITO 4.4 — TRAVA DE PROTEÇÃO LÓGICA (&&)
   ============================================================ */
document.getElementById("btnContarOuro").addEventListener("click", function () {

    // 4.4 — Trava dupla: mochila com itens E largura > 480px
    if (mochilaAtual.length > 0 && larguraJanela > 480) {

        var totalOuro = 0;

        // 4.3 — Loop clássico obrigatório: for com let i
        for (let i = 0; i < mochilaAtual.length; i++) {
            // Acumula usando operador incremental +=
            totalOuro += mochilaAtual[i].calcularSubtotal();
        }

        exibirMensagem(
            "🪙 Ouro total na mochila de Valdrik: " + totalOuro.toFixed(2) + " moedas de ouro!",
            "ouro-ok"
        );

    } else {
        // 4.4 — Desvio de fluxo por tela pequena ou mochila vazia
        if (larguraJanela <= 480) {
            exibirMensagem("Erro: Tela muito pequena para abrir o baú!", "ouro-erro");
        } else {
            exibirMensagem("⚠️ A mochila está vazia! Adicione itens antes de contar o ouro.", "ouro-erro");
        }
    }
});

/* ============================================================
   UTILITÁRIO — Exibe mensagens de feedback na interface
   ============================================================ */
function exibirMensagem(texto, classe) {
    var painel = document.getElementById("mensagemOuro");
    // Remove classes anteriores
    painel.className = "mensagem-ouro";
    painel.textContent = texto;
    // Adiciona a classe de estilo (ouro-ok ou ouro-erro)
    painel.classList.add(classe);

    // Limpa a mensagem após 4 segundos
    setTimeout(function () {
        painel.textContent = "";
        painel.className = "mensagem-ouro";
    }, 4000);
}

/* ============================================================
   INICIALIZAÇÃO — Renderiza o inventário ao carregar a página
   ============================================================ */
desenharMochilaNaTela(mochilaAtual);