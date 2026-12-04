<script setup lang="ts">
defineProps<{
    producto: { id: number; nombre: string; comprado: boolean }
}>()

const emit = defineEmits<{
    (e: 'cambiar', id: number): void
    (e: 'eliminar', id: number): void
}>()
</script>

<template>
    <li class="item">
        <input
            type="checkbox"
            :checked="producto.comprado"
            @change="emit('cambiar', producto.id)"
        />
        <span :class="{ comprado: producto.comprado }">{{ producto.nombre }}</span>
        <button class="eliminar" @click="emit('eliminar', producto.id)">Eliminar</button>
    </li>
</template>

<style scoped>
.item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 12px;
    border-bottom: 1px solid #e3e6ec;
}

.item span {
    flex: 1;
}

.comprado {
    text-decoration: line-through;
    color: #999;
}

.eliminar {
    background: #e74c3c;
    color: white;
    border: none;
    padding: 6px 10px;
    border-radius: 4px;
    cursor: pointer;
}

.eliminar:hover {
    background: #c0392b;
}
</style>
