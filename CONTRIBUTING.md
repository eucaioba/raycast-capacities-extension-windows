# Guia de Contribuição

Obrigado por considerar contribuir para a extensão Capacities do Raycast! 🎉

## 🤝 Como Contribuir

### Reportar Bugs

1. Verifique se o bug já foi reportado nas [Issues](../../issues)
2. Se não, abra uma nova issue com:
   - Descrição clara do problema
   - Passos para reproduzir
   - Comportamento esperado vs. atual
   - Screenshots (se aplicável)
   - Informações do sistema (OS, Raycast version, etc.)

### Sugerir Melhorias

1. Abra uma issue com a tag `enhancement`
2. Descreva claramente a funcionalidade desejada
3. Explique por que seria útil
4. Se possível, sugira uma implementação

### Pull Requests

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Add: Minha nova feature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request

## 📝 Convenções de Código

### TypeScript

- Use TypeScript estrito
- Defina tipos explícitos sempre que possível
- Evite `any` - use `unknown` quando necessário
- Documente funções públicas com JSDoc

```typescript
/**
 * Searches content across Capacities spaces
 * @param options - Search parameters
 * @returns Array of search results
 */
async function searchContent(options: SearchOptions): Promise<CapacitiesSearchResult[]> {
  // implementation
}
```

### React/Raycast

- Use functional components
- Prefira hooks ao invés de classes
- Mantenha componentes pequenos e focados
- Use `useState` e `useEffect` apropriadamente

```typescript
export default function MyCommand() {
  const [data, setData] = useState<DataType[]>([]);
  const { isLoading } = useSpaces();
  
  return (
    <List isLoading={isLoading}>
      {/* content */}
    </List>
  );
}
```

### Nomes

- **Arquivos**: kebab-case (`search-content.tsx`)
- **Componentes**: PascalCase (`SearchContent`)
- **Funções**: camelCase (`searchContent`)
- **Constantes**: UPPER_SNAKE_CASE (`API_BASE_URL`)
- **Interfaces/Types**: PascalCase (`CapacitiesSpace`)

### Commits

Siga a convenção [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: Add search by tags
fix: Resolve deep link issue on Windows
docs: Update installation instructions
style: Format code with Prettier
refactor: Simplify API client
test: Add unit tests for search
chore: Update dependencies
```

## 🧪 Testes

Antes de submeter um PR:

1. Execute o linter:
   ```bash
   npm run lint
   ```

2. Corrija erros automaticamente:
   ```bash
   npm run fix-lint
   ```

3. Teste a build:
   ```bash
   npm run build
   ```

4. Teste manualmente no Raycast:
   - Todos os comandos devem funcionar
   - Não deve haver erros no console
   - A UX deve ser fluida

## 📚 Estrutura do Projeto

```
src/
├── api/
│   └── capacities.ts     # Cliente da API
├── hooks/
│   └── useSpaces.ts      # Hook reutilizável
├── utils/                # Utilitários (se necessário)
├── types.ts              # Definições de tipos
├── search-content.tsx    # Comando de pesquisa
├── open-space.tsx        # Comando de abrir espaço
├── save-weblink.tsx      # Comando de salvar link
├── daily-note.tsx        # Comando de nota diária
└── sync-data.tsx         # Comando de sincronização
```

## 🎨 Design Guidelines

### UI/UX

- Mantenha consistência com outras extensões Raycast
- Use ícones do `@raycast/api` quando possível
- Forneça feedback visual para todas as ações
- Mostre estados de loading apropriadamente
- Trate erros graciosamente

### Acessibilidade

- Textos descritivos em placeholders
- Tooltips informativos
- Atalhos de teclado intuitivos
- Mensagens de erro claras

### Performance

- Use cache quando apropriado
- Implemente debouncing para buscas
- Minimize chamadas à API
- Carregue dados sob demanda

## 🐛 Debug

### Ferramentas

1. **Raycast Developer Console**:
   - Abra Raycast
   - Digite "Developer Console"
   - Veja logs em tempo real

2. **VS Code**:
   - Use breakpoints
   - Inspecione variáveis
   - Step through do código

### Logs

```typescript
// Debug logs
console.log("Debug info:", data);
console.error("Error occurred:", error);

// Toast para usuário
await showToast({
  style: Toast.Style.Failure,
  title: "Error",
  message: error.message,
});
```

## 📦 Dependências

### Adicionar Dependências

1. Avalie se realmente necessário
2. Prefira dependências leves
3. Verifique compatibilidade com Raycast
4. Documente no PR

```bash
npm install nome-da-dependencia
```

### Dependências Permitidas

- `@raycast/api` - Core API (required)
- `@raycast/utils` - Utilitários oficiais
- `node-fetch` - HTTP requests (já incluído)

### Evite

- Dependências grandes (> 1MB)
- Bibliotecas com muitas sub-dependências
- Pacotes não mantidos
- Funcionalidades que o Raycast já oferece

## 🔐 Segurança

### API Keys

- NUNCA commite API keys
- Use `getPreferenceValues()` do Raycast
- Keys devem ser configuradas pelo usuário

### Dados Sensíveis

- Não logue dados sensíveis
- Use HTTPS para todas as requisições
- Respeite a privacidade do usuário

## 📖 Documentação

Ao adicionar features, atualize:

- [ ] README.md
- [ ] CHANGELOG.md
- [ ] JSDoc nos códigos
- [ ] Comentários inline quando necessário
- [ ] Tipos TypeScript

## ✅ Checklist do PR

Antes de submeter, certifique-se:

- [ ] O código compila sem erros
- [ ] Lint passa sem warnings
- [ ] Testei todas as funcionalidades
- [ ] Atualizei a documentação
- [ ] Adicionei/atualizei tipos TypeScript
- [ ] Segui as convenções de código
- [ ] A descrição do PR é clara
- [ ] Linkei issues relacionadas (se houver)

## 🎓 Recursos

- [Raycast API Docs](https://developers.raycast.com)
- [Capacities API Docs](https://docs.capacities.io/developer/api)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React Hooks](https://react.dev/reference/react)

## 💬 Dúvidas?

Se tiver dúvidas:

1. Verifique a [documentação](../../)
2. Procure em [issues fechadas](../../issues?q=is%3Aissue+is%3Aclosed)
3. Abra uma nova issue com a tag `question`
4. Entre no [Discord do Raycast](https://raycast.com/community)

## 🙏 Agradecimentos

Obrigado por contribuir! Toda ajuda é bem-vinda, desde correções de typos até novas funcionalidades. 

**Happy coding! 🚀**
