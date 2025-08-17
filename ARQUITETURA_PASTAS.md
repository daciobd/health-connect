# 📁 Arquitetura de Pastas - TeleMed

## 📋 Visão Geral da Estrutura

```
telemed-clone/
├── 📁 client/                    # Frontend React + TypeScript
│   ├── 📁 src/
│   │   ├── 📁 components/        # Componentes reutilizáveis
│   │   │   ├── 📁 ui/           # Componentes base (shadcn/ui)
│   │   │   └── *.tsx            # Componentes específicos
│   │   ├── 📁 hooks/            # Hooks customizados
│   │   ├── 📁 lib/              # Utilitários e configurações
│   │   ├── 📁 pages/            # Páginas da aplicação
│   │   ├── index.css            # Estilos globais + Tailwind
│   │   └── main.tsx             # Ponto de entrada React
│   └── index.html               # Template HTML
├── 📁 server/                   # Backend Express + TypeScript
│   ├── index.ts                 # Servidor principal
│   ├── routes.ts                # Rotas da API
│   ├── storage.ts               # Interface de armazenamento
│   ├── openai.ts                # Integração OpenAI/GPT
│   └── vite.ts                  # Configuração Vite SSR
├── 📁 shared/                   # Código compartilhado
│   └── schema.ts                # Schemas Drizzle + Zod
├── 📁 attached_assets/          # Assets anexados pelo usuário
├── 📄 Arquivos de Configuração
│   ├── package.json             # Dependências Node.js
│   ├── tsconfig.json            # Configuração TypeScript
│   ├── vite.config.ts           # Configuração Vite
│   ├── tailwind.config.ts       # Configuração Tailwind CSS
│   ├── drizzle.config.ts        # Configuração Drizzle ORM
│   └── components.json          # Configuração shadcn/ui
├── 📄 Ambiente e Segurança
│   ├── .env                     # Variáveis de ambiente
│   ├── .env.example             # Template de variáveis
│   └── .gitignore               # Arquivos ignorados pelo Git
└── 📄 Documentação
    ├── README.md                # Documentação principal
    ├── replit.md                # Configurações e preferências
    ├── ARQUITETURA_TELEMED.md   # Documentação técnica
    └── ARQUITETURA_PASTAS.md    # Este documento
```

## 📱 Frontend (client/)

### 🧩 Componentes (`client/src/components/`)

#### **UI Base (`ui/`)**
- Componentes shadcn/ui para interface consistente
- Button, Dialog, Alert, Form, Input, etc.
- Estilizados com Tailwind CSS

#### **Componentes Específicos**
```
components/
├── AIConsentBanner.tsx          # Banner de consentimento IA
├── ConsultationInterface.tsx    # Interface principal de consulta
├── VideoCall.tsx                # Componente de videochamada
├── MedicalForms.tsx             # Formulários médicos
├── ExamRequest.tsx              # Solicitação de exames
├── PrescriptionSystem.tsx       # Sistema de receitas
├── PatientCard.tsx              # Cartão de informações do paciente
└── AuthForms.tsx                # Formulários de login/registro
```

### 🎣 Hooks (`client/src/hooks/`)
```
hooks/
├── useAIFeatures.ts             # Hook para recursos de IA
├── useAuth.ts                   # Hook de autenticação
├── useConsultation.ts           # Hook de consulta médica
├── useVideoCall.ts              # Hook de videochamada
└── use-toast.ts                 # Hook de notificações
```

### 🛠️ Utilitários (`client/src/lib/`)
```
lib/
├── utils.ts                     # Utilitários gerais
├── queryClient.ts               # Configuração React Query
├── auth.ts                      # Utilitários de autenticação
└── api.ts                       # Cliente API
```

### 📄 Páginas (`client/src/pages/`)
```
pages/
├── Login.tsx                    # Página de login
├── Dashboard.tsx                # Dashboard principal
├── Consultation.tsx             # Consulta básica
├── EnhancedConsultation.tsx     # Consulta com IA
├── ExamRequests.tsx             # Solicitação de exames
├── PatientProfile.tsx           # Perfil do paciente
└── Settings.tsx                 # Configurações
```

## 🖥️ Backend (server/)

### 📁 Estrutura do Servidor
```
server/
├── index.ts                     # 🚀 Servidor Express principal
├── routes.ts                    # 🛣️ Definição de rotas da API
├── storage.ts                   # 💾 Interface de armazenamento
├── openai.ts                    # 🤖 Integração OpenAI/ChatGPT
└── vite.ts                      # ⚡ Configuração Vite para SSR
```

#### **Principais Responsabilidades**

**`index.ts`** - Servidor Principal
- Configuração Express com middleware de segurança
- Autenticação JWT com cookies HTTP-only
- Rate limiting (300 req/15min)
- CORS e CSP configurados
- Carregamento de variáveis de ambiente

**`routes.ts`** - Rotas da API
- `/api/auth/*` - Autenticação e registro
- `/api/medical/*` - Recursos médicos e IA
- `/api/ai-features` - Status das funcionalidades IA
- Validação Zod em todas as rotas

**`storage.ts`** - Camada de Dados
- Interface abstrata para armazenamento
- Implementação PostgreSQL com Drizzle ORM
- Fallback para armazenamento em memória

**`openai.ts`** - IA Médica
- Integração segura com OpenAI GPT-4o
- Guardrails médicas e sanitização PHI
- Detecção de emergências automática
- Limitações e disclaimers obrigatórios

## 🔗 Código Compartilhado (shared/)

### 📊 Schemas (`shared/schema.ts`)
```
schema.ts
├── 👤 users                     # Tabela de usuários
├── 🏥 consultations            # Consultas médicas
├── 📝 medicalForms             # Formulários médicos
├── 🔬 examRequests             # Solicitações de exame
├── 💊 prescriptions            # Receitas médicas
├── 🤖 aiConsents               # Consentimentos IA
└── 📊 auditLogs                # Logs de auditoria
```

## ⚙️ Configurações de Ambiente

### 🔐 Variáveis de Ambiente (`.env`)
```bash
# 🗄️ Banco de Dados
DATABASE_URL=postgresql://...
PGHOST=...
PGUSER=...
PGPASSWORD=...
PGDATABASE=...
PGPORT=...

# 🤖 OpenAI
OPENAI_API_KEY=sk-...

# 🎛️ Feature Flags IA
AI_ENABLED=true
AI_SYMPTOMS_ENABLED=true
AI_ICD_SUGGESTION_ENABLED=false
AI_DRUG_INTERACTIONS_ENABLED=false

# 🔐 Autenticação
JWT_SECRET=...
SESSION_SECRET=...
```

### 🎨 Configuração Tailwind (`tailwind.config.ts`)
```typescript
// Cores personalizadas para tema médico
colors: {
  'medical-blue': 'hsl(var(--medical-blue))',
  'medical-green': 'hsl(var(--medical-green))',
  'medical-red': 'hsl(var(--medical-red))',
  // ... outras cores médicas
}
```

## 🎯 Fluxo de Arquitetura

### 🔄 Fluxo de Requisições
```
Cliente → Vite Dev Server → Express Server → PostgreSQL
   ↓           ↓              ↓               ↓
React App → API Routes → Storage Layer → Database
```

### 🛡️ Camadas de Segurança
```
1. 🌐 Frontend: Validação de formulários + Guards de rota
2. 🛣️ API: Rate limiting + CORS + Validação Zod
3. 🗄️ Database: Prepared statements + Transactions
4. 🤖 IA: PHI sanitization + Medical guardrails
```

### 📊 Gerenciamento de Estado
```
🔄 React Query: Cache de servidor + Mutações
💾 localStorage: Consentimentos + Preferências
🍪 HTTP Cookies: Sessão JWT + Autenticação
🏪 Zustand/Context: Estado global da aplicação
```

## 🚀 Deploy e Workflow

### 📦 Build e Deploy
```bash
npm run dev          # Desenvolvimento local
npm run build        # Build para produção
npm run db:push      # Migração do banco
npm run db:studio    # Interface visual do banco
```

### 🔧 Workflow do Replit
```
"Start application" → npm run dev
   ↓
Express server (port 5000) + Vite dev server
   ↓
Hot reload automático para mudanças
```

## 📈 Padrões de Desenvolvimento

### 🎯 Convenções de Nomenclatura
- **Componentes**: PascalCase (`AIConsentBanner.tsx`)
- **Hooks**: camelCase com prefixo `use` (`useAIFeatures.ts`)
- **Utilitários**: camelCase (`queryClient.ts`)
- **Páginas**: PascalCase (`EnhancedConsultation.tsx`)

### 🏗️ Padrões Arquiteturais
- **Frontend**: Component-based architecture com React
- **Backend**: RESTful API com Express
- **Database**: Relational model com PostgreSQL + Drizzle
- **State**: Server state com React Query + Local state

### 🧪 Padrões de Qualidade
- **TypeScript**: Type safety em todo o projeto
- **Zod**: Validação de schemas compartilhados
- **ESLint**: Linting automático
- **Prettier**: Formatação consistente

---

📝 **Última atualização**: Agosto 2025  
🔧 **Mantido por**: Equipe TeleMed  
📚 **Versão da arquitetura**: 2.0