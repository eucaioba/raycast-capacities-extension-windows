# Guia de Instalação e Uso no Windows

Este guia fornece instruções específicas para usar a extensão Capacities no Raycast Windows Beta.

## 📋 Pré-requisitos Windows

1. **Windows 10/11** (versão 1809 ou superior)
2. **Raycast Windows Beta** - [Participe da waitlist](https://www.raycast.com/windows)
3. **Node.js 18+** (apenas para desenvolvimento) - [Download](https://nodejs.org/)
4. **Capacities Pro** - A API é um recurso do plano Pro

## 🚀 Instalação Rápida (Usuários)

### Método 1: Via Raycast Store (Recomendado)

1. Pressione `Alt + Space` para abrir o Raycast
2. Digite "store" e pressione Enter
3. Procure por "Capacities"
4. Clique em "Install Extension"
5. Configure sua API key quando solicitado

### Método 2: Import Manual (Desenvolvedores)

```powershell
# Clone o repositório
git clone https://github.com/seu-usuario/capacities-raycast-windows.git
cd capacities-raycast-windows

# Instale as dependências
npm install

# Inicie o desenvolvimento
npm run dev
```

Depois, no Raycast:
1. Pressione `Alt + Space`
2. Digite "Import Extension"
3. Selecione a pasta do projeto
4. A extensão será carregada automaticamente

## ⚙️ Configuração

### Obter API Key do Capacities

1. Abra o aplicativo Capacities Desktop
2. Clique no menu (≡) no canto superior esquerdo
3. Vá para `Settings` (Configurações)
4. Clique em `Capacities API`
5. Clique em `Generate Token`
6. **Copie o token** (você não poderá vê-lo novamente!)

### Configurar no Raycast

1. Pressione `Alt + Space` para abrir o Raycast
2. Digite "Capacities" e selecione qualquer comando
3. Na primeira execução, você verá um prompt para a API key
4. Cole sua API key e pressione Enter
5. Pronto! A extensão está configurada

### Alterar Configurações

1. Pressione `Alt + Space`
2. Digite "Extensions" ou `Alt + ,`
3. Procure por "Capacities"
4. Clique no ícone de engrenagem (⚙️)
5. Edite a API Key ou outras configurações

## 💡 Dicas para Windows

### Atalhos de Teclado

| Ação | Atalho |
|------|--------|
| Abrir Raycast | `Alt + Space` (padrão) |
| Copiar resultado | `Ctrl + C` |
| Abrir configurações | `Alt + ,` |
| Fechar Raycast | `Esc` |

### Abertura de Links no Windows

No Windows, os deep links do Capacities podem não funcionar automaticamente. Quando isso acontecer:

1. A extensão automaticamente **copia o link para sua área de transferência**
2. Você verá uma notificação informando isso
3. Cole o link (`Ctrl + V`) no:
   - Navegador (abrirá o Capacities Web)
   - Barra de endereço do Windows (se o app estiver instalado)
   - Aplicativo Capacities diretamente

### Solução de Problemas Windows

#### "Erro ao abrir o link"

**Solução**: O link foi copiado automaticamente para sua área de transferência. Cole-o onde precisar.

#### "Command not found" ao usar npm

**Solução**: 
1. Instale o Node.js do site oficial
2. Reinicie o PowerShell/Terminal
3. Verifique com `node --version`

#### PowerShell restringe execução de scripts

**Solução**:
```powershell
# Execute como Administrador
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

#### Extensão não aparece no Raycast

**Solução**:
1. Verifique se o Raycast Windows está atualizado
2. Execute `npm run build` na pasta do projeto
3. Reimporte a extensão

#### Erro "ENOENT" ou "Module not found"

**Solução**:
```powershell
# Limpe e reinstale
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json
npm install
```

## 🔧 Desenvolvimento no Windows

### Ferramentas Recomendadas

- **Terminal**: Windows Terminal (da Microsoft Store)
- **Editor**: VS Code com extensões:
  - ESLint
  - Prettier
  - TypeScript and JavaScript Language Features
- **Git**: Git for Windows

### Comandos Úteis

```powershell
# Desenvolvimento com hot reload
npm run dev

# Build de produção
npm run build

# Verificar erros
npm run lint

# Corrigir erros automaticamente
npm run fix-lint

# Limpar cache do Raycast
Remove-Item -Recurse -Force "$env:LOCALAPPDATA\Raycast\Cache"
```

### Debug no Windows

1. Abra o Raycast (`Alt + Space`)
2. Digite "Developer Console"
3. Pressione Enter
4. Veja os logs da extensão em tempo real

### Variáveis de Ambiente

Se precisar configurar variáveis de ambiente:

```powershell
# Temporário (sessão atual)
$env:NODE_ENV = "development"

# Permanente (sistema)
[Environment]::SetEnvironmentVariable("CAPACITIES_API_KEY", "sua-chave", "User")
```

## 📝 Notas sobre Windows Beta

O Raycast Windows ainda está em beta, então:

- ✅ A maioria das funcionalidades funciona perfeitamente
- ⚠️ Deep links podem não funcionar (solução implementada com clipboard)
- ⚠️ Algumas animações podem ser diferentes do macOS
- 🔄 Atualizações frequentes podem mudar comportamentos

## 🆘 Suporte

### Obter Ajuda

1. **Issues no GitHub**: [Abrir issue](../../issues)
2. **Documentação Raycast**: [docs.raycast.com](https://developers.raycast.com)
3. **Discord do Raycast**: [raycast.com/community](https://raycast.com/community)
4. **Suporte Capacities**: [capacities.io/support](https://capacities.io/support)

### Antes de Reportar um Bug

- [ ] Atualizei para a versão mais recente do Raycast
- [ ] Limpei o cache (`Synchronize Data` command)
- [ ] Verifiquei que minha API key está correta
- [ ] Reproduzi o problema pelo menos 2 vezes
- [ ] Verifiquei se o problema já foi reportado

### Informações para Incluir no Bug Report

```
- Sistema: Windows [versão]
- Raycast: [versão]
- Extensão: [versão]
- Erro: [mensagem de erro completa]
- Passos para reproduzir: [passo a passo]
- Comportamento esperado: [o que deveria acontecer]
```

## 🎉 Aproveite!

Agora você está pronto para usar o Capacities diretamente do Raycast no Windows! 

Pressione `Alt + Space` e comece a procurar por seus conteúdos do Capacities.

**Happy note-taking! 📝**
