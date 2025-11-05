# Capacities Extension for Raycast (Windows & macOS)

Extensão do Raycast para pesquisar e gerenciar seu conteúdo do Capacities diretamente do Raycast, agora com suporte completo para Windows!

## ✨ Características

- 🔍 **Pesquisa Global**: Busque em todos os seus espaços do Capacities
- 🚀 **Abertura Rápida**: Abra espaços específicos rapidamente
- 🔗 **Salvar Weblinks**: Adicione links diretamente aos seus espaços
- 📝 **Nota Diária**: Adicione conteúdo à sua nota diária
- 🔄 **Sincronização**: Atualize os dados dos espaços manualmente
- 💻 **Multiplataforma**: Funciona tanto no Windows quanto no macOS

## 📋 Pré-requisitos

- Raycast instalado (beta para Windows ou versão estável para macOS)
- Conta Capacities Pro (a API é um recurso do plano Pro)
- Node.js 18+ (para desenvolvimento)

## 🚀 Instalação

### Para Usuários

1. Abra o Raycast
2. Pesquise por "Store" ou pressione `⌘,` (macOS) / `Alt+,` (Windows)
3. Procure por "Capacities"
4. Clique em "Install"
5. Configure sua API key quando solicitado

### Para Desenvolvedores

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/capacities-raycast-windows.git
cd capacities-raycast-windows

# Instale as dependências
npm install

# Inicie o modo de desenvolvimento
npm run dev
```

## ⚙️ Configuração

### Obter sua API Key

1. Abra o aplicativo Capacities
2. Vá para `Settings > Capacities API`
3. Clique em "Generate Token"
4. Copie o token gerado

### Configurar no Raycast

1. Após instalar a extensão, execute qualquer comando
2. Cole sua API key quando solicitado
3. (Opcional) Personalize a URL da API se necessário

## 🎯 Comandos Disponíveis

### Search Content (`search-content`)
Pesquise em todo o conteúdo dos seus espaços do Capacities.

**Atalho sugerido**: `Alt+Space` → digite "cap" ou "capacities"

**Recursos**:
- Pesquisa em todos os espaços por padrão
- Filtre por espaço específico usando o dropdown
- Filtre por tipo de conteúdo
- Abra o resultado diretamente no Capacities

### Open Space (`open-space`)
Abra rapidamente um dos seus espaços do Capacities.

**Uso**:
1. Execute o comando
2. Selecione o espaço desejado
3. O espaço será aberto no aplicativo Capacities

### Save Weblink (`save-weblink`)
Salve uma URL no seu espaço do Capacities com metadados.

**Campos**:
- URL (obrigatório)
- Espaço de destino
- Título personalizado
- Tags
- Descrição

### Add to Daily Note (`daily-note`)
Adicione texto à sua nota diária.

**Uso**:
1. Execute o comando
2. Selecione o espaço
3. Digite ou cole o conteúdo (suporta Markdown)
4. Adicione tags (opcional)

### Synchronize Data (`sync-data`)
Atualize manualmente a cache de espaços e estruturas.

**Quando usar**:
- Após criar novos espaços
- Após alterar estruturas
- Se os dados parecem desatualizados

## 🐛 Solução de Problemas

### A extensão não encontra meus espaços

Execute o comando "Synchronize Data" para atualizar a cache.

### Erro "Unauthorized"

Verifique se sua API key está correta em `Settings > Extensions > Capacities`.

### Erro "Rate Limit"

A API do Capacities tem limite de requisições. Aguarde alguns segundos e tente novamente.

### No Windows, o Capacities não abre automaticamente

Por enquanto, a abertura automática funciona melhor no macOS. No Windows, você pode precisar copiar o link manualmente.

## 🔧 Desenvolvimento

### Estrutura do Projeto

```
capacities-raycast-windows/
├── src/
│   ├── search-content.tsx    # Comando de pesquisa
│   ├── open-space.tsx         # Comando de abrir espaço
│   ├── save-weblink.tsx       # Comando de salvar link
│   ├── daily-note.tsx         # Comando de nota diária
│   ├── sync-data.tsx          # Comando de sincronização
│   ├── api/
│   │   └── capacities.ts      # Cliente da API
│   ├── hooks/
│   │   └── useSpaces.ts       # Hook para carregar espaços
│   └── types.ts               # Definições de tipos
├── assets/
│   └── icon.png               # Ícone da extensão
├── package.json
├── tsconfig.json
└── README.md
```

### Scripts Disponíveis

```bash
# Desenvolvimento com hot reload
npm run dev

# Build de produção
npm run build

# Lint do código
npm run lint

# Fix automático de lint
npm run fix-lint

# Publicar na Store
npm run publish
```

### Testando no Windows

1. Instale o Raycast Windows Beta
2. Clone este repositório
3. Execute `npm install`
4. Execute `npm run dev`
5. No Raycast, procure por "Import Extension"
6. Selecione a pasta do projeto

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:

1. Fazer fork do projeto
2. Criar uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abrir um Pull Request

## 📝 Changelog

### v1.0.0 (2025-11-05)
- ✨ Suporte inicial para Windows
- ✨ Pesquisa global de conteúdo
- ✨ Abertura de espaços
- ✨ Salvamento de weblinks
- ✨ Adição à nota diária
- ✨ Sincronização manual de dados

## 📄 Licença

MIT License - veja o arquivo [LICENSE](LICENSE) para detalhes.

## 🙏 Agradecimentos

- Time do [Capacities](https://capacities.io/) pela excelente API
- [Steffen Bleifuß](https://github.com/steffenble) pela implementação original no macOS
- Comunidade do Raycast pelos recursos e documentação

## 🔗 Links Úteis

- [Documentação da API do Capacities](https://docs.capacities.io/developer/api)
- [Documentação do Raycast](https://developers.raycast.com)
- [Raycast Store](https://www.raycast.com/store)
- [Capacities App](https://capacities.io/)

## 📧 Suporte

- Para problemas com a extensão: [Abra uma issue](../../issues)
- Para questões sobre a API do Capacities: [Capacities Support](https://capacities.io/support)
- Para questões sobre o Raycast: [Raycast Support](https://raycast.com/support)
