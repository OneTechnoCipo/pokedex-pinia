<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { usePokedexStore } from '../stores/pokedexStore'

const route = useRoute()
const pokedex = usePokedexStore()
const pokemon = computed(() => pokedex.allPokemons.find((p) => p.id === Number(route.params.id)))
</script>

<template>
  <div v-if="pokemon">
    <h1>{{ pokemon.emoji }} {{ pokemon.name }}</h1>
    <p><strong>Tipo:</strong> {{ pokemon.type }}</p>
    <p>{{ pokemon.description }}</p>
    <RouterLink to="/pokedex">« Volver</RouterLink>
  </div>
</template>
