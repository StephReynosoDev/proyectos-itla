const Producto = require('../models/Producto')

const obtenerProductos = async (req, res) => {
    try {
        const productos = await Producto.find()
        res.json(productos)
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener productos' })
    }
}

const obtenerProducto = async (req, res) => {
    try {
        const producto = await Producto.findById(req.params.id)
        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }
        res.json(producto)
    } catch (error) {
        res.status(400).json({ mensaje: 'Id no valido' })
    }
}

const crearProducto = async (req, res) => {
    try {
        const producto = await Producto.create(req.body)
        res.status(201).json(producto)
    } catch (error) {
        res.status(400).json({ mensaje: 'Error al crear producto' })
    }
}

const actualizarProducto = async (req, res) => {
    try {
        const producto = await Producto.findByIdAndUpdate(req.params.id, req.body, { new: true })
        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }
        res.json(producto)
    } catch (error) {
        res.status(400).json({ mensaje: 'Id no valido' })
    }
}

const eliminarProducto = async (req, res) => {
    try {
        const producto = await Producto.findByIdAndDelete(req.params.id)
        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }
        res.json({ mensaje: 'Producto eliminado' })
    } catch (error) {
        res.status(400).json({ mensaje: 'Id no valido' })
    }
}

module.exports = { obtenerProductos, obtenerProducto, crearProducto, actualizarProducto, eliminarProducto }
