require('dotenv').config()
const express = require('express')
const cors = require('cors')
const rotasusuarios = require('./routes')

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())

app.use('/api',rotasusuarios)

app.listen(PORT, ()=>{
    console.log(`Servidor backend rodando em http://localhost:${PORT}`)
})