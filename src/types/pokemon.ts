export interface Pokemon {
  id: number
  name: string
  image: string
  types: PokemonType[]
  stats: PokemonStat[]
  height: number
  weight: number
  baseExperience: number
  abilities: PokemonAbility[]
  moves: PokemonMove[]
  species: string
}

export interface PokemonType {
  name: string
  url: string
}

export interface PokemonStat {
  name: string
  value: number
}

export interface PokemonAbility {
  name: string
  isHidden: boolean
}

export interface PokemonMove {
  name: string
}

export interface PokemonListItem {
  name: string
  url: string
  id: number
  image: string
  types: string[]
}

export interface PokemonSpecies {
  description: string
  evolutionChain: EvolutionChain | null
}

export interface EvolutionChain {
  chain: EvolutionNode
}

export interface EvolutionNode {
  species: { name: string; url: string }
  evolvesTo: EvolutionNode[]
}

export interface PokemonTypeInfo {
  name: string
  color: string
  icon: string
}

export const TYPE_COLORS: Record<string, string> = {
  normal: 'bg-pokemon-type-normal',
  fire: 'bg-pokemon-type-fire',
  water: 'bg-pokemon-type-water',
  electric: 'bg-pokemon-type-electric',
  grass: 'bg-pokemon-type-grass',
  ice: 'bg-pokemon-type-ice',
  fighting: 'bg-pokemon-type-fighting',
  poison: 'bg-pokemon-type-poison',
  ground: 'bg-pokemon-type-ground',
  flying: 'bg-pokemon-type-flying',
  psychic: 'bg-pokemon-type-psychic',
  bug: 'bg-pokemon-type-bug',
  rock: 'bg-pokemon-type-rock',
  ghost: 'bg-pokemon-type-ghost',
  dragon: 'bg-pokemon-type-dragon',
  dark: 'bg-pokemon-type-dark',
  steel: 'bg-pokemon-type-steel',
  fairy: 'bg-pokemon-type-fairy'
}

export const TYPE_BG_COLORS: Record<string, string> = {
  normal: '#A8A878',
  fire: '#F08030',
  water: '#6890F0',
  electric: '#F8D030',
  grass: '#78C850',
  ice: '#98D8D8',
  fighting: '#C03028',
  poison: '#A040A0',
  ground: '#E0C068',
  flying: '#A890F0',
  psychic: '#F85888',
  bug: '#A8B820',
  rock: '#B8A038',
  ghost: '#705898',
  dragon: '#7038F8',
  dark: '#705848',
  steel: '#B8B8D0',
  fairy: '#EE99AC'
}
