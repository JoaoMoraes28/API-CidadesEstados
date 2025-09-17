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

let MESSAGE_SUCESS = {
    status: true,
    status_code: 200,
    development: "João Victor Santos de Moraes",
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
    let message = MESSAGE_SUCESS

    let estado = dados.listaDeEstados.estados.find(item => item.sigla == sigla)

    if (estado == undefined) {
        return MESSAGE_ERROR

    } else {
        delete estado.cidades
        message.estado = estado
        return message
    }

}

//Retorna a capital referente a um estado pesquisando pela sigla
const getCapitalBySigla = (sigla) => {
    let message = MESSAGE_SUCESS

    let capital = dados.listaDeEstados.estados.find(item => item.sigla == sigla)

    if (capital == undefined) {
        return MESSAGE_ERROR

    } else {
        delete capital.regiao && delete capital.cidades
        message.capital = capital
        return message

    }

}

//Retorna uma lista de estados pesquisando pela região
const getEstadosByRegiao = (regiao) => {
    let message = MESSAGE_SUCESS

    let estadosRegiao = []

    dados.listaDeEstados.estados.forEach((item) => {
        if (item.regiao == regiao) {
            delete item.cidades
            delete item.capital_pais
            delete item.regiao
            delete item.capital
            estadosRegiao.push(item)
        }
    })

    if (estadosRegiao.length <= 0) {
        return MESSAGE_ERROR

    } else {
        message.dados_regiao = estadosRegiao
        return message

    }
}

//Retorna uma lista de estados referente as capitais do país
const getVerifyCapitalDoPais = () => {

}

//Retorna uma lista de cidades pesquisando pela sigla do estado
const getCidadesBySigla = (sigla) => {

}

module.exports = {
    getAllEstados,
    getEstadoBySigla,
    getCapitalBySigla,
    getEstadosByRegiao
}