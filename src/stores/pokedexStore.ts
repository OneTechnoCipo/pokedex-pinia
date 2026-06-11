import { defineStore } from 'pinia'
import { POKEMONS } from '../data/pokemons'
import type { Pokemon } from '../types/pokemon'

export const usePokedexStore = defineStore('pokedex', {
  state: () => ({
    allPokemons: POKEMONS as Pokemon[],
    seenIds: [] as number[],
  }),
  getters: {
    seenCount: (state) => state.seenIds.length,
    totalCount: (state) => state.allPokemons.length,
    isSeen:
      (state) =>
      (id: number): boolean =>
        state.seenIds.includes(id),
  },
  actions: {
    markAsSeen(id: number) {
      if (!this.seenIds.includes(id)) {
        this.seenIds.push(id)
      }
    },
  },
})
