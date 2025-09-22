'use strict'

/**************************************************************************************
 * Objetivo: Arquivos de funções para gerenciar a API de estados e cidades  
 * Data: 15/09/2025
 * Nome: João Victor Santos de Moraes
 * Versão: 1.0
**************************************************************************************/

//Importe do arquivo de estados e cidades
var dados = require('./estados_cidades.js')

const MESSAGE_ERROR = {
    status: false,
    status_code: 500,
    development: "Gustavo Mathias Flor Dorotério"
}

const MESSAGE_SUCESS = {
    status: true,
    status_code: 200,
    development: "João Victor Santos de Moraes",
    versão: "1.0"
}

//Retorna todos os estados
const getAllEstados = () => {
    //Variável base para o cabeçalho da API
    let message = {
        status: true,
        status_code: 200,
        development: "João Victor Santos de Moraes",
        uf: []
    }

    //Loop utilizando o forEach
    dados.listaDeEstados.estados.forEach((dado) => {
        message.uf.push(dado.sigla)
    })

    //Para adicionar um elemento novo no JSON
    message.quantidade = message.uf.length

    //Para deletar um elemendo no JSON
    // delete message.status

    if (message.uf.length > 0) {
        return message //Verdadeira 200

    } else {
        return MESSAGE_ERROR //Falsa 500

    }
}

//Retorna um estado pesquisando pela sigla
const getEstadoBySigla = (sigla) => {
    //Mensagem padão de sucesso puxando os atributos da CONST MESSAGE_SUCESS
    let message = {}

    message.status = MESSAGE_SUCESS.status
    message.status_code = MESSAGE_SUCESS.status_code
    message.development = MESSAGE_SUCESS.development

    //Find para encontrar em específico o estado pela sigla digitada
    let estado = dados.listaDeEstados.estados.find(item => item.sigla == sigla)

    if (estado == undefined) {
        return MESSAGE_ERROR

    } else {
        //Array que armazenará os dados necessários 
        let dadosEstado = {
            uf: estado.sigla,
            descricao: estado.nome,
            capital: estado.capital,
            regiao: estado.regiao
        }
        message.estado = dadosEstado
        return message
    }

}

//Retorna a capital referente a um estado pesquisando pela sigla
const getCapitalBySigla = (sigla) => {
    let message = {}

    message.status = MESSAGE_SUCESS.status
    message.status_code = MESSAGE_SUCESS.status_code
    message.development = MESSAGE_SUCESS.development

    let capital = dados.listaDeEstados.estados.find(item => item.sigla == sigla)

    if (capital == undefined) {
        return MESSAGE_ERROR

    } else {
        let dadosCapital = {
            uf: capital.sigla,
            descricao: capital.nome,
            capital: capital.capital
        }
        message.capital = dadosCapital
        return message

    }

}

//Retorna uma lista de estados pesquisando pela região
const getEstadosByRegiao = (regiaoParams) => {
    let message = {}

    message.status = MESSAGE_SUCESS.status
    message.status_code = MESSAGE_SUCESS.status_code
    message.development = MESSAGE_SUCESS.development

    let estadosRegiao = {
        regiao: regiaoParams,
        estados: []
    }

    //ForEach para varrer todo o array obtendo os atributos de TODOS os estados de determinada região
    dados.listaDeEstados.estados.forEach((item) => {
        if (item.regiao == regiaoParams) {
            let dadosRegiao = {
                uf: item.sigla,
                descricao: item.nome
            }
            estadosRegiao.estados.push(dadosRegiao)
        }
    })

    if (estadosRegiao.estados.length <= 0) {
        return MESSAGE_ERROR

    } else {
        message.dados_regiao = estadosRegiao
        return message

    }
}

//Retorna uma lista de estados referente as capitais do país
const getVerifyCapitalDoPais = () => {
    let message = {}

    message.status = MESSAGE_SUCESS.status
    message.status_code = MESSAGE_SUCESS.status_code
    message.development = MESSAGE_SUCESS.development

    let capitais = []

    dados.listaDeEstados.estados.forEach((item) => {
        if (item.capital_pais != undefined) {
            let capital = {
                capital_atual: item.capital_pais.capital,
                uf: item.sigla,
                descricao: item.nome,
                capital: item.capital,
                regiao: item.regiao,
                capital_pais_ano_inicio: item.capital_pais.ano_inicio,
                capital_pais_ano_termino: item.capital_pais.ano_fim
            }
            capitais.push(capital)
        }
    })

    if (capitais <= 0) {
        return MESSAGE_ERROR

    } else {
        message.capitais = capitais
        return message
    }

}

//Retorna uma lista de cidades pesquisando pela sigla do estado
const getCidadesBySigla = (sigla) => {
    let message = {}

    message.status = MESSAGE_SUCESS.status
    message.status_code = MESSAGE_SUCESS.status_code
    message.development = MESSAGE_SUCESS.development

    let estado = dados.listaDeEstados.estados.find(item => item.sigla == sigla)

    if (estado != undefined) {
        let dados_cidades = {
            uf: estado.sigla,
            descricao: estado.nome,
            quantidade_cidades: estado.cidades.length,
        }

        let nomeCidades = []

        for (let i = 0; i < estado.cidades.length; i++) {
            nomeCidades.push(estado.cidades[i]["nome"])

        }
        dados_cidades.cidades = nomeCidades

        message.cidades_do_estado = dados_cidades
        return message

    } else {
        return MESSAGE_ERROR

    }

}

module.exports = {
    getAllEstados,
    getEstadoBySigla,
    getCapitalBySigla,
    getEstadosByRegiao,
    getVerifyCapitalDoPais,
    getCidadesBySigla
}