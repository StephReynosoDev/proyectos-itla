const express = require('express')
const router = express.Router()
const { obtenerProductos, obtenerProducto, crearProducto, actualizarProducto, eliminarProducto } = require('../controllers/productoController')
const verificarToken = require('../middlewares/auth')

router.get('/', obtenerProductos)
router.get('/:id', obtenerProducto)
router.post('/', verificarToken, crearProducto)
router.put('/:id', verificarToken, actualizarProducto)
router.delete('/:id', verificarToken, eliminarProducto)

module.exports = router
