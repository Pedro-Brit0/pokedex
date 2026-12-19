//calcula quantos pokemons vão aparecer na tela
let totpk = 0

//sem esse async o chamado não funciona
// a api tem que chamar a resposta direto de algum lugar (BD), fazendo assim a chamada não é sincronizada
async function chamaApi() {
    // o &offset= diz para pular itens, antes de começar a mostrar, fazendo o botão de carregar mais funcionar. Pois fala assim "mostre os 20, mas pule 0" e depois mostre os 20, mas pule 20" e assim por diante
    const url = "https://pokeapi.co/api/v2/pokemon?limit=20" + "&offset=" + totpk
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

            await pegadad(resul)

            //seleciono o p que da a mensagem de erro
            let menerro = document.querySelector(".error")
            //dou a mensagem de erro, nesse caso limpo
            menerro.innerHTML = ""
            totpk = totpk + 20
        } else {
            //seleciono o p que da a mensagem de erro
            let menerro = document.querySelector(".error")
            //dou a mensagem de erro
            menerro.innerHTML = "Ops, estamos com alguns problemas. Volte mais tarde"
        }
    } catch (erra) {
        //seleciono o p que da a mensagem de erro
        let menerro = document.querySelector(".error")
        //dou a mensagem de erro
        menerro.innerHTML = "Erro na conexão"
        console.error(erra)
    } finally {
        finalizarCarregando()
        carmai.disabled = false
    }
    console.timeEnd("processamento");
}

async function pegadad(resu) {
    // o for...of foi usado no lugar do foreach pois ele respeita o await
    for (let r of resu) {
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

            //para o tipo1
            let tipo1 = obj2.types[0].type.name;
            // console.log(tipo1)

            //para altura
            let altpk = obj2.height
            altpk = altpk / 10
            //console.log(altpk)

            //para peso
            let pesopk = obj2.weight
            pesopk = pesopk / 10
            //console.log(pesopk)

            //para as abilidades
            let ablpk = obj2.abilities.map(f => f.ability.name).join(", ")
            // console.log(ablpk)

            //para todos os tipos
            let tipos = obj2.types.map(f => f.type.name).join(", ")
            // console.log(tipos)

            criarCard(idpk, namepk, imagepk, tipo1, altpk, pesopk, ablpk, tipos)
        }
    }
}

function criarCard(id, nome, imagem, typo, altura, peso, abilidades, typos) {
    // selecio a grid de cards
    let cards = document.querySelector(".cards")
    //console.log(cards)
    //faz a card
    let card = document.createElement("div")
    cards.appendChild(card);
    if (typo == "bug") {
        card.classList.add("cardbug")
    } else if (typo == "dark") {
        card.classList.add("carddark")
    } else if (typo == "normal") {
        card.classList.add("cardnormal")
    } else if (typo == "fire") {
        card.classList.add("cardfire")
    } else if (typo == "water") {
        card.classList.add("cardwater")
    } else if (typo == "electric") {
        card.classList.add("cardelectric")
    } else if (typo == "grass") {
        card.classList.add("cardgrass")
    } else if (typo == "ice") {
        card.classList.add("cardice")
    } else if (typo == "fighting") {
        card.classList.add("cardfighting")
    } else if (typo == "poison") {
        card.classList.add("cardpoison")
    } else if (typo == "ground") {
        card.classList.add("cardground")
    } else if (typo == "flying") {
        card.classList.add("cardflying")
    } else if (typo == "psychic") {
        card.classList.add("cardpsychic")
    } else if (typo == "rock") {
        card.classList.add("cardrock")
    } else if (typo == "ghost") {
        card.classList.add("cardghost")
    } else if (typo == "dragon") {
        card.classList.add("carddragon")
    } else if (typo == "steel") {
        card.classList.add("cardsteel")
    } else if (typo == "fairy") {
        card.classList.add("cardfairy")
    }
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

    card.addEventListener("click", () => abrirJanela(imagem, id, nome, typos, abilidades, peso, altura))

}

//Uma function fala o que vai acontecer
//Um addEventListener fala onde e quando vai acontecer
async function pesquisa() {
    const urlp = "https://pokeapi.co/api/v2/pokemon/"
    //seleciona o input
    let pesqt = document.querySelector(".pesq")
    //seleciona o que o usuario digitou
    const pesq = pesqt.value
    //deixa tudo sem espaço e minusculo
    const resulp = urlp + pesq.trim().toLowerCase()
    if (pesq.trim() == "") {
        limpar()
        return
    }
    iniciarCarregando()
    tipo.selectedIndex = 0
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
            let tipo1 = objp.types[0].type.name;
            //para altura
            let altpk = objp.height
            altpk = altpk / 10
            //console.log(altpk)
            //para peso
            let pesopk = objp.weight
            pesopk = pesopk / 10
            //console.log(pesopk)
            //para as abilidades
            let ablpk = objp.abilities.map(f => f.ability.name).join(", ")
            // console.log(ablpk)
            //para todos os tipos
            let tipos = objp.types.map(f => f.type.name).join(", ")
            // console.log(tipos)



            let cards = document.querySelector(".cards")
            //deixa tudo dentro da div cards vazio
            cards.replaceChildren();
            criarCard(idpk2, namepk2, imagepk2, tipo1, altpk, pesopk, ablpk, tipos)

            let menerro = document.querySelector(".error")
            menerro.innerHTML = ""
        } else if (respp.status === 404) {
            let cards = document.querySelector(".cards")
            //deixa tudo dentro da div cards vazio
            cards.replaceChildren();
            //seleciono o p que da a mensagem de erro
            let menerro = document.querySelector(".error")
            //dou a mensagem de erro
            menerro.innerHTML = "Você digitou um nome inválido"
        } else {
            let cards = document.querySelector(".cards")
            //deixa tudo dentro da div cards vazio
            cards.replaceChildren();
            //seleciono o p que da a mensagem de erro
            let menerro = document.querySelector(".error")
            //dou a mensagem de erro
            menerro.innerHTML = "Ops, estamos com alguns problemas. Volte mais tarde"
        }
    } catch (erra) {
        let cards = document.querySelector(".cards")
        //deixa tudo dentro da div cards vazio
        cards.replaceChildren();
        //seleciono o p que da a mensagem de erro
        let menerro = document.querySelector(".error")
        //dou a mensagem de erro
        menerro.innerHTML = "Erro na conexão"
        console.error(erra)
    } finally {
        finalizarCarregando()
    }
}


function limpar() {
    //limpa  os cards
    let cards = document.querySelector(".cards")
    //deixa tudo dentro da div cards vazio
    cards.replaceChildren();
    let pesqt = document.querySelector(".pesq")
    //limpa o input
    pesqt.value = ""
    tipo.selectedIndex = 0
    totpk = 0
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
    tipo.disabled = false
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
    carmai.disabled = true
    tipo.disabled = true
}

function carmais() {
    chamaApi()
}


async function seltipo() {
    const urlf = "https://pokeapi.co/api/v2/type/"

    // selecionei a combobox peguei o valor dela
    let combox = document.querySelector("#tipos")
    let valcbx = combox.value
    let resulf = urlf + valcbx
    if (valcbx == "top") {
        limpar()
        return
    }
    iniciarCarregando()
    try {
        const respf = await fetch(resulf)
        if (respf.status === 200) {
            const objtf = await respf.json()
            let objf = objtf.pokemon.map(item => item.pokemon);

            //limpa  os cards
            let cards = document.querySelector(".cards")
            //deixa tudo dentro da div cards vazio
            cards.replaceChildren();
            let menerro = document.querySelector(".error")
            menerro.innerHTML = ""

            await pegadad(objf.slice(0, 20))

        } else {
            let cards = document.querySelector(".cards")
            //deixa tudo dentro da div cards vazio
            cards.replaceChildren();
            //seleciono o p que da a mensagem de erro
            let menerro = document.querySelector(".error")
            //dou a mensagem de erro
            menerro.innerHTML = "Ops, estamos com alguns problemas. Volte mais tarde"
        }
    } catch (erra) {
        let cards = document.querySelector(".cards")
        //deixa tudo dentro da div cards vazio
        cards.replaceChildren();
        //seleciono o p que da a mensagem de erro
        let menerro = document.querySelector(".error")
        //dou a mensagem de erro
        menerro.innerHTML = "Erro na conexão"
        console.error(erra)
    } finally {
        finalizarCarregando()
    }
}


function abrirJanela(imagem, id, nome, typos, abilidades, peso, altura) {
    //Area do dialog, aqui vai aparecer as especificações do pokemon, mas vai vim algumas coisas que ja tavem

    let dialog = document.querySelector(".extra")
    dialog.replaceChildren()

    let imgpk = document.createElement("img")
    dialog.prepend(imgpk)
    imgpk.classList.add("pkimg")
    imgpk.src = imagem

    let numpk = document.createElement("p")
    imgpk.after(numpk)
    numpk.classList.add("numpd")
    numpk.innerText = "ID:# " + String(id).padStart(3, "0");

    let nompk = document.createElement("p")
    numpk.after(nompk)
    nompk.classList.add("nompd")
    nompk.innerText = "Nome: " + nome

    let tipopk = document.createElement("p")
    nompk.after(tipopk)
    tipopk.innerText = "Tipagem: " + typos

    let ablpk = document.createElement("p")
    tipopk.after(ablpk)
    ablpk.innerText = "Abilidades: " + abilidades

    let pesopk = document.createElement("p")
    ablpk.after(pesopk)
    pesopk.innerText = "Peso: " + peso + " kg"

    let alturapk = document.createElement("p")
    pesopk.after(alturapk)
    alturapk.innerText = "Altura: " + altura + " m"

    let butt = document.createElement("button")
    alturapk.after(butt)
    butt.innerText = "Fechar"
    butt.classList.add("fechar")
    butt.addEventListener("click", () => dialog.close())

    dialog.showModal()
}

let eventp = document.querySelector(".pesquisar")
eventp.addEventListener("click", pesquisa)
let eventl = document.querySelector(".limpar")
eventl.addEventListener("click", limpar)
let carmai = document.querySelector(".carmais")
carmai.addEventListener("click", carmais)
let tipo = document.querySelector("#tipos")
tipo.addEventListener("change", seltipo)
chamaApi()