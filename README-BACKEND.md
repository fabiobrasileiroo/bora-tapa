# Backend - Sistema de Denúncias Urbanas

## 🚀 Configuração Rápida

### 1. Instalar Dependências
\`\`\`bash
npm install
\`\`\`

### 2. Configurar Banco de Dados
\`\`\`bash
# Copiar arquivo de ambiente
cp .env.example .env

# Editar .env com suas configurações MySQL
DATABASE_URL="mysql://usuario:senha@localhost:3306/denuncia_urbana"
\`\`\`

### 3. Configurar Prisma
\`\`\`bash
# Gerar cliente Prisma
npm run db:generate

# Aplicar schema ao banco
npm run db:push

# Executar seed (dados iniciais)
npm run db:seed
\`\`\`

### 4. Executar Aplicação
\`\`\`bash
npm run dev
\`\`\`

## 🔐 Autenticação por Token

### Como Funcionar
1. **URL com Token**: `http://localhost:3000?token=SEU_TOKEN_SASI`
2. **Criação Automática**: Se o token não existir, cria novo usuário
3. **Identificação Única**: Cada token SASI = 1 usuário único

### Exemplos de Uso
\`\`\`bash
# Usuário comum
http://localhost:3000?token=user-token-456

# Administrador
http://localhost:3000?token=admin-token-123

# Novo usuário (será criado automaticamente)
http://localhost:3000?token=novo-usuario-789
\`\`\`

## 📡 API Endpoints

### Autenticação
- `GET /api/auth?token=TOKEN` - Buscar/criar usuário
- `PUT /api/auth?token=TOKEN` - Atualizar perfil

### Denúncias
- `POST /api/denuncias?token=TOKEN` - Criar denúncia
- `GET /api/denuncias?token=TOKEN` - Listar denúncias
- `GET /api/denuncias/[id]?token=TOKEN` - Buscar denúncia
- `PUT /api/denuncias/[id]?token=TOKEN` - Atualizar denúncia

### Notificações
- `GET /api/notifications?token=TOKEN` - Listar notificações
- `PUT /api/notifications?token=TOKEN` - Marcar como lida

## 🗃️ Estrutura do Banco

### Principais Tabelas
- **users** - Usuários do sistema
- **denuncias** - Denúncias urbanas
- **photos** - Fotos das denúncias
- **comments** - Comentários e atualizações
- **notifications** - Notificações do usuário
- **status_history** - Histórico de mudanças

### Relacionamentos
- User → Denuncias (1:N)
- Denuncia → Photos (1:N)
- Denuncia → Comments (1:N)
- User → Notifications (1:N)

## 🔧 Comandos Úteis

\`\`\`bash
# Visualizar banco de dados
npm run db:studio

# Reset completo do banco
npm run db:push --force-reset
npm run db:seed

# Gerar nova migração
npm run db:migrate

# Ver logs do Prisma
DEBUG=prisma:* npm run dev
\`\`\`

## 🌐 Integração SASI

### Configuração
1. Adicionar variáveis no `.env`:
\`\`\`env
SASI_API_URL="https://api.sasi.io"
SASI_API_KEY="sua-chave-api"
\`\`\`

2. **Webhook SASI** (opcional):
\`\`\`
POST /api/denuncias/webhook
\`\`\`

### Fluxo de Integração
1. **SASI** envia usuário com token único
2. **Sistema** cria/busca usuário automaticamente
3. **Usuário** pode fazer denúncias normalmente
4. **Dados** ficam isolados por token SASI

## 📱 Uso no App SASI

### Embed como WebView
\`\`\`javascript
// No app SASI
const webViewUrl = `https://seu-dominio.com?token=${userToken}`
\`\`\`

### Comunicação Bidirecional
\`\`\`javascript
// Receber dados do WebView
window.addEventListener('message', (event) => {
  if (event.data.type === 'DENUNCIA_CREATED') {
    // Atualizar interface SASI
  }
})
\`\`\`

## 🚨 Segurança

- ✅ **Tokens únicos** por usuário SASI
- ✅ **Validação** em todas as rotas
- ✅ **Isolamento** de dados por usuário
- ✅ **Sanitização** de inputs
- ✅ **Rate limiting** (recomendado)

## 📊 Monitoramento

### Logs Importantes
- Criação de usuários
- Denúncias por status
- Erros de autenticação
- Performance das queries

### Métricas Sugeridas
- Usuários ativos por dia
- Denúncias por categoria
- Tempo médio de resolução
- Taxa de satisfação
