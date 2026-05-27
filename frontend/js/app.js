// conetcano frontend com backend
const url_api = 'http://localhost:3000/api/usuarios'

//declarando as variaveis globais
const form = document.getElementById('form-usuario')
const inputid = document.getElementById('usuario-id')
const inputnome = document.getElementById('nome')
const inputemail = document.getElementById('email')
const corpotabela = document.getElementById('corpo-tabela')
const btncancelar = document.getElementById('btn-cancelar')

//carregar evento
document.addEventListener('DOMContentLoaded',carregarUsuarios)


//crud

