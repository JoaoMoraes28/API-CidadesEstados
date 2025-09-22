'use strict'

/**************************************************************************************
 * Objetivo: Endpoints referentes a API de estados e cidades  
 * Data: 15/09/2025
 * Nome: João Victor Santos de Moraes
 * Versão: 1.0
 * 
 * Observações: Instalação do Express, Cors, Body-Parser
 * npm install express --save
 * npm install cors --save
 * npm install body-parser --save
**************************************************************************************/
const express = require('express') //Resposnável pela API
const cors = require('cors') //Responsável pelas permissões da API(app)
const bodyParser = require('body-parser') //Responsável por gerenciar a chegada dos dados da API com front

const funcoes = require('./modulo/funcoes.js')

//Retorna a porta do servidor atual ou colocamos uma porta local
const PORT = process.PORT || 8080

//Criando uma instância de uma classe do Expree
const app = express()

//Configuração de permissões
app.use((request, response, next) => {
    response.header('Access-Control-Allow-Origin', '*')//Servidor de origem da API
    response.header('Access-Control-Allow-Methods', 'GET')//Verbos permitidos na API
    //Carrega as configurações do CORS da API
    app.use(cors())
    next()//Próximo, carregar os próximos endpoints
})

//Request -> Chegada de dados na API
//Response -> Retorno de dados na API

//Endpoints
app.listen(PORT, () => {
    console.log('API aguardando requisições...')
})

app.get('/v1/estados', (request, response) => {
    //Pesquisa na função de estados
    let estados = funcoes.getAllEstados()

    //Retorna os status e o json 
    response.status(estados.status_code)
    response.json(estados)
})

app.get('/v1/estado/:sigla', (request, response) => {
    let sigla = request.params.sigla
    sigla = sigla.toUpperCase()
    let estado = funcoes.getEstadoBySigla(sigla)

    response.status(estado.status_code)
    response.json(estado)
})

app.get('/v1/capital/:sigla', (request, response) => {
    let sigla = request.params.sigla
    sigla = sigla.toUpperCase()
    let capital = funcoes.getCapitalBySigla(sigla)

    response.status(capital.status_code)
    response.json(capital)
})

app.get('/v1/estados/:regiao', (request, response) => {
    let regiao = request.params.regiao
    let estadosRegiao = funcoes.getEstadosByRegiao(regiao)

    response.status(estadosRegiao.status_code)
    response.json(estadosRegiao)
})

app.get('/v1/capitais', (request, response) => {
    let capitais = funcoes.getVerifyCapitalDoPais()

    response.status(capitais.status_code)
    response.json(capitais)
})

app.get('/v1/cidades/:sigla', (request, response) => {
    let sigla = request.params.sigla
    sigla = sigla.toUpperCase()
    let cidades = funcoes.getCidadesBySigla(sigla)

    response.status(cidades.status_code)
    response.json(cidades)
})