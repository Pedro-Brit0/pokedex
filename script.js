const url = "https://pokeapi.co/api/v2/pokemon?limit=20"


//sem esse async o chamado não funciona
// a api tem que chamar a resposta direto de algum lugar (BD), fazendo assim a chamada não é sincronizada
async function chamaApi() {
    console.time("processamento");
    iniciarCarregando()
    try {
        //sem esse await o chamado não funciona
        //diz para esperar a resposta da api
        const resp = await fetch(url)
        if (resp.status === 200) {
            //se conexão estiver ok transforma a conexão em objeto
            const obj = await resp.json()
            // a baixo transformei os resultados que a api dava em uma varialvel chamda resul para ficar mais facil de trabalhar
            let resul = obj.results // essa linha não sai


            // Daqui para cima só chamo a api e entro nela, entro na parte dos resuldadps para logo embaixo acessar a url de cada pokemon
            // Daqui para baixo eu estou pegando outras informações como: id, nome e etc


            // o for...of foi usado no lugar do foreach pois ele respeita o await
            for (let r of resul) {
                // acessando a url de cada pokemon, nessa url contem, nome, id, golpes, imagem e etc
                let urld = r.url


                const resp2 = await fetch(urld)
                if (resp2.status === 200) {
                    const obj2 = await resp2.json()

                    // para o id
                    let idpk = obj2.id
                    // console.log(obj2.id)

                    // para o nome
                    let namepk = obj2.name
                    // console.log(obj2.name)

                    // para a imagem / usei aqui em colchetes pois o metodo do ponto não aceita hifen
                    let imagepk = obj2["sprites"]["other"]["official-artwork"].front_default
                    // console.log(obj2["sprites"]["other"]["official-artwork"].front_default)

                    // todos juntos
                    // console.log(obj2.id + " " + obj2.name + " " + obj2["sprites"]["other"]["official-artwork"].front_default)
                    criarCard(idpk, namepk, imagepk)
                }
            }
        }
    } finally {
        finalizarCarregando()
    }
    console.timeEnd("processamento");
}

function criarCard(id, nome, imagem) {
    // selecio a grid de cards
    let cards = document.querySelector(".cards")
    //console.log(cards)
    //faz a card
    let card = document.createElement("div")
    cards.appendChild(card);
    card.classList.add("card")
    //adiciona a imagem do pokemon
    let imgpk = document.createElement("img")
    card.prepend(imgpk)
    imgpk.classList.add("pkimg")
    imgpk.src = imagem
    //adiciona o id do pokemon
    let numpk = document.createElement("p")
    imgpk.after(numpk)
    numpk.classList.add("nump")
    numpk.innerText = "#" + String(id).padStart(3, "0");
    //adiciona o nome do pokemon
    let nompk = document.createElement("p")
    numpk.after(nompk)
    nompk.classList.add("nomp")
    nompk.innerText = nome
}

//Uma function fala o que vai acontecer
//Um addEventListener fala onde e quando vai acontecer
async function pesquisa() {
    const urlp = "https://pokeapi.co/api/v2/pokemon/"
    //seleciona o input
    let pesqt = document.querySelector(".pesq")
    //seleciona o que o usuario digitou
    pesq = pesqt.value
    //deixa tudo sem espaço e minusculo
    resulp = urlp + pesq.trim().toLowerCase()
    if (pesq.trim() == "") {
        limpar()
        return
    }
    iniciarCarregando()
    try {
        //coloquei o resulp pois é a url direta do pokemon que o usuario digitou
        const respp = await fetch(resulp)
        if (respp.status === 200) {
            const objp = await respp.json()
            // para o id
            let idpk2 = objp.id
            // console.log(obj2.id)
            // para o nome
            let namepk2 = objp.name
            // console.log(obj2.name)
            // para a imagem / usei aqui em colchetes pois o metodo do ponto não aceita hifen
            let imagepk2 = objp["sprites"]["other"]["official-artwork"].front_default
            // console.log(obj2["sprites"]["other"]["official-artwork"].front_default)

            let cards = document.querySelector(".cards")
            cards.replaceChildren();
            criarCard(idpk2, namepk2, imagepk2)

            let menerro = document.querySelector(".error")
            menerro.innerHTML = ""
        } else {
            let cards = document.querySelector(".cards")
            cards.replaceChildren();
            //seleciono o p que da a mensagem de erro
            let menerro = document.querySelector(".error")
            //dou a mensagem de erro
            menerro.innerHTML = "Digite um nome válido"
        }
    } finally {
        finalizarCarregando()
    }
}


function limpar() {
    //limpa  os cards
    let cards = document.querySelector(".cards")
    cards.replaceChildren();
    let pesqt = document.querySelector(".pesq")
    //limpa o input
    pesqt.value = ""
    chamaApi();
}

function finalizarCarregando() {
    //seleciona a mensagem de carregar
    let mencar = document.querySelector(".carrega")
    //faz ela desaparecer
    mencar.style.display = "none"
    //selecionei o botão de pesquisa
    let btnp = document.querySelector(".pesquisar")
    //selecionei o botão de limpar
    let btnl = document.querySelector(".limpar")
    //deixa eles abilitados
    btnl.disabled = false
    btnp.disabled = false
}

function iniciarCarregando() {
    //seleciona a mensagem de carregar
    let mencar = document.querySelector(".carrega")
    //faz ela aparecer
    mencar.style.display = "flex"
    //selecionei o botão de pesquisa
    let btnp = document.querySelector(".pesquisar")
    //selecionei o botão de limpar
    let btnl = document.querySelector(".limpar")
    //deixa eles desabilitados
    btnl.disabled = true
    btnp.disabled = true
}



chamaApi()
let eventp = document.querySelector(".pesquisar")
eventp.addEventListener("click", pesquisa)
let eventl = document.querySelector(".limpar")
eventl.addEventListener("click", limpar)