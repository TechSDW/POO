const personagem1 = {
    nome: "Steve Rogers",
    codinome: "Capitão América",
    armaPrincipal: "Escudo",
    armaSecundaria: "",
    velocidade: 37,
    força: 54,
    resistencia: 71,
    descriçao: function(){
        return "Nome do personagem: " + this.nome + "\n" +
               "Codinome do personagem: " + this.codinome + "\n" +
               "Arma principal: " + this.armaPrincipal + "\n" +
               "Arma secundária: " + this.armaSecundaria + "\n" +
               "Nível de foça: " + this.força + "\n" +
               "Nível de velocidade: " + this.velocidade + "\n" +
               "Nível de resistência: " + this.resistencia
    }
}

const personagem2 = {
    nome: "Tony Stark",
    codinome: "Capitão Homem de ferro",
    armaPrincipal: "Armadura",
    armaSecundaria: "",
    velocidade: 42,
    força: 68,
    resistencia: 50,
    descriçao: function(){
        return "Nome do personagem: " + this.nome + "\n" +
               "Codinome do personagem: " + this.codinome + "\n" +
               "Arma principal: " + this.armaPrincipal + "\n" +
               "Arma secundária: " + this.armaSecundaria + "\n" +
               "Nível de foça: " + this.força + "\n" +
               "Nível de velocidade: " + this.velocidade + "\n" +
               "Nível de resistência: " + this.resistencia
    }
}

const personagem3 = {
    nome: "Bruce Banner",
    codinome: "Hulk",
    armaPrincipal: "Raiva",
    armaSecundaria: "",
    velocidade: 1,
    força: 89,
    resistencia: 92,
    descriçao: function(){
        return "Nome do personagem: " + this.nome + "\n" +
               "Codinome do personagem: " + this.codinome + "\n" +
               "Arma principal: " + this.armaPrincipal + "\n" +
               "Arma secundária: " + this.armaSecundaria + "\n" +
               "Nível de foça: " + this.força + "\n" +
               "Nível de velocidade: " + this.velocidade + "\n" +
               "Nível de resistência: " + this.resistencia
    }
}

const personagem4 = {
    nome: "Peter Parker",
    codinome: "Homem aranha",
    armaPrincipal: "Poderes de aranha",
    armaSecundaria: "",
    velocidade: 100,
    força: 100,
    resistencia: 100,
    descriçao: function(){
        return "Nome do personagem: " + this.nome + "\n" +
               "Codinome do personagem: " + this.codinome + "\n" +
               "Arma principal: " + this.armaPrincipal + "\n" +
               "Arma secundária: " + this.armaSecundaria + "\n" +
               "Nível de foça: " + this.força + "\n" +
               "Nível de velocidade: " + this.velocidade + "\n" +
               "Nível de resistência: " + this.resistencia
    }
}

const personagem5 = {
    nome: "Johnny Blaze",
    codinome: "Motoqueiro Fantasma",
    armaPrincipal: "Moto",
    armaSecundaria: "",
    velocidade: 95,
    força: 32,
    resistencia: 25,
    descriçao: function(){
        return "Nome do personagem: " + this.nome + "\n" +
               "Codinome do personagem: " + this.codinome + "\n" +
               "Arma principal: " + this.armaPrincipal + "\n" +
               "Arma secundária: " + this.armaSecundaria + "\n" +
               "Nível de foça: " + this.força + "\n" +
               "Nível de velocidade: " + this.velocidade + "\n" +
               "Nível de resistência: " + this.resistencia
    }
}

const personagem6 = {
    nome: "Thor",
    codinome: "Thor",
    armaPrincipal: "Martelo",
    armaSecundaria: "Machado",
    velocidade: 31,
    força: 45,
    resistencia: 24,
    descriçao: function(){
        return "Nome do personagem: " + this.nome + "\n" +
               "Codinome do personagem: " + this.codinome + "\n" +
               "Arma principal: " + this.armaPrincipal + "\n" +
               "Arma secundária: " + this.armaSecundaria + "\n" +
               "Nível de foça: " + this.força + "\n" +
               "Nível de velocidade: " + this.velocidade + "\n" +
               "Nível de resistência: " + this.resistencia
    }
}

const personagem7 = {
    nome: "Benjamin Jacob",
    codinome: "Coisa",
    armaPrincipal: "Escudo",
    armaSecundaria: "",
    velocidade: 0,
    força: 57,
    resistencia: 81,
    descriçao: function(){
        return "Nome do personagem: " + this.nome + "\n" +
               "Codinome do personagem: " + this.codinome + "\n" +
               "Arma principal: " + this.armaPrincipal + "\n" +
               "Arma secundária: " + this.armaSecundaria + "\n" +
               "Nível de foça: " + this.força + "\n" +
               "Nível de velocidade: " + this.velocidade + "\n" +
               "Nível de resistência: " + this.resistencia
    }
}

const personagem8 = {
    nome: "Thanos",
    codinome: "Thanos",
    armaPrincipal: "Manopla do destino",
    armaSecundaria: "",
    velocidade: 1,
    força: 73,
    resistencia: 94,
    descriçao: function(){
        return "Nome do personagem: " + this.nome + "\n" +
               "Codinome do personagem: " + this.codinome + "\n" +
               "Arma principal: " + this.armaPrincipal + "\n" +
               "Arma secundária: " + this.armaSecundaria + "\n" +
               "Nível de foça: " + this.força + "\n" +
               "Nível de velocidade: " + this.velocidade + "\n" +
               "Nível de resistência: " + this.resistencia
    }
}

const personagens = [personagem1, personagem2, personagem3, personagem4, personagem5, personagem6, personagem7, personagem8]

function verificaçao(primeiro_pers, segundo_pers){
    vitorias = 0

    for (let atributo in primeiro_pers){
        if (atributo == "força" || atributo == "velocidade" || atributo == "resistencia"){
            if (primeiro_pers[atributo] > segundo_pers[atributo]){
                vitorias += 1
            }
        }
    }

    if(vitorias > 1){
        return "O vencedor foi o: \n" + primeiro_pers.descriçao()
    }
    else if (vitorias == 1){
        return "O vencedor foi o: \n" + segundo_pers.descriçao()
    }
    return console.log("Empate")
}

console.log(verificaçao(personagem1, personagem2))