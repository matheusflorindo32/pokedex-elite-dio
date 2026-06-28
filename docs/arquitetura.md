# 🏗️ Arquitetura — Pokédex Elite DIO

## Visão Geral

Este documento descreve a arquitetura do projeto, decisões técnicas e padrões adotados.

## Princípios

1. **Separação de responsabilidades** — cada camada faz uma coisa
2. **Composição sobre herança** — Composition API do Vue 3
3. **Reutilização** — composables e componentes genéricos
4. **Tipagem forte** — TypeScript em todo o projeto
5. **Performance** — lazy loading, debounce, code splitting

## Camadas

```
┌─────────────────────────────────────────┐
│  PAGES (Views)                          │
│  Home, PokemonList, PokemonDetail, etc  │
├─────────────────────────────────────────┤
│  COMPONENTS (UI)                        │
│  PokemonCard, SearchBar, StatsBar, etc │
├─────────────────────────────────────────┤
│  COMPOSABLES (Lógica)                   │
│  usePokemon() — busca, filtros, estado  │
├─────────────────────────────────────────┤
│  SERVICES (API)                         │
│  PokemonService — Axios + PokéAPI      │
├─────────────────────────────────────────┤
│  STORES (Estado Global)                 │
│  Pinia — favoritos + LocalStorage      │
└─────────────────────────────────────────┘
```

## Fluxo de Dados

1. **Usuário** interage com **Component**
2. **Component** chama **Composable** ou **Store**
3. **Composable** chama **Service**
4. **Service** faz HTTP para **PokéAPI**
5. **Resposta** sobe pela cadeia até renderizar

## Decisões Técnicas

| Decisão | Motivo |
|---------|--------|
| Vue 3 Composition API | Código mais limpo, reutilizável, tipado |
| Pinia (não Vuex) | Mais simples, TypeScript-friendly, boa DX |
| Axios (não fetch) | Interceptors, timeout, cancelamento |
| Tailwind (não CSS modules) | Velocidade, consistência, design tokens |
| PokéAPI (não backend próprio) | Foco no frontend, dados confiáveis |
| LocalStorage (não DB) | Simplicidade, offline-first favoritos |

## Padrões de Componentes

### Nomenclatura
- `PascalCase` para componentes
- `camelCase` para composables, funções, variáveis
- `UPPER_SNAKE_CASE` para constantes

### Estrutura de arquivo
```vue
<script setup lang="ts">
// 1. Imports
// 2. Types/Interfaces
// 3. Props/Emits
// 4. Reactive state
// 5. Computed
// 6. Methods
// 7. Lifecycle hooks
</script>

<template>
  // Estrutura semântica
</template>

<style scoped>
  // Apenas quando necessário
</style>
```

## Roteamento

| Rota | Componente | Lazy |
|------|-----------|------|
| `/` | Home | Não (landing) |
| `/pokemon` | PokemonList | Sim |
| `/pokemon/:id` | PokemonDetail | Sim |
| `/favorites` | Favorites | Sim |
| `/compare` | Compare | Sim |
| `/about` | About | Sim |

## Estado Global

### Favoritos (Pinia)
```typescript
interface FavoritesState {
  favorites: number[]  // IDs dos Pokémon
}

// Persistência automática via LocalStorage
```

## Tratamento de Erro

- **Service**: try/catch + throw
- **Composable**: catch + set error ref
- **Component**: renderiza ErrorMessage
- **Global**: Vue error handler (futuro)

## Performance

- Imagens: lazy loading (`loading="lazy"`)
- Busca: debounce 400ms
- Paginação: carregamento progressivo
- Bundle: lazy loading de páginas
- Cache: LocalStorage para favoritos

## Segurança

- Sem chaves de API (PokéAPI é pública)
- Sanitização de inputs via tipagem
- Validated routes (404 para IDs inválidos)

---

*Documento viverá e evoluirá com o projeto.*
