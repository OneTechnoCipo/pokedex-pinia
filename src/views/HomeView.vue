<script setup lang="ts">
import { computed } from 'vue'
import { usePokedexStore } from '../stores/pokedexStore'

const pokedex = usePokedexStore()

// Calculamos el porcentaje para la barra
const progress = computed(() => {
  return (pokedex.seenCount / pokedex.totalCount) * 100
})
</script>

<template>
  <main>
    <h1>Bienvenido a tu Pokédex</h1>

    <div class="progress-container">
      <p>
        Progreso de colección: <strong>{{ progress.toFixed(0) }}%</strong>
      </p>

      <progress :value="pokedex.seenCount" :max="pokedex.totalCount"></progress>

      <p>{{ pokedex.seenCount }} de {{ pokedex.totalCount }} Pokémon vistos.</p>
    </div>

    <RouterLink to="/pokedex" class="btn-link">Ir a la lista para desbloquear</RouterLink>
  </main>
</template>

<style scoped>
.progress-container {
  margin: 20px 0;
  padding: 20px;
  background: white;
  border-radius: 10px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}

progress {
  width: 100%;
  height: 25px;
  border-radius: 10px;
  overflow: hidden;
}

/* Color para navegadores modernos */
progress::-webkit-progress-value {
  background: #42b983;
}
</style>
