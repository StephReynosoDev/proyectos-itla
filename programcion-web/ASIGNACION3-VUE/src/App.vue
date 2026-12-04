<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import ProductoItem from './components/ProductoItem.vue'

interface Producto {
    id: number
    nombre: string
    comprado: boolean
}

const guardado = localStorage.getItem('listaCompra')
const productos = ref<Producto[]>(guardado ? JSON.parse(guardado) : [])
const nuevoProducto = ref('')
const orden = ref('')

watch(productos, () => {
    localStorage.setItem('listaCompra', JSON.stringify(productos.value))
}, { deep: true })

const pendientes = computed(() => productos.value.filter(p => !p.comprado).length)

const listaMostrada = computed(() => {
    const copia = [...productos.value]
    if (orden.value === 'az') {
        copia.sort((a, b) => a.nombre.localeCompare(b.nombre))
    } else if (orden.value === 'za') {
        copia.sort((a, b) => b.nombre.localeCompare(a.nombre))
    }
    return copia
})

function agregar() {
    const nombre = nuevoProducto.value.trim()
    if (nombre === '') {
        return
    }
    productos.value.push({ id: Date.now(), nombre, comprado: false })
    nuevoProducto.value = ''
}

function cambiar(id: number) {
    const producto = productos.value.find(p => p.id === id)
    if (producto) {
        producto.comprado = !producto.comprado
    }
}

function eliminar(id: number) {
    productos.value = productos.value.filter(p => p.id !== id)
}

function ordenar() {
    orden.value = orden.value === 'az' ? 'za' : 'az'
}
</script>

<template>
    <main class="contenedor">
        <h1>Lista de la compra</h1>

        <div class="formulario">
            <input
                v-model="nuevoProducto"
                type="text"
                placeholder="Escribe un producto"
                @keyup.enter="agregar"
            />
            <button class="agregar" @click="agregar">Agregar</button>
        </div>

        <div class="barra">
            <span>{{ pendientes }} pendientes</span>
            <button class="ordenar" @click="ordenar">
                Ordenar {{ orden === 'az' ? 'Z-A' : 'A-Z' }}
            </button>
        </div>

        <ul v-if="listaMostrada.length > 0" class="lista">
            <ProductoItem
                v-for="producto in listaMostrada"
                :key="producto.id"
                :producto="producto"
                @cambiar="cambiar"
                @eliminar="eliminar"
            />
        </ul>
        <p v-else class="vacia">La lista esta vacia</p>
    </main>
</template>

<style scoped>
.contenedor {
    max-width: 480px;
    margin: 40px auto;
    background: white;
    padding: 24px;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

h1 {
    text-align: center;
    margin-top: 0;
}

.formulario {
    display: flex;
    gap: 8px;
}

.formulario input {
    flex: 1;
    padding: 10px;
    border: 1px solid #ccc;
    border-radius: 4px;
}

.agregar,
.ordenar {
    background: #2d7ff9;
    color: white;
    border: none;
    padding: 10px 14px;
    border-radius: 4px;
    cursor: pointer;
}

.agregar:hover,
.ordenar:hover {
    background: #1a63d1;
}

.barra {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 16px 0 8px;
}

.lista {
    list-style: none;
    padding: 0;
    margin: 0;
}

.vacia {
    text-align: center;
    color: #999;
}
</style>
