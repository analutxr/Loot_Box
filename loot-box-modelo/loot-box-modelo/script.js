// Loot Box de Cachorros – complete os passos marcados com TODO.
// Teste no navegador com o console aberto (F12).

const URL_API = "https://dog.ceo/api/breeds/image/random";

// Elementos da tela (já prontos)
const carta = document.querySelector("#carta");
const foto = document.querySelector("#foto");
const raca = document.querySelector("#raca");
const raridade = document.querySelector("#raridade");
const mensagem = document.querySelector("#mensagem");
const botao = document.querySelector("#botao");

// TODO 1: buscar um cachorro na API e retornar a URL da imagem.
// - use fetch com await e um tempo limite: { signal: AbortSignal.timeout(8000) }
// - se resposta.ok for falso, lance um erro (throw new Error(...))
// - converta com await resposta.json()
// - se status não for "success", lance um erro
// - retorne o campo que contém a URL da imagem

// Função responsável por buscar um cachorro na API
async function buscarCachorro() {

    // Faz a requisição para a API e define um limite de 8 segundos
    const resposta = await fetch(URL_API, {
        signal: AbortSignal.timeout(8000)
    });

    // Verifica se a requisição foi bem-sucedida
    if (!resposta.ok) {
        throw new Error("Não foi possível buscar um cachorro.");
    }

    // Converte a resposta da API para um objeto JavaScript
    const dados = await resposta.json();

    // Verifica se a API retornou sucesso
    if (dados.status !== "success") {
        throw new Error("A API não conseguiu encontrar um cachorro.");
    }

    // Retorna o endereço da imagem do cachorro
    return dados.message;
}


// TODO 2: descobrir a raça a partir da URL da imagem.
// Exemplo: https://images.dog.ceo/breeds/hound-afghan/n02088094_1003.jpg
// Resultado esperado: "hound (afghan)"; sem variação, só o nome: "pug"
// Dica: use split("/") e split("-")
// Função responsável por descobrir a raça pela URL da imagem
function extrairRaca(url) {

    // Divide a URL usando a barra como separador
    const partesUrl = url.split("/");

    // Pega o trecho que contém o nome da raça
    const nomeRaca = partesUrl[4];

    // Divide o nome da raça quando existe um hífen
    const partesRaca = nomeRaca.split("-");

    // Verifica se existe uma variação da raça
    if (partesRaca.length > 1) {

        // Junta a raça principal com a variação entre parênteses
        return partesRaca[0] + " (" + partesRaca.slice(1).join(" ") + ")";
    }

    // Se não existir variação, retorna somente o nome da raça
    return partesRaca[0];
}

// TODO 3: sortear a raridade com estas chances:
// comum 70% | raro 20% | épico 8% | lendário 2%
// Dica: Math.random() gera um número entre 0 e 1.
// Retorne um objeto, por exemplo: { classe: "epico", nome: "Épico" }
// As classes do CSS são: comum, raro, epico, lendario
// Função responsável por sortear a raridade do cachorro
function sortearRaridade() {

    // Gera um número aleatório entre 0 e 1
    const numero = Math.random();

    // Verifica em qual faixa o número sorteado está
    if (numero < 0.70) {

        return { classe: "comum", nome: "Comum" };

    } else if (numero < 0.90) {

        return { classe: "raro", nome: "Raro" };

    } else if (numero < 0.98) {

        return { classe: "epico", nome: "Épico" };

    } else {

        return { classe: "lendario", nome: "Lendário" };

    }
}

// Já pronta: espera a imagem carregar antes de revelar a carta
function carregarImagem(url) {
  return new Promise((resolve, reject) => {
    foto.onload = resolve;
    foto.onerror = () => reject(new Error("A imagem não carregou."));
    foto.src = url;
  });
}

// TODO 4: juntar tudo.
// Função responsável por abrir o pacote de cachorro
async function abrirPacote() {

    // Desabilita o botão enquanto o pacote está sendo aberto
    botao.disabled = true;

    // Aplica as classes que deixam a carta fechada e animada
    carta.className = "carta fechada abrindo";

    // Exibe uma mensagem enquanto o pacote está sendo aberto
    mensagem.textContent = "Abrindo...";

    try {

        // Busca a URL de uma imagem de cachorro na API
        const url = await buscarCachorro();

        // Espera a imagem terminar de carregar
        await carregarImagem(url);

        // Descobre a raça do cachorro usando a URL
        const nomeRaca = extrairRaca(url);

        // Sorteia a raridade do cachorro
        const resultadoRaridade = sortearRaridade();

        // Exibe o nome da raça na tela
        raca.textContent = nomeRaca;

        // Exibe a raridade na tela
        raridade.textContent = resultadoRaridade.nome;

        // Define um texto alternativo para a imagem
        foto.alt = "Cachorro da raça " + nomeRaca;

        // Revela a carta e aplica a classe visual da raridade
        carta.className = "carta revelada " + resultadoRaridade.classe;

        // Informa que o pacote foi aberto com sucesso
        mensagem.textContent = "Você encontrou um cachorro!";

    } catch (erro) {

        // Mostra uma mensagem caso aconteça algum problema
        mensagem.textContent = "Ops! Não foi possível abrir o pacote. " + erro.message;

        // Mantém a carta fechada caso aconteça algum erro
        carta.className = "carta fechada";

        // Exibe o erro no console para facilitar a identificação
        console.error(erro);

    } finally {

        // Reabilita o botão, independentemente do resultado
        botao.disabled = false;

    }
}
  // a) desabilite o botão, coloque na carta as classes "carta fechada abrindo"
  //    (carta.className) e mostre "Abrindo..." na mensagem

  // b) busque o cachorro e espere a imagem carregar (carregarImagem)

  // c) preencha raça, raridade e o atributo alt da foto

  // d) revele a carta: carta.className = "carta revelada " + classe da raridade

  // TODO 5: envolva b, c e d em try/catch/finally.
  // - no catch: mensagem clara para o usuário e carta fechada
  // - no finally: reabilite o botão


botao.addEventListener("click", abrirPacote);
