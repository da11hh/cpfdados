# 🔍 Sistema Verificador DataJud

Sistema automatizado de verificação de processos judiciais usando a API pública DataJud (CNJ).

## 🚀 Funcionalidades

- ✅ Baixa processos judiciais da API DataJud (CNJ)
- ✅ Indexa por CPF e nome usando 3 contas Supabase (1.5GB total gratuito)
- ✅ Verifica candidatas automaticamente via webhook
- ✅ Atualização diária automática às 3h (cron job)
- ✅ Dashboard de monitoramento
- ✅ API REST completa

## 📋 Pré-requisitos

1. **3 projetos Supabase** (gratuitos)
   - Supabase 1: TJSP, TJRJ
   - Supabase 2: TJMG, TRF3
   - Supabase 3: TRT2, outros

2. **Variáveis de ambiente** (configurar no Replit Secrets):
   ```
   SUPABASE_1_URL=https://xxx.supabase.co
   SUPABASE_1_KEY=sua_key_1
   SUPABASE_2_URL=https://xxx.supabase.co
   SUPABASE_2_KEY=sua_key_2
   SUPABASE_3_URL=https://xxx.supabase.co
   SUPABASE_3_KEY=sua_key_3
   ADMIN_TOKEN=seu_token_secreto_aqui
   DATAJUD_API_KEY=sua_chave_api_datajud
   ```

   **Importante**: A chave DATAJUD_API_KEY pode ser obtida em: https://datajud.cnj.jus.br/api-publica

## 🏗️ Setup Inicial

### 1. Configurar variáveis de ambiente

No Replit, configure todas as variáveis acima em Tools → Secrets.

### 2. Criar tabelas no Supabase

⚠️ **IMPORTANTE**: Execute manualmente no SQL Editor de cada Supabase

Por questões de segurança, o Supabase não permite execução de SQL via API. 

**Passo a passo:**

1. Execute o script para ver os SQLs:
   ```bash
   node scripts/criar-tabelas.js
   ```

2. Para **cada um dos 3 Supabase**:
   - Acesse Dashboard → SQL Editor → New Query
   - Cole o SQL mostrado pelo script
   - Execute (botão "Run")
   - Verifique se as tabelas foram criadas

3. No **Supabase 1** (ou onde você guardará candidatas), crie também a tabela \`candidatas\`:
   ```sql
   CREATE TABLE IF NOT EXISTS candidatas (
     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
     nome TEXT NOT NULL,
     cpf TEXT NOT NULL,
     telefone TEXT,
     email TEXT,
     estado TEXT,
     
     status_verificacao TEXT DEFAULT 'pendente' 
       CHECK (status_verificacao IN ('pendente', 'processando', 'aprovada', 'rejeitada', 'revisar', 'erro')),
     
     total_processos INTEGER DEFAULT 0,
     processos_criminais INTEGER DEFAULT 0,
     processos_civeis INTEGER DEFAULT 0,
     processos_trabalhistas INTEGER DEFAULT 0,
     processos_execucoes INTEGER DEFAULT 0,
     
     detalhes_processos JSONB,
     motivo_rejeicao TEXT,
     ultima_consulta TIMESTAMP,
     
     created_at TIMESTAMP DEFAULT NOW(),
     updated_at TIMESTAMP DEFAULT NOW()
   );

   CREATE INDEX IF NOT EXISTS idx_candidatas_cpf ON candidatas(cpf);
   CREATE INDEX IF NOT EXISTS idx_candidatas_status ON candidatas(status_verificacao);
   CREATE INDEX IF NOT EXISTS idx_candidatas_created ON candidatas(created_at DESC);
   ```

### 3. Testar conexões

```bash
node scripts/teste-conexao.js
```

Você deve ver:
- ✅ Todas as credenciais configuradas
- ✅ API DataJud conectada
- ✅ Todas as tabelas existem

### 4. Download inicial (DEMORADO - 8-12h)

⚠️ **ATENÇÃO**: Isso vai baixar processos dos últimos 2 anos. Vai demorar várias horas!

```bash
node scripts/download-inicial.js
```

Ou via API (requer ADMIN_TOKEN):
```bash
curl -X POST http://localhost:5000/api/admin/download-inicial \
  -H "Authorization: Bearer SEU_ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"anos": 2}'
```

### 5. Servidor já está rodando!

O Replit já iniciou o servidor automaticamente. Acesse:
- Dashboard: `https://seu-repl.replit.app/dashboard`
- API Stats: `https://seu-repl.replit.app/api/stats`
- Health: `https://seu-repl.replit.app/health`

## 📡 Endpoints Disponíveis

```
GET  /                                  # Info do serviço
GET  /health                            # Health check
GET  /dashboard                         # Dashboard HTML
GET  /api/stats                         # Estatísticas gerais (público)
GET  /api/stats/detalhado               # Estatísticas detalhadas (requer token)

POST /api/webhook/candidata-inserida   # Webhook Supabase (requer token)
POST /api/admin/atualizar-base          # Forçar atualização (requer token)
POST /api/admin/download-inicial        # Download inicial (requer token)
```

## 🔐 Configurar Webhook no Supabase

Para verificação automática quando uma nova candidata é inserida:

1. No Supabase onde está a tabela \`candidatas\`
2. **Database → Webhooks → Create a new hook**
3. Configurações:
   - Name: \`candidata_inserida\`
   - Table: \`candidatas\`
   - Events: ☑️ INSERT
   - Type: HTTP Request
   - Method: POST
   - URL: \`https://seu-repl.replit.app/api/webhook/candidata-inserida\`
   - HTTP Headers:
     ```
     Content-Type: application/json
     Authorization: Bearer SEU_ADMIN_TOKEN
     ```

4. Teste inserindo uma candidata:
   ```sql
   INSERT INTO candidatas (nome, cpf)
   VALUES ('Maria Silva', '12345678900');
   ```

   Você deve ver nos logs do Replit a verificação automática acontecendo!

## ⏰ Atualização Automática

- **Quando**: Todo dia às 3h da manhã (GMT-3)
- **O que faz**: Baixa processos novos das últimas 24h
- **Duração**: ~2-5 minutos
- **Automático**: Configurado via cron job no servidor

Para forçar atualização manual:
```bash
curl -X POST http://localhost:5000/api/admin/atualizar-base \
  -H "Authorization: Bearer SEU_ADMIN_TOKEN"
```

## 📊 Estrutura do Projeto

```
verificador-datajud/
├── config/              # Configuração Supabase
│   └── supabase.js
├── services/            # Serviços principais
│   ├── datajud.js      # API DataJud
│   ├── supabase-manager.js
│   ├── verificador.js
│   └── storage-monitor.js
├── cron/                # Cron jobs
│   └── atualizacao-diaria.js
├── scripts/             # Scripts de setup
│   ├── criar-tabelas.js
│   ├── download-inicial.js
│   └── teste-conexao.js
├── utils/               # Utilitários
│   ├── helpers.js
│   └── logger.js
└── server/              # API REST
    └── routes.ts
```

## 🎯 Regras de Aprovação

A verificação automática de candidatas segue estas regras:

- ❌ **REJEITADA**: Tem 1 ou mais processos criminais
- ⚠️ **REVISAR**: Mais de 5 processos trabalhistas OU mais de 20 processos no total
- ✅ **APROVADA**: Passou em todos os critérios acima

Você pode ajustar essas regras em \`services/verificador.js\`.

## 📈 Estimativas

- **Storage**: ~225 MB de 1.5 GB (15% do limite total)
- **Processos**: ~750.000 processos indexados (últimos 2 anos)
- **Performance**:
  - Busca por CPF: 10-50ms ⚡
  - Verificação completa: 200-500ms ⚡
  - Atualização diária: 2-5 minutos
  - Download inicial: 8-12 horas

## 🧪 Testando o Sistema

### 1. Testar conexões
```bash
node scripts/teste-conexao.js
```

### 2. Testar webhook manualmente
```bash
curl -X POST http://localhost:5000/api/webhook/candidata-inserida \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer SEU_ADMIN_TOKEN" \
  -d '{
    "record": {
      "id": "123e4567-e89b-12d3-a456-426614174000",
      "nome": "Maria Silva",
      "cpf": "12345678900"
    }
  }'
```

### 3. Ver estatísticas
```bash
curl http://localhost:5000/api/stats
```

## 🛠️ Troubleshooting

**Erro: Tabela não existe**
- Execute os SQLs manualmente no Supabase SQL Editor
- Use \`node scripts/criar-tabelas.js\` para ver os SQLs necessários

**Erro: DATAJUD_API_KEY não configurada**
- Configure a variável de ambiente no Replit Secrets
- Obtenha sua chave em: https://datajud.cnj.jus.br/api-publica

**Erro: API DataJud timeout**
- A API pública pode estar lenta. Tente novamente mais tarde
- Reduza o tamanho das janelas de busca (parâmetro \`diasPorJanela\`)

**Erro: Supabase limite excedido**
- Verifique o uso de storage no dashboard do Supabase
- O sistema mantém janela deslizante de 2 anos (remove processos antigos)

**Erro: Unauthorized no webhook**
- Verifique se o ADMIN_TOKEN está correto
- Verifique se o header Authorization está configurado no webhook

## 📝 Comandos Úteis

```bash
# Testar conexões
node scripts/teste-conexao.js

# Ver SQLs para criar tabelas
node scripts/criar-tabelas.js

# Download inicial (2 anos)
node scripts/download-inicial.js

# Forçar atualização via API
curl -X POST http://localhost:5000/api/admin/atualizar-base \
  -H "Authorization: Bearer SEU_ADMIN_TOKEN"

# Ver estatísticas
curl http://localhost:5000/api/stats

# Ver estatísticas detalhadas
curl http://localhost:5000/api/stats/detalhado \
  -H "Authorization: Bearer SEU_ADMIN_TOKEN"
```

## 🎉 Sistema Pronto!

Após seguir todos os passos acima, você terá:

✅ Sistema completo rodando no Replit  
✅ 3 Supabase com 1.5GB total gratuito  
✅ Download inicial dos últimos 2 anos  
✅ Atualização automática diária  
✅ Verificação automática de candidatas  
✅ Dashboard de monitoramento  
✅ API REST completa  

## 📝 Licença

MIT
