# Formulários Dinâmicos

Uma aplicação web moderna para criar formulários interativos com lógica condicional entre perguntas, construída com Next.js 15, TypeScript, TailwindCSS v4 e Shadcn UI.

## 🚀 Funcionalidades

### ✨ Criação de Formulários (`/builder`)
- Interface intuitiva para criar formulários personalizados
- **Tipos de perguntas suportados:**
  - Texto livre
  - Opção única (radio)
  - Dropdown (select)
  - Múltipla escolha (checkbox)
- **Lógica condicional:** Mostrar perguntas baseado em respostas anteriores
- **Editor visual:** Organize perguntas usando Accordion
- **Validação robusta:** Validação em tempo real com Yup
- **Persistência:** Salva automaticamente no sistema de dados mock

### 📝 Preenchimento de Formulários (`/form/[id]`)
- Interface limpa e responsiva para preencher formulários
- **Lógica condicional em tempo real:** Perguntas aparecem/desaparecem conforme respostas
- **Validação completa:** Validação de todos os campos obrigatórios
- **Feedback visual:** Mensagens de erro claras e específicas
- **Confirmação de envio:** Feedback de sucesso após envio

### 📊 Visualização de Respostas (`/responses`)
- Lista organizada de todas as respostas coletadas
- **Filtros:** Visualize respostas por formulário específico
- **Detalhamento:** Veja cada resposta com contexto da pergunta
- **Gerenciamento:** Exclua formulários e suas respostas
- **Estatísticas:** Visualize dados com gráficos e métricas

## 🛠️ Tecnologias Utilizadas

- **Next.js 15** - Framework React com App Router
- **TypeScript** - Tipagem estática
- **TailwindCSS v4** - Framework CSS utilitário
- **Shadcn UI** - Componentes de interface
- **Zustand** - Gerenciamento de estado global
- **Yup** - Validação de esquemas
- **Radix UI** - Componentes acessíveis
- **Lucide React** - Ícones modernos

## 📁 Estrutura do Projeto

```
src/
├── app/                    # Páginas da aplicação (App Router)
│   ├── builder/           # Criador de formulários
│   ├── form/[id]/         # Preenchimento de formulários
│   ├── forms/             # Lista de formulários
│   ├── responses/         # Visualização de respostas
│   └── layout.tsx         # Layout principal
├── components/            # Componentes React
│   ├── ui/               # Componentes Shadcn UI
│   │   ├── skeleton.tsx  # Componentes de skeleton loading
│   │   └── ...           # Outros componentes UI
│   ├── FormBuilder.tsx   # Construtor de formulários
│   ├── FormRenderer.tsx  # Renderizador de formulários
│   ├── QuestionEditor.tsx # Editor de perguntas
│   └── FormStats.tsx     # Estatísticas de formulários
├── store/                # Gerenciamento de estado
│   └── formStore.ts      # Store Zustand
├── services/             # Serviços de dados
│   └── mockDataService.ts # Serviço de dados mock
├── data/                 # Dados mock
│   └── data.json         # Dados de exemplo
├── lib/                  # Utilitários e validações
│   ├── utils.ts          # Funções utilitárias
│   └── validations.ts    # Esquemas de validação Yup
├── types/                # Definições TypeScript
│   └── form.ts           # Tipos de formulários
```

## 🚀 Como Executar

1. **Instale as dependências:**
   ```bash
   yarn add zustand @radix-ui/react-accordion @radix-ui/react-checkbox @radix-ui/react-select @radix-ui/react-radio-group @radix-ui/react-label @radix-ui/react-slot class-variance-authority clsx tailwind-merge lucide-react yup
   ```

2. **Execute o servidor de desenvolvimento:**
   ```bash
   yarn dev
   ```

3. **Acesse a aplicação:**
   ```
   http://localhost:3000
   ```

## 📋 Como Usar

### 1. Criar um Formulário
1. Acesse `/builder`
2. Digite o título do formulário (mínimo 3 caracteres)
3. Clique em "Adicionar Pergunta"
4. Configure o tipo e conteúdo da pergunta
5. Adicione opções para perguntas de múltipla escolha
6. Configure condições se necessário
7. O sistema valida automaticamente todos os campos
8. Salve o formulário

### 2. Preencher um Formulário
1. Acesse `/forms`
2. Clique em "Preencher" no formulário desejado
3. Responda as perguntas obrigatórias (marcadas com *)
4. As perguntas condicionais aparecerão conforme suas respostas
5. O sistema valida todas as respostas antes do envio
6. Envie o formulário

### 3. Visualizar Respostas
1. Acesse `/responses`
2. Use o filtro para ver respostas específicas
3. Clique nas respostas para ver detalhes
4. Gerencie formulários conforme necessário

## 🎯 Exemplo de Uso

### Formulário de Pesquisa de Satisfação
1. **Pergunta 1:** "Você está satisfeito com nosso produto?" (radio: Sim/Não) - *Obrigatório*
2. **Pergunta 2:** "Qual aspecto você gostaria de melhorar?" (texto) - *Mostrar apenas se resposta anterior = "Não"*
3. **Pergunta 3:** "Você recomendaria nosso produto?" (radio: Sim/Não) - *Mostrar apenas se resposta da pergunta 1 = "Sim"*

## ✅ Sistema de Validação

### 🔍 **Validações Implementadas**

#### **Criação de Formulários**
- **Título:** Obrigatório, 3-100 caracteres
- **Perguntas:** Mínimo 1 pergunta obrigatória
- **Labels:** Obrigatórios, máximo 200 caracteres
- **Opções:** Obrigatórias para radio/select/checkbox
- **Condições:** Validação de perguntas e valores esperados

#### **Preenchimento de Formulários**
- **Campos obrigatórios:** Todos os campos são validados
- **Texto:** Máximo 1000 caracteres
- **Opções:** Validação de valores permitidos
- **Checkbox:** Mínimo 1 opção selecionada
- **Feedback visual:** Mensagens de erro claras

### 🎨 **Interface de Validação**
- **Estados visuais:** Campos com erro ficam vermelhos
- **Mensagens de erro:** Específicas para cada campo
- **Validação em tempo real:** Erros são limpos ao corrigir
- **Resumo de erros:** Lista todos os problemas antes do envio

## 🎨 Sistema de Loading Moderno

### 💫 **Skeletons Implementados**

#### **Componentes de Skeleton**
- **FormCardSkeleton:** Para cards de formulários
- **FormsListSkeleton:** Para lista de formulários
- **QuestionSkeleton:** Para perguntas individuais
- **FormSkeleton:** Para formulário completo
- **ResponseSkeleton:** Para respostas individuais
- **ResponsesListSkeleton:** Para lista de respostas
- **StatsSkeleton:** Para estatísticas
- **TableSkeleton:** Para tabelas
- **FilterSkeleton:** Para filtros

#### **Benefícios dos Skeletons**
- **Experiência moderna:** Loading states mais elegantes
- **Percepção de velocidade:** Usuário vê a estrutura antes do conteúdo
- **Redução de ansiedade:** Evita tela em branco durante carregamento
- **Feedback visual:** Mostra o que está sendo carregado
- **Consistência:** Mantém layout durante carregamento

### 🎯 **Implementação**
- **Loading states inteligentes:** Skeletons aparecem apenas quando necessário
- **Estrutura preservada:** Layout mantido durante carregamento
- **Animações suaves:** Transições elegantes entre estados
- **Responsivo:** Adapta-se a diferentes tamanhos de tela

## 💾 Sistema de Dados Mock

### 📊 Dados de Exemplo
O projeto inclui um sistema de dados mock com:

- **3 formulários de exemplo:**
  - Pesquisa de Satisfação do Cliente
  - Formulário de Cadastro de Funcionários
  - Avaliação de Evento

- **6 respostas de exemplo** demonstrando diferentes cenários

### 🔧 Funcionalidades do Mock
- **Carregamento automático:** Dados são carregados na primeira visita
- **Persistência simulada:** Dados são mantidos durante a sessão
- **Operações CRUD:** Criar, ler, atualizar e excluir formulários e respostas
- **Estatísticas:** Análise de respostas com gráficos e métricas

### 📈 Estatísticas Disponíveis
- Total de respostas por formulário
- Taxa de conclusão
- Distribuição de respostas por pergunta
- Gráficos de barras para opções múltiplas
- Contagem de respostas de texto

## 🎨 Design System

- **Cores:** Paleta consistente com variáveis CSS
- **Componentes:** Reutilizáveis e acessíveis
- **Responsivo:** Funciona em desktop e mobile
- **UX:** Interface intuitiva e moderna
- **Acessibilidade:** Componentes seguem padrões WCAG
- **Loading States:** Skeletons modernos para melhor UX

## 🔧 Personalização

### Adicionar Novos Tipos de Pergunta
1. Atualize `QuestionType` em `/types/form.ts`
2. Adicione o tipo no `QuestionEditor.tsx`
3. Implemente a renderização no `FormRenderer.tsx`
4. Adicione validação em `/lib/validations.ts`

### Modificar Estilos
- Edite as variáveis CSS em `globals.css`
- Personalize componentes em `/components/ui/`
- Ajuste configurações do TailwindCSS

### Expandir Validações
- Modifique esquemas em `/lib/validations.ts`
- Adicione novas regras de validação
- Personalize mensagens de erro

### Customizar Skeletons
- Edite componentes em `/components/ui/skeleton.tsx`
- Adicione novos tipos de skeleton
- Personalize animações e estilos

### Expandir Dados Mock
- Edite `src/data/data.json` para adicionar mais exemplos
- Modifique `mockDataService.ts` para novas funcionalidades
- Adicione novos tipos de estatísticas

## 🚀 Próximos Passos

### Melhorias Sugeridas
- [ ] Integração com banco de dados real (PostgreSQL, MongoDB)
- [ ] Autenticação de usuários
- [ ] Exportação de dados (CSV, PDF)
- [ ] Templates de formulários
- [ ] Compartilhamento de formulários
- [ ] Notificações em tempo real
- [ ] API REST para integração externa
- [ ] Validação customizada por tipo de pergunta
- [ ] Validação condicional baseada em outras respostas
- [ ] Skeletons para mais componentes
- [ ] Animações de transição entre páginas

## 📝 Licença

Este projeto é de código aberto e está disponível sob a licença MIT.
