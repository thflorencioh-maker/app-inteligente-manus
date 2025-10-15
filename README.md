# Orquestrador Inteligente - AI Orchestrator

Uma aplicação web inteligente que orquestra automaticamente as APIs da OpenAI e do Google Gemini, escolhendo o melhor modelo para cada tarefa.

## 🚀 Funcionalidades

- **Orquestração Automática**: A aplicação analisa sua mensagem e escolhe automaticamente o melhor modelo (OpenAI ou Gemini) para processar sua requisição.
- **Múltiplas Estratégias**: Escolha entre:
  - **Auto**: Deixe a IA decidir qual modelo usar
  - **OpenAI**: Use especificamente os modelos da OpenAI
  - **Gemini**: Use especificamente os modelos do Google Gemini
  - **Ambos**: Compare as respostas de ambos os modelos lado a lado
- **Interface Moderna**: Interface React responsiva com design profissional usando Tailwind CSS e shadcn/ui
- **Backend Inteligente**: API Flask que gerencia a lógica de orquestração

## 🏗️ Arquitetura

```
app-inteligente-manus/
├── backend/                 # Backend Flask
│   ├── src/
│   │   ├── routes/
│   │   │   └── orchestrator.py  # Lógica de orquestração
│   │   ├── static/              # Frontend compilado
│   │   └── main.py              # Ponto de entrada
│   └── requirements.txt
├── frontend/                # Frontend React
│   └── src/
│       └── App.jsx          # Componente principal
└── render.yaml              # Configuração do Render
```

## 🔧 Configuração

### Variáveis de Ambiente Necessárias

Para que a aplicação funcione, você precisa configurar as seguintes variáveis de ambiente na Render:

1. **OPENAI_API_KEY**: Sua chave de API da OpenAI
2. **GEMINI_API_KEY**: Sua chave de API do Google Gemini

### Como Obter as Chaves de API

#### OpenAI
1. Acesse [platform.openai.com](https://platform.openai.com)
2. Faça login ou crie uma conta
3. Vá em "API Keys" no menu
4. Clique em "Create new secret key"
5. Copie a chave gerada

#### Google Gemini
1. Acesse [ai.google.dev](https://ai.google.dev)
2. Faça login com sua conta Google
3. Clique em "Get API Key"
4. Crie um novo projeto ou selecione um existente
5. Copie a chave gerada

## 📦 Deploy na Render

### Passo 1: Conectar o Repositório

1. Acesse [dashboard.render.com](https://dashboard.render.com)
2. Clique em "New +" e selecione "Web Service"
3. Conecte sua conta do GitHub
4. Selecione o repositório `app-inteligente-manus`

### Passo 2: Configurar o Serviço

A Render detectará automaticamente o arquivo `render.yaml` e configurará o serviço. Você só precisa:

1. Confirmar as configurações
2. Adicionar as variáveis de ambiente (veja próximo passo)

### Passo 3: Adicionar Variáveis de Ambiente

1. No dashboard da Render, vá até seu serviço
2. Clique em "Environment"
3. Adicione as seguintes variáveis:
   - **Key**: `OPENAI_API_KEY` | **Value**: `sua-chave-openai`
   - **Key**: `GEMINI_API_KEY` | **Value**: `sua-chave-gemini`
4. Clique em "Save Changes"

### Passo 4: Deploy

1. A Render iniciará automaticamente o deploy
2. Aguarde a conclusão (pode levar alguns minutos)
3. Acesse a URL fornecida pela Render para ver sua aplicação funcionando

## 🎯 Como Usar

1. Acesse a URL da sua aplicação na Render
2. Escolha uma estratégia de orquestração (Auto, OpenAI, Gemini ou Ambos)
3. Digite sua mensagem ou pergunta
4. Clique em "Enviar"
5. Veja a resposta processada pela IA

## 🧠 Lógica de Orquestração

A aplicação usa uma lógica inteligente para decidir qual modelo usar:

- **Código e Programação**: Prioriza OpenAI (melhor para geração de código)
- **Análise e Raciocínio Complexo**: Prioriza Gemini (melhor para raciocínio)
- **Prompts Longos**: Usa Gemini (melhor capacidade de contexto)
- **Outros Casos**: Usa OpenAI como padrão

## 🛠️ Tecnologias Utilizadas

- **Frontend**: React, Vite, Tailwind CSS, shadcn/ui, Lucide Icons
- **Backend**: Python, Flask, Flask-CORS
- **APIs**: OpenAI API, Google Generative AI API
- **Deploy**: Render

## 📝 Licença

Este projeto é de código aberto e está disponível sob a licença MIT.

## 🤝 Contribuições

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues ou pull requests.

## 📧 Suporte

Se você encontrar algum problema ou tiver dúvidas, abra uma issue no repositório do GitHub.

---

Desenvolvido com ❤️ usando React, Flask, OpenAI e Gemini

