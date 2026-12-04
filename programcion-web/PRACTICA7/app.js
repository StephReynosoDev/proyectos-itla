require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const Producto = require('./models/Producto')

const app = express()
app.use(express.json())

// conexion a la base de datos con la uri del .env
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('Conectado a MongoDB'))
    .catch(error => console.log('Error al conectar a MongoDB: ' + error.message))

app.get('/productos', async (req, res) => {
    try {
        const productos = await Producto.find()
        res.json(productos)
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al listar los productos' })
    }
})

app.get('/productos/:id', async (req, res) => {
    try {
        const producto = await Producto.findById(req.params.id)
        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }
        res.json(producto)
    } catch (error) {
        res.status(400).json({ mensaje: 'Id no valido' })
    }
})

app.post('/productos', async (req, res) => {
    try {
        const { nombre, descripcion, precio } = req.body
        // el precio puede ser 0, por eso no se valida con !precio
        if (!nombre || !descripcion || precio === undefined || precio === '') {
            return res.status(400).json({ mensaje: 'Todos los campos son obligatorios' })
        }
        const nuevoProducto = await Producto.create({
            nombre,
            descripcion,
            precio: parseFloat(precio)
        })
        res.status(201).json(nuevoProducto)
    } catch (error) {
        res.status(400).json({ mensaje: error.message })
    }
})

app.put('/productos/:id', async (req, res) => {
    try {
        const { nombre, descripcion, precio } = req.body
        if (!nombre || !descripcion || precio === undefined || precio === '') {
            return res.status(400).json({ mensaje: 'Todos los campos son obligatorios' })
        }
        const producto = await Producto.findByIdAndUpdate(
            req.params.id,
            { nombre, descripcion, precio: parseFloat(precio) },
            { new: true, runValidators: true }
        )
        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }
        res.json(producto)
    } catch (error) {
        res.status(400).json({ mensaje: error.message })
    }
})

app.delete('/productos/:id', async (req, res) => {
    try {
        const producto = await Producto.findByIdAndDelete(req.params.id)
        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }
        res.json({ mensaje: 'Producto eliminado', producto })
    } catch (error) {
        res.status(400).json({ mensaje: 'Id no valido' })
    }
})

const puerto = process.env.PORT || 3000
app.listen(puerto, () => {
    console.log('Servidor corriendo en http://localhost:' + puerto)
})
