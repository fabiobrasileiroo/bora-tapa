# 🎮 Sistema de Denúncias Urbanas - Versão em Memória

Sistema completo de denúncias urbanas com gamificação, funcionando 100% em memória para hackathons e demonstrações.

## 🚀 **Características Principais**

### ✨ **Zero Configuração**
- ❌ Sem banco de dados
- ❌ Sem Prisma ou MySQL
- ❌ Sem configurações complexas
- ✅ Dados mockados prontos para uso
- ✅ APIs funcionais
- ✅ Sistema de gamificação completo

### 🎯 **Funcionalidades Implementadas**

#### 📱 **Interface Completa**
- Dashboard administrativo com métricas em tempo real
- Sistema de denúncias com categorias detalhadas
- Gamificação com pontos, níveis e conquistas
- Notificações e atividade recente
- Design responsivo e minimalista

#### 🎮 **Sistema de Gamificação**
- **Pontos**: Sistema automático de recompensas
- **Níveis**: 15 níveis com thresholds progressivos
- **Conquistas**: 12 conquistas em 5 categorias
- **Streaks**: Sistema de dias consecutivos
- **Ranking**: Leaderboard competitivo

#### 🔧 **APIs Funcionais**
- `/api/auth` - Autenticação por token
- `/api/denuncias` - CRUD de denúncias
- `/api/gamification/profile` - Perfil do usuário
- `/api/gamification/leaderboard` - Rankings
- `/api/gamification/achievements` - Conquistas
- `/api/notifications` - Sistema de notificações

## 🏃‍♂️ **Início Rápido**

\`\`\`bash
# Clone o projeto
git clone [seu-repo]

# Instale dependências
npm install

# Execute o projeto
npm run dev

# Acesse com usuário de teste
http://localhost:3000?token=user-token-456
\`\`\`

## 👥 **Usuários de Teste**

| Nome | Nível | Pontos | Token | Papel |
|------|-------|--------|-------|-------|
| João Silva | 6 | 850 | `user-token-456` | Cidadão |
| Maria Santos | 12 | 1450 | `user-token-789` | Cidadão |
| Ana Oliveira | 15 | 2100 | `admin-token-123` | Admin |
| Carlos Pereira | 3 | 320 | `user-token-101` | Cidadão |
| Lucia Costa | 13 | 1850 | `mod-token-555` | Moderador |

## 🎯 **Rotas Principais**

### 🏠 **Páginas do Usuário**
- `/` - Dashboard principal
- `/denunciar` - Criar nova denúncia
- `/gamificacao` - Sistema de gamificação
- `/minhas-denuncias` - Histórico pessoal
- `/mapa` - Visualização geográfica
- `/dicas` - Dicas de segurança

### 👨‍💼 **Páginas Administrativas**
- `/dashboard` - Dashboard administrativo
- `/admin` - Gerenciamento de denúncias
- `/relatorios` - Relatórios e analytics

## 📊 **Dados Mockados**

### 🗃️ **Estrutura dos Dados**
\`\`\`typescript
// 5 usuários com diferentes perfis
mockUsers: MockUser[]

// 5 denúncias de exemplo
mockDenuncias: MockDenuncia[]

// 12 conquistas organizadas
mockAchievements: MockAchievement[]

// Histórico de pontos
mockPointHistory: MockPointHistory[]

// Notificações do sistema
mockNotifications: MockNotification[]

// Rankings por período
mockLeaderboard: MockLeaderboard[]
\`\`\`

### 🎮 **Sistema de Pontos**
\`\`\`typescript
POINT_VALUES = {
  DENUNCIA_CREATED: 10,      // Criar denúncia
  PHOTO_UPLOADED: 5,         // Adicionar foto
  DENUNCIA_RESOLVED: 20,     // Denúncia resolvida
  FIRST_DENUNCIA: 25,        // Primeira denúncia
  ACHIEVEMENT_UNLOCKED: 50,  // Conquista desbloqueada
  STREAK_BONUS: 5,           // Bônus de streak
}
\`\`\`

### 🏆 **Conquistas Disponíveis**
- **Denúncias**: Primeiro Passo, Repórter Bronze/Prata/Ouro, Lenda
- **Níveis**: Cidadão Ativo, Guardião da Cidade
- **Pontos**: Milionário de Pontos
- **Streaks**: Semana Dedicada, Mês Imparável, Lenda dos Streaks
- **Qualidade**: Especialista em Qualidade

## 🔄 **Fluxo de Gamificação**

1. **Usuário cria denúncia** → Ganha pontos automaticamente
2. **Sistema verifica conquistas** → Desbloqueia se aplicável
3. **Atualiza streak** → Bônus por dias consecutivos
4. **Calcula novo nível** → Notificação se subiu de nível
5. **Atualiza ranking** → Posição no leaderboard

## 🎨 **Design System**

### 🎨 **Cores Principais**
- **Primária**: Cinza escuro (#1f2937)
- **Accent**: Amarelo (#f59e0b)
- **Sucesso**: Verde (#10b981)
- **Aviso**: Laranja (#f97316)
- **Erro**: Vermelho (#ef4444)

### 📱 **Componentes**
- Cards minimalistas com bordas sutis
- Botões com estados hover suaves
- Progress bars animadas
- Badges coloridos por categoria
- Icons do Lucide React

## 🚀 **Para Hackathons**

### ✅ **Vantagens**
- **Setup instantâneo** - Sem configuração de banco
- **Dados realistas** - Mockados com cenários reais
- **Funcionalidade completa** - Todas as features funcionam
- **Performance máxima** - Tudo em memória
- **Demonstração fácil** - URLs com tokens prontos

### 🎯 **Casos de Uso**
- Demonstração de MVP
- Prototipagem rápida
- Testes de usabilidade
- Apresentações para investidores
- Validação de conceito

## 🔧 **Personalização**

### 📝 **Adicionar Novos Usuários**
\`\`\`typescript
// Em lib/mock-data.ts
mockUsers.push({
  id: generateId(),
  name: "Novo Usuário",
  token: "novo-token-123",
  // ... outros campos
})
\`\`\`

### 🏆 **Criar Novas Conquistas**
\`\`\`typescript
// Em lib/mock-data.ts
mockAchievements.push({
  id: generateId(),
  key: "nova_conquista",
  name: "Nova Conquista",
  description: "Descrição da conquista",
  points: 100,
  // ... outros campos
})
\`\`\`

## 📈 **Métricas do Dashboard**

- **1.247** denúncias totais
- **89** pendentes
- **1.058** resolvidas
- **3.421** usuários cadastrados
- **94%** satisfação média
- **3.2 dias** tempo médio de resolução

## 🎉 **Pronto para Produção**

O sistema está completamente funcional e pode ser facilmente convertido para usar um banco de dados real substituindo as funções de memória pelas chamadas do Prisma.

---

**🚀 Sistema 100% funcional, zero configuração, máxima demonstração!**
