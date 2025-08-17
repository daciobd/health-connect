# Árvore de Navegação e Funcionalidades - TeleMed

## 🏠 Página Principal (App.tsx)
```
TeleMed Platform
├── 🏥 Consulta Básica (/consultation)
├── 🔬 Consulta Avançada (/enhanced-consultation) [PRINCIPAL]
├── 📋 Solicitação de Exames (/exam-request)
└── ❌ Página Não Encontrada (/not-found)
```

## 🔬 Consulta Avançada - Centro de Comando
**Página Principal do Sistema**

### 📹 Área de Vídeo (VideoArea)
```
Controles de Vídeo
├── 🎤 Microfone (Mute/Unmute)
├── 📹 Câmera (On/Off)
├── 💬 Chat (Abrir/Fechar)
├── 🔔 Notificações (Centro de Alertas)
├── 🧠 IA Assistente (Análise Médica)
├── ❓ Ajuda (Central de Suporte)
└── ☎️ Encerrar Chamada
```

### 📊 Painel de Informações do Paciente
```
Dados do Paciente
├── 👤 Informações Básicas
├── 📞 Contato
├── 🏥 Plano de Saúde
└── ⏱️ Status da Consulta
```

### 📝 Sistema de Abas Principais
```
Abas de Trabalho
├── 📋 Conduta (Diagnóstico e Tratamento)
│   ├── 🎯 Queixa Principal
│   ├── 📖 História da Doença Atual
│   ├── 🔍 Diagnóstico
│   ├── 💊 Medicamentos
│   └── 📅 Retorno
├── 🔬 Exames (Solicitações Médicas)
│   ├── ➕ Adicionar Novo Exame
│   ├── 📊 Lista de Exames Solicitados
│   └── 🔗 Link para Página de Exames
└── 💊 Receitas (Prescrições)
    ├── ➕ Nova Receita Tradicional
    ├── 🏥 Nova Receita MedMed
    └── 📋 Lista de Receitas
```

## 🧠 IA Assistente Médico (Drawer)
```
Sistema de Inteligência Artificial
├── 👤 Perfil do Paciente
│   ├── 📊 Dados Demográficos
│   ├── 🚫 Alergias
│   ├── 💊 Medicamentos Atuais
│   └── 🏥 Condições Crônicas
├── 🔍 Análise de Sintomas
│   ├── 📝 Input de Sintomas
│   ├── ⚡ Processamento IA
│   └── 📊 Resultados
└── 📈 Resultados da Análise
    ├── 🚨 Nível de Urgência (Baixa/Média/Alta)
    ├── 🏥 Especialidades Sugeridas
    ├── 🎯 Diagnósticos Prováveis
    ├── 💊 Medicamentos Sugeridos
    ├── ⚠️ Interações Medicamentosas
    └── 📋 Recomendações Clínicas
```

## 🔔 Sistema de Notificações
```
Central de Notificações
├── 🔊 Notificações Sonoras
│   ├── 👤 Som de Paciente
│   ├── 💬 Som de Mensagem
│   ├── 💊 Som de Receita
│   ├── 🚨 Som de Urgência
│   └── 🧠 Som de IA
├── 🌐 Notificações do Browser
└── 📱 Centro de Notificações
    ├── 📊 Contador de Não Lidas
    ├── 🎯 Filtro por Prioridade
    └── ✅ Marcar como Lida
```

## 💬 Sistema de Chat
```
Chat em Tempo Real
├── 💬 Área de Mensagens
├── ⌨️ Campo de Digitação
├── 📤 Envio de Mensagens
└── 🔔 Notificações de Chat
```

## 📋 Página de Exames (/exam-request)
```
Solicitação de Exames
├── 🏥 Categorias de Exames
│   ├── 🔬 Laboratoriais
│   ├── ❤️ Cardiológicos
│   └── 📷 Imagem
├── ⚡ Níveis de Urgência
│   ├── 📅 Rotina (15 dias)
│   ├── ⏰ Prioridade (7 dias)
│   └── 🚨 Urgente (24h)
└── 📝 Templates de Exames
    ├── 🔬 Hemograma Completo
    ├── ❤️ ECG
    ├── 📷 Raio-X Tórax
    └── + 7 outros templates
```

## 💊 Sistema MedMed (Integração)
```
Plataforma de Receitas
├── 🔐 Conexão Segura
├── ✍️ Assinatura Digital ICP-Brasil
├── 💊 Base de Medicamentos
├── ⚠️ Verificação de Interações
├── 📄 Geração de PDF
└── 📊 Status em Tempo Real
```

## ❓ Central de Ajuda (Drawer)
```
Sistema de Suporte
├── 🔍 Busca de Ajuda
├── ⌨️ Atalhos de Teclado
├── 💡 Dicas de Uso
├── 🧠 Guia da IA
└── 🔔 Sobre Notificações
```

## 🔗 Fluxo de Navegação Principal

### Entrada do Sistema
1. **Página Inicial** → **Consulta Avançada**

### Durante a Consulta
2. **Consulta Avançada** ↔️ **Exames** (via aba ou página)
3. **Consulta Avançada** → **IA Assistente** (análise de sintomas)
4. **Consulta Avançada** → **MedMed** (receitas seguras)
5. **Qualquer Página** → **Notificações** (alertas globais)

### Funcionalidades Transversais
- 🔔 **Notificações**: Disponível em todas as páginas
- 💬 **Chat**: Ativo durante toda a consulta
- 🧠 **IA Assistente**: Acessível via controles de vídeo
- ❓ **Ajuda**: Disponível globalmente

## 🎯 Principais Pontos de Integração

### Entre Páginas
- **Consulta ↔️ Exames**: Navegação bidirecional com contador
- **IA ↔️ Receitas**: Sugestões da IA influenciam prescrições
- **Notificações ↔️ Todas**: Sistema global de alertas

### Entre Sistemas
- **MedMed ↔️ IA**: Verificação de interações automática
- **Chat ↔️ Notificações**: Alertas de mensagens
- **Exames ↔️ Notificações**: Alertas por prioridade

## 📱 Experiência do Usuário

### Fluxo Típico de Consulta
1. 🏠 **Início** → Acesso ao sistema
2. 👤 **Paciente** → Conecta à sala
3. 📋 **Conduta** → Preenchimento de dados médicos
4. 🧠 **IA** → Análise de sintomas (opcional)
5. 🔬 **Exames** → Solicitação conforme necessário
6. 💊 **Receitas** → Prescrição via MedMed
7. 🔔 **Notificações** → Confirmações e alertas
8. ☎️ **Encerrar** → Finalização da consulta

### Funcionalidades Sempre Ativas
- 💬 Chat em tempo real
- 🔔 Sistema de notificações
- 🎤📹 Controles de áudio/vídeo
- ❓ Central de ajuda