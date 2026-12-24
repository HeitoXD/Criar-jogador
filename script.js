// Geral das habilidades:
const goleiro = {
    geralto: ["Elasticidade", "Reflexos", "Manejo de bola", "Equilíbrio"],
    germedio: ["Interceptação", "Passe", "Lançamento", "Visão de jogo", "Agilidade", "Velocidade", "Desarme", "Finalização", "Controle de bola"],
    gerbaixo: ["Marcação", "Carrinho", "Cobrança de falta", "Cruzamento", "Cobrança de pênalti", "Cabeçeio", "Chute colocado", "Drible", "Fintas"]
}

const defensor = {
    geralto: ["Marcação", "Interceptação", "Cabeçeio", "Carrinho", "Desarme", "Agilidade", "Equilíbrio", "Velocidade", "Controle de bola"],
    germedio: ["Visão de jogo", "Cobrança de pênalti", "Fintas", "Chute colocado", "Drible", "Passe", "Lançamento", "Cruzamento", "Cobrança de falta", "Finalização"],
    gerbaixo: ["Elasticidade", "Reflexos", "Manejo de bola"]
}

const meio_campo = {
    geralto: ["Marcação", "Interceptação", "Visão de jogo", "Chute colocado", "Cruzamento", "Lançamento", "Agilidade", "Desarme", "Passe", "Fintas", "Controle de bola", "Cobrança de falta", "Equilíbrio", "Velocidade", "Drible", "Finalização"],
    germedio: ["Carrinho", "Cabeçeio", "Cobrança de pênalti"],
    gerbaixo: ["Elasticidade", "Reflexos", "Manejo de bola"]
}

const ataque = {
    geralto: ["Cobrança de falta", "Visão de jogo", "Cruzamento", "Lançamento", "Passe", "Cobrança de pênalti", "Cabeçeio", "Chute colocado", "Finalização", "Controle de bola", "Agilidade", "Equilíbrio", "Fintas", "Velocidade", "Drible"],
    germedio: ["Desarme", "Marcação", "Interceptação"],
    gerbaixo: ["Elasticidade", "Reflexos", "Manejo de bola", "Carrinho"]
}

// Geral dos playstyles

const playstyle_goleiro = {
    geralto: ["Capitão", "Chute forte", "Muralha", "Saida do gol", "Goleiro-linha"],
    germedio: ["Especialista em trivela", "Ladrão de bola", "Cabeceador nato", "Mestre das curva"],
    gerbaixo: ["Malabarista", "Velocista", "Tiki-Taka"]
}

const playstyle_defensor = {
    geralto: ["Cabeceador nato", "Muralha", "Capitão", "Ladrão de bola", "Velocista", "Chute forte"],
    germedio: ["Mestre das curva", "Tiki-Taka", "Especialista em trivela", "Malabarista"],
    gerbaixo: ["Saida do gol", "Goleiro-linha"]
}

const playstyle_meio_campo = {
    geralto: ["Tiki-Taka", "Malabarista", "Ladrão de bola", "Capitão", "Velocista"],
    germedio: ["Mestre das curva", "Chute forte", "Cabeceador nato", "Muralha", "Especialista em trivela"],
    gerbaixo: ["Saida do gol", "Goleiro-linha"]
}

const playstyle_ataque = {
    geralto: ["Tiki-Taka", "Velocista", "Especialista em trivela", "Cabeceador nato", "Malabarista", "Ladrão de bola", "Capitão", "Chute forte"],
    germedio: ["Muralha"],
    gerbaixo: ["Saida do gol", "Goleiro-linha"]
}

// posições
const area_defesa = ["ZAG", "LIB", "LD", "LE", "ALD", "ALE"]
const area_meio = ["MC", "ME", "MD", "MEI", "VOL"]
const area_ataque = ["PE", "PD", "SA", "CA"]

// Entrada abaixo:
const nome = document.getElementById("nome")
const idade = document.getElementById("idade")
const altura = document.getElementById("altura")
const nacionalidade = document.getElementById("nacionalidade")
const pe = document.getElementById("pe")
const numero = document.getElementById("numero")
const posicao = document.getElementById("posicao")
const habilidade = document.getElementById("habilidade")
const playstyle = document.getElementById("playstyle")

// Saída abaixo:
const saida_nome = document.getElementById("nome-jogador")
const saida_idade = document.getElementById("idade-carta")
const saida_posicao = document.getElementById("posicao-carta")
const saida_numero = document.getElementById("numero-carta")
const saida_altura = document.getElementById("altura-carta")
const saida_pe = document.getElementById("pe-carta")
const saida_habilidade = document.getElementById("habilidade-carta")
const saida_playstyle = document.getElementById("plastyle-carta")
const saida_nacionalidade = document.getElementById("nacionalidade-saida")
const saida_geral = document.getElementById("geral")


// Eventos:
nome.addEventListener("input", function () {
    if (nome.value == "") {
        saida_nome.textContent = "Nome"
        return
    }
    saida_nome.textContent = nome.value
})

idade.addEventListener("input", function () {
    if (idade.value == "") {
        saida_idade.textContent = "Idade"
        return
    }

    if (idade.value.length < 3) {
        saida_idade.textContent = (`${idade.value} anos`)
    }
})

posicao.addEventListener("input", function () {
    if (posicao.value == "") {
        saida_posicao.textContent = "Posição"
        return
    }
    saida_posicao.textContent = posicao.value
})

numero.addEventListener("input", function () {
    if (numero.value == "") {
        saida_numero.textContent = 0
        return
    }

    if (numero.value.length < 3) {
        saida_numero.textContent = numero.value
    }
})

altura.addEventListener("input", function () {
    if (altura.value == "") {
        saida_altura.textContent = "Altura"
        return
    }

    if (altura.value < 1.00 || altura.value > 2.50) {
        saida_altura.textContent = "Inválida"
        return
    }

    if (altura.value.length < 5) {
        saida_altura.textContent = (`${altura.value} m`)
    }
})

pe.addEventListener("input", function () {
    saida_pe.textContent = pe.value
})

habilidade.addEventListener("input", function () {
    saida_habilidade.textContent = habilidade.value
})

playstyle.addEventListener("input", function () {
    saida_playstyle.textContent = playstyle.value
})

nacionalidade.addEventListener("input", function () {
    if (nacionalidade.value == "brasil") {
        saida_nacionalidade.src = "imagens/brasil.png"
    }
    else if (nacionalidade.value == "argentina") {
        saida_nacionalidade.src = "imagens/argentina.png"
    } else if (nacionalidade.value == "franca") {
        saida_nacionalidade.src = "imagens/franca.png"
    } else if (nacionalidade.value == "espanha") {
        saida_nacionalidade.src = "imagens/espanha.png"
    } else if (nacionalidade.value == "irlanda") {
        saida_nacionalidade.src = "imagens/irlanda.png"
    } else if (nacionalidade.value == "reino-unido") {
        saida_nacionalidade.src = "imagens/reino-unido.png"
    } else if (nacionalidade.value == "russia") {
        saida_nacionalidade.src = "imagens/russia.png"
    } else if (nacionalidade.value == "usa") {
        saida_nacionalidade.src = "imagens/usa.png"
    }
})

// Funções

function calcular() {
    let over = 60
    const habilidade_jogador = habilidade.value
    const playstyle_jogador = playstyle.value
    const valorAltura = Number(altura.value)
    if (posicao.value == "GOL") {
        if (goleiro.geralto.includes(habilidade_jogador)) {
            over += 18
        } else if (goleiro.germedio.includes(habilidade_jogador)) {
            over += 9
        } else if (goleiro.gerbaixo.includes(habilidade_jogador)) {
            over += 4
        }

        if (playstyle_goleiro.geralto.includes(playstyle_jogador)) {
            over += 18
        } else if (playstyle_goleiro.germedio.includes(playstyle_jogador)) {
            over += 9
        } else if (playstyle_goleiro.gerbaixo.includes(playstyle_jogador)) {
            over += 4
        }
    }

    if (area_defesa.includes(posicao.value)) {
        if (defensor.geralto.includes(habilidade_jogador)) {
            over += 18
        } else if (defensor.germedio.includes(habilidade_jogador)) {
            over += 9
        } else if (defensor.gerbaixo.includes(habilidade_jogador)) {
            over += 4
        }

        if (playstyle_defensor.geralto.includes(playstyle_jogador)) {
            over += 18
        } else if (playstyle_defensor.germedio.includes(playstyle_jogador)) {
            over += 9
        } else if (playstyle_defensor.gerbaixo.includes(playstyle_jogador)) {
            over += 4
        }
    }

    if (area_meio.includes(posicao.value)) {
        if (meio_campo.geralto.includes(habilidade_jogador)) {
            over += 18
        } else if (meio_campo.germedio.includes(habilidade_jogador)) {
            over += 9
        } else if (meio_campo.gerbaixo.includes(habilidade_jogador)) {
            over += 4
        }

        if (playstyle_meio_campo.geralto.includes(playstyle_jogador)) {
            over += 18
        } else if (playstyle_meio_campo.germedio.includes(playstyle_jogador)) {
            over += 9
        } else if (playstyle_meio_campo.gerbaixo.includes(playstyle_jogador)) {
            over += 4
        }
    }

    if (area_ataque.includes(posicao.value)) {
        if (ataque.geralto.includes(habilidade_jogador)) {
            over += 18
        } else if (ataque.germedio.includes(habilidade_jogador)) {
            over += 9
        } else if (ataque.gerbaixo.includes(habilidade_jogador)) {
            over += 4
        }

        if (playstyle_ataque.geralto.includes(playstyle_jogador)) {
            over += 18
        } else if (playstyle_ataque.germedio.includes(playstyle_jogador)) {
            over += 9
        } else if (playstyle_ataque.gerbaixo.includes(playstyle_jogador)) {
            over += 4
        }
    }

    if (altura.value != "") {
        if (valorAltura < 1 || valorAltura > 2.5) {
            over -= 5
        } else {
            if (valorAltura >= 2.00) {
                over += 1
            }
            if (valorAltura >= 1.8) {
                over += 1
            }
            if (valorAltura >= 1.5) {
                over += 1
            }
        }

    }

    saida_geral.textContent = over
}

function reiniciar() {
    nome.value = ""
    idade.value = ""
    posicao.value = "base"
    numero.value = ""
    altura.value = ""
    pe.value = "base"
    habilidade.value = "base"
    playstyle.value = "base"
    nacionalidade.value = "base"
    
    saida_nome.textContent = "Nome"
    saida_idade.textContent = "Idade"
    saida_posicao.textContent = "Posição"
    saida_numero.textContent = "0"
    saida_altura.textContent = "Altura"
    saida_pe.textContent = "Melhor pé"
    saida_habilidade.textContent = "Melhor Habildade"
    saida_playstyle.textContent = "Melhor Playstyle"
    saida_geral.textContent = "60"
    saida_nacionalidade.src = "imagens/silhueta-bandeira.png"
}