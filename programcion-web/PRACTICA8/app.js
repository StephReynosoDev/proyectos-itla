require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')

const app = express()

app.use(express.json())

app.use('/auth', require('./routes/authRoutes'))
app.use('/productos', require('./routes/productoRoutes'))

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Conectado a MongoDB')
        app.listen(process.env.PORT || 3000, () => {
            console.log(`Servidor corriendo en puerto ${process.env.PORT || 3000}`)
        })
    })
    .catch(err => console.error('Error al conectar a MongoDB:', err))
