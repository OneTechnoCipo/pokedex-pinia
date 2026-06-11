<script setup lang="ts">
import { usePokedexStore } from '../stores/pokedexStore'
const pokedex = usePokedexStore()
</script>

<template>
  <h1>Todos los Pokémon</h1>
  <ul>
    <li v-for="pokemon in pokedex.allPokemons" :key="pokemon.id">
      {{ pokemon.emoji }} {{ pokemon.name }}

      <RouterLink
        v-if="pokedex.isSeen(pokemon.id)"
        :to="{ name: 'pokemon', params: { id: pokemon.id } }"
      >
        Ver detalle
      </RouterLink>

      <button v-else @click="pokedex.markAsSeen(pokemon.id)">Ver (Desbloquear)</button>
    </li>
  </ul>
</template>
