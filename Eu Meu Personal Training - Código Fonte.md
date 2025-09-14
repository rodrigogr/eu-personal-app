# Eu Meu Personal Training - Código Fonte

## 📁 Estrutura do Projeto

```
personal-training-app/
├── public/                     # Arquivos públicos
│   ├── manifest.json          # Configuração PWA
│   ├── icon-192.png           # Ícone da aplicação (192x192)
│   └── icon-512.png           # Ícone da aplicação (512x512)
├── src/
│   ├── assets/                # Assets estáticos
│   │   ├── gifs/              # GIFs dos exercícios
│   │   └── exercicios_estruturados.json  # Dados dos treinos
│   ├── components/ui/         # Componentes UI (shadcn/ui)
│   ├── App.jsx               # Componente principal
│   ├── App.css               # Estilos principais
│   ├── main.jsx              # Ponto de entrada
│   └── index.css             # Estilos globais
├── index.html                # HTML principal
├── package.json              # Dependências
└── vite.config.js           # Configuração Vite
```

## 🚀 Como Executar Localmente

1. **Instalar dependências:**
   ```bash
   cd personal-training-app
   pnpm install
   ```

2. **Executar em desenvolvimento:**
   ```bash
   pnpm run dev
   ```

3. **Construir para produção:**
   ```bash
   pnpm run build
   ```

## 🔧 Principais Arquivos para Edição

### 1. `src/App.jsx` - Componente Principal
- Contém toda a lógica da aplicação
- Gerencia estado dos treinos e progresso
- Define layout e componentes

### 2. `src/assets/exercicios_estruturados.json` - Dados dos Treinos
- Estrutura JSON com todos os exercícios
- Fácil de editar para adicionar/remover exercícios
- Inclui séries, repetições, alternativas

### 3. `src/App.css` - Estilos
- Configuração do Tailwind CSS
- Variáveis de cores e temas
- Estilos customizados

### 4. `public/manifest.json` - Configuração PWA
- Nome da aplicação
- Ícones e cores
- Configurações de instalação

## 📝 Como Personalizar

### Adicionar Novos Exercícios
1. Edite `src/assets/exercicios_estruturados.json`
2. Adicione GIFs em `src/assets/gifs/`
3. Atualize mapeamento em `App.jsx` (linha 14-21)

### Alterar Cores/Design
1. Modifique variáveis CSS em `src/App.css`
2. Ajuste classes Tailwind em `App.jsx`

### Adicionar Funcionalidades
1. Edite `src/App.jsx`
2. Use componentes UI disponíveis em `src/components/ui/`

## 🛠️ Tecnologias Utilizadas

- **React 18** - Framework principal
- **Vite** - Build tool
- **Tailwind CSS** - Estilização
- **shadcn/ui** - Componentes UI
- **Framer Motion** - Animações
- **Lucide React** - Ícones

## 📱 PWA (Progressive Web App)

A aplicação é configurada como PWA:
- Pode ser instalada no celular
- Funciona offline
- Ícones personalizados
- Manifest configurado

## 🎯 Funcionalidades Implementadas

- ✅ 4 Treinos ABCD organizados
- ✅ GIFs animados dos exercícios
- ✅ Sistema de progresso persistente
- ✅ Design responsivo
- ✅ PWA completo
- ✅ Alternativas de exercícios
- ✅ Dicas do personal trainer

## 🔄 Deploy

Para fazer deploy:
1. Execute `pnpm run build`
2. Use o conteúdo da pasta `dist/`
3. Hospede em qualquer servidor estático

## 📞 Suporte

O código está bem documentado e organizado para facilitar modificações. Todos os componentes são modulares e reutilizáveis.

