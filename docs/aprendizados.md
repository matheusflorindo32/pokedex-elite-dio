# 📚 Aprendizados — Pokédex Elite DIO

> Este documento registra o que aprendi durante o desenvolvimento deste projeto.

---

## 🎨 Vue 3 Composition API

### O que aprendi
- `setup()` como padrão principal
- `ref()` vs `reactive()` — quando usar cada
- `computed()` para derived state
- `watch()` e `watchEffect()` para side effects
- Lifecycle hooks (`onMounted`, `onUnmounted`)

### Exemplo prático
```typescript
const { pokemons, loading, error, fetchPokemons } = usePokemon()
// Lógica encapsulada, reutilizável, testável
```

---

## 🔵 TypeScript

### O que aprendi
- Interfaces para contratos de API
- Generics para reutilização
- Type guards para narrowing
- Module augmentation quando necessário

### Dificuldades superadas
- Tipagem de props no Vue (defineProps<Props>)
- Tipagem de emits (defineEmits)
- Tipagem de stores Pinia

---

## 🗄️ Pinia

### O que aprendi
- Stores como funções (Setup Stores)
- Persistência com LocalStorage
- Computed properties em stores
- Composição de stores

### Por que não Vuex?
- Mais simples, menos boilerplate
- Melhor suporte TypeScript
- Composition API nativa

---

## 🎣 Composables

### O que aprendi
- Extrair lógica reutilizável
- Manter estado local quando possível
- Retornar apenas o necessário
- Nomenclatura: `use[Feature]`

### usePokemon()
- Busca, filtros, loading, erro em um só lugar
- Reutilizado em PokemonList, Favorites, Compare

---

## 🌐 Consumo de API

### O que aprendi
- Axios interceptors para headers comuns
- Error handling padronizado
- Cancelamento de requests (AbortController)
- Transformação de dados na service layer

### PokéAPI
- RESTful, bem documentada
- Rate limiting generoso
- Sprites em CDN
- GraphQL disponível (não usado)

---

## 🎨 Tailwind CSS

### O que aprendi
- Utility-first é rápido
- Design tokens via config
- Componentes com `@apply` quando necessário
- Responsive design com prefixes
- Dark mode com `dark:` (preparado)

### Design System
- Cores: tokens do projeto (pokemon-blue, etc.)
- Sombras: card, card-hover, glow
- Espaçamentos: consistente
- Tipografia: Inter, pesos definidos

---

## ♿ Acessibilidade

### O que aprendi
- Alt text em TODAS as imagens
- ARIA labels em botões interativos
- Contraste mínimo WCAG AA
- Navegação por teclado
- Focus visible styles

### Implementações
```vue
<img :src="pokemon.image" :alt="`Imagem oficial de ${pokemon.name}`" />
<button :aria-label="favorites.isFavorite(id) ? 'Remover favorito' : 'Adicionar favorito'">
```

---

## 📱 Responsividade

### O que aprendi
- Mobile-first é mais simples
- Breakpoints do Tailwind são suficientes
- Grid vs Flex: quando usar cada
- Touch targets mínimos 44px

### Breakpoints usados
- `sm:` (640px) — tablet
- `md:` (768px) — desktop pequeno
- `lg:` (1024px) — desktop
- `xl:` (1280px) — wide

---

## 🚀 Performance

### O que aprendi
- Lazy loading nativo de imagens
- Debounce em inputs de busca
- Code splitting por rota
- Memoização com computed

### Métricas
- Lighthouse: 95+ Performance
- FCP: < 1.5s
- LCP: < 2.5s
- CLS: < 0.1

---

## 🏗️ Arquitetura Limpa

### O que aprendi
- Separar concerns é investimento
- Composables > mixins
- Services > chamadas diretas na view
- Props down, events up

### Estrutura ideal
```
Pages (orquestração)
  ↓
Components (UI)
  ↓
Composables (lógica)
  ↓
Services (API)
```

---

## 🧪 Testes

### O que aprendi
- Vitest é rápido
- Testar composables é diferente de componentes
- Mocks de API com MSW
- Coverage é métrica, não objetivo

### O que testar primeiro
1. Services (lógica pura)
2. Composables (estado)
3. Components (interação)
4. E2E (fluxo completo)

---

## 📝 Documentação

### O que aprendi
- README é o primeiro contato
- Mermaid é poderoso para diagramas
- Badges transmitem confiança
- Screenshots vendem o projeto

---

## 🎯 DIO e Portfólio

### O que aprendi
- Desafios práticos > teoria
- GitHub é currículo vivo
- Documentar aprendizados é diferencial
- Deploy funcional é obrigatório

### Diferenciais deste projeto
- TypeScript (muitos usam JS)
- Tests (muitos ignoram)
- Acessibilidade (muitos esquecem)
- Responsividade (muitos fazem mal)
- Documentação (muitos não fazem)

---

## 🚀 Próximos passos

- [ ] Testes E2E com Cypress
- [ ] Backend próprio para cache
- [ ] PWA com offline support
- [ ] Dark mode toggle
- [ ] Internacionalização
- [ ] Animações avançadas

---

*Documento atualizado em: 2026-06-28*
*Por: Matheus Florindo de Deus*
