# 🤝 Contribuindo com Pokédex Elite DIO

Obrigado por considerar contribuir! Este projeto foi criado como desafio da DIO, mas melhorias são bem-vindas.

## 📋 Como contribuir

### 1. Fork e Clone

```bash
# Fork no GitHub, depois:
git clone https://github.com/seu-username/pokedex-elite-dio.git
cd pokedex-elite-dio
npm install
```

### 2. Branch

```bash
# Crie uma branch para sua feature
git checkout -b feature/nome-da-feature
# ou
git checkout -b fix/nome-do-bug
```

### 3. Desenvolva

- Siga os padrões de código existentes
- Use TypeScript (não JS puro)
- Adicione tipos para novas props
- Mantenha acessibilidade (ARIA labels, alt text)
- Teste em mobile e desktop

### 4. Commit

```bash
# Mensagens em português ou inglês
git commit -m "feat: adiciona busca por tipo"
git commit -m "fix: corrige loading infinito em detalhes"
git commit -m "docs: atualiza README com novos screenshots"
```

### 5. Push e PR

```bash
git push origin feature/nome-da-feature
```

Abra um Pull Request no GitHub.

## 📐 Padrões de Código

### Vue 3 + TypeScript

```vue
<script setup lang="ts">
// Props tipadas
interface Props {
  pokemon: Pokemon
}

const props = defineProps<Props>()

// Emits tipados
const emit = defineEmits<{
  select: [id: number]
}>()

// Composables
const { loading, error } = usePokemon()
</script>
```

### Nomenclatura

| Tipo | Padrão | Exemplo |
|------|--------|---------|
| Componente | PascalCase | `PokemonCard.vue` |
| Composable | camelCase | `usePokemon.ts` |
| Service | PascalCase | `PokemonService.ts` |
| Store | camelCase | `favorites.ts` |
| Type/Interface | PascalCase | `Pokemon.ts` |
| Constante | UPPER_SNAKE | `TYPE_COLORS` |
| Função | camelCase | `fetchPokemon()` |
| Variável | camelCase | `isLoading` |

### Estilo

- 2 espaços para indentação
- Sem ponto e vírgula (Prettier)
- Aspas simples para strings
- Trailing comma
- Máximo 100 caracteres por linha

## 🧪 Testes

```bash
# Rode os testes antes de commitar
npm run test
npm run lint
npm run type-check
```

## 🎯 Áreas de contribuição

- [ ] Testes unitários e E2E
- [ ] PWA (service worker, offline)
- [ ] Dark mode
- [ ] Internacionalização
- [ ] Animações avançadas
- [ ] Backend próximo (cache, analytics)
- [ ] Performance (lazy loading, prefetch)

## 📞 Dúvidas?

Abra uma [issue](https://github.com/matheusflorindo32/pokedex-elite-dio/issues) ou entre em contato:
- GitHub: [@matheusflorindo32](https://github.com/matheusflorindo32)
- LinkedIn: [Matheus Florindo](https://linkedin.com/in/matheus-florindo-de-deus-b953b017a)

---

*Obrigado por contribuir! ⚡*
