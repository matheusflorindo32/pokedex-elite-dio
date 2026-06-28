import axios from 'axios'
import type { Pokemon, PokemonListItem, PokemonSpecies, EvolutionChain } from '@/types/pokemon'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://pokeapi.co/api/v2',
  timeout: 10000
})

export class PokemonService {
  static async getPokemonList(limit = 20, offset = 0): Promise<{ results: PokemonListItem[]; count: number }> {
    const { data } = await api.get(`/pokemon?limit=${limit}&offset=${offset}`)
    const results = await Promise.all(
      data.results.map(async (pokemon: { name: string; url: string }) => {
        const id = this.extractId(pokemon.url)
        const details = await this.getPokemonById(id)
        return {
          name: pokemon.name,
          url: pokemon.url,
          id,
          image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
          types: details.types.map((t: { type: { name: string } }) => t.type.name)
        }
      })
    )
    return { results, count: data.count }
  }

  static async getPokemonById(id: number): Promise<Pokemon> {
    const { data } = await api.get(`/pokemon/${id}`)
    return this.mapPokemon(data)
  }

  static async getPokemonByName(name: string): Promise<Pokemon> {
    const { data } = await api.get(`/pokemon/${name.toLowerCase()}`)
    return this.mapPokemon(data)
  }

  static async searchPokemon(query: string): Promise<PokemonListItem[]> {
    try {
      const id = parseInt(query)
      if (!isNaN(id) && id > 0) {
        const pokemon = await this.getPokemonById(id)
        return [{
          name: pokemon.name,
          url: `https://pokeapi.co/api/v2/pokemon/${id}/`,
          id: pokemon.id,
          image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
          types: pokemon.types.map(t => t.name)
        }]
      }
    } catch {
      // Not a valid ID, try name search
    }

    try {
      const pokemon = await this.getPokemonByName(query)
      return [{
        name: pokemon.name,
        url: `https://pokeapi.co/api/v2/pokemon/${pokemon.id}/`,
        id: pokemon.id,
        image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`,
        types: pokemon.types.map(t => t.name)
      }]
    } catch {
      return []
    }
  }

  static async getPokemonSpecies(id: number): Promise<PokemonSpecies> {
    const { data } = await api.get(`/pokemon-species/${id}`)
    const description = data.flavor_text_entries
      .find((entry: { language: { name: string } }) => entry.language.name === 'en')
      ?.flavor_text || 'No description available.'
    
    const evolutionChain = data.evolution_chain?.url
      ? await this.getEvolutionChain(data.evolution_chain.url)
      : null

    return { description, evolutionChain }
  }

  static async getEvolutionChain(url: string): Promise<EvolutionChain> {
    const { data } = await axios.get(url)
    return data
  }

  static async getPokemonByType(type: string): Promise<PokemonListItem[]> {
    const { data } = await api.get(`/type/${type}`)
    return data.pokemon.slice(0, 50).map((p: { pokemon: { name: string; url: string } }) => {
      const id = this.extractId(p.pokemon.url)
      return {
        name: p.pokemon.name,
        url: p.pokemon.url,
        id,
        image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
        types: [type]
      }
    })
  }

  private static mapPokemon(data: any): Pokemon {
    return {
      id: data.id,
      name: data.name,
      image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${data.id}.png`,
      types: data.types.map((t: { type: { name: string; url: string } }) => ({
        name: t.type.name,
        url: t.type.url
      })),
      stats: data.stats.map((s: { stat: { name: string }; base_stat: number }) => ({
        name: s.stat.name,
        value: s.base_stat
      })),
      height: data.height / 10, // Convert to meters
      weight: data.weight / 10, // Convert to kg
      baseExperience: data.base_experience,
      abilities: data.abilities.map((a: { ability: { name: string }; is_hidden: boolean }) => ({
        name: a.ability.name,
        isHidden: a.is_hidden
      })),
      moves: data.moves.slice(0, 10).map((m: { move: { name: string } }) => ({
        name: m.move.name
      })),
      species: data.species.name
    }
  }

  private static extractId(url: string): number {
    const parts = url.split('/')
    return parseInt(parts[parts.length - 2]) || 0
  }
}
