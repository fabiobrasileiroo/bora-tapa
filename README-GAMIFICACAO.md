# 🎮 Sistema de Gamificação - Hackathon Ready!

## 🚀 **Sistema Completo Implementado**

### ✨ **Funcionalidades de Gamificação:**

1. **🏆 Sistema de Pontos**
   - Pontos por denúncias (+10)
   - Pontos por fotos (+5)
   - Pontos por resolução (+20)
   - Bônus de primeira denúncia (+25)
   - Bônus de sequência (+5 por semana)

2. **📈 Sistema de Níveis**
   - 15+ níveis disponíveis
   - Progressão baseada em pontos
   - Cores diferentes por nível
   - Notificações de level up

3. **🏅 Sistema de Conquistas**
   - 18 conquistas únicas
   - 4 categorias: Denúncias, Engajamento, Qualidade, Especiais
   - 4 raridades: Comum, Raro, Épico, Lendário
   - Sistema de desbloqueio automático

4. **🔥 Sistema de Sequência (Streak)**
   - Contador de dias consecutivos
   - Bônus por sequências longas
   - Conquistas específicas de streak

5. **🏆 Ranking/Leaderboard**
   - Rankings semanal, mensal e geral
   - Posicionamento automático
   - Interface competitiva

### 🎯 **Conquistas Disponíveis:**

#### 🎯 **Denúncias:**
- 🚀 **Primeiro Passo** - Primeira denúncia (25pts)
- 🥉 **Cidadão Ativo** - 5 denúncias (50pts)
- 🥈 **Guardião da Cidade** - 15 denúncias (100pts)
- 🥇 **Herói Urbano** - 50 denúncias (250pts)
- 👑 **Lenda Viva** - 100 denúncias (500pts)

#### 👥 **Engajamento:**
- 🦋 **Borboleta Social** - 10 comentários (75pts)
- 📸 **Fotógrafo Urbano** - 20 fotos (100pts)

#### ⭐ **Qualidade:**
- ⭐ **Especialista em Qualidade** - 10 resolvidas (150pts)
- 🔍 **Mestre dos Detalhes** - Descrições detalhadas (100pts)

#### 🔥 **Sequência:**
- 🔥 **Semana Dedicada** - 7 dias (100pts)
- 🌟 **Mês Imparável** - 30 dias (300pts)
- 💎 **Centenário** - 100 dias (1000pts)

#### 🎁 **Especiais:**
- 🌅 **Madrugador** - Denúncia antes das 6h (50pts)
- 🦉 **Coruja Noturna** - Denúncia após 23h (50pts)
- ⚔️ **Guerreiro de Fim de Semana** - 10 denúncias no fim de semana (100pts)

### 🛠️ **Configuração Rápida:**

\`\`\`bash
# 1. Executar script de setup
chmod +x scripts/setup-gamification.sh
./scripts/setup-gamification.sh

# 2. Ou manualmente:
npm install
npm run db:generate
npm run db:push
npm run db:seed
npx tsx prisma/seed-gamification.ts
npm run dev
\`\`\`

### 🎮 **Como Testar:**

1. **Acesse com token:** `http://localhost:3000?token=user-token-456`
2. **Vá para gamificação:** `/gamificacao`
3. **Faça denúncias** para ganhar pontos
4. **Veja conquistas** sendo desbloqueadas
5. **Compete no ranking** com outros usuários

### 👥 **Usuários de Teste (Dados Mocados):**

| Token | Nome | Nível | Pontos | Sequência |
|-------|------|-------|--------|-----------|
| `user-token-456` | João Silva | 6 | 450 | 12 dias |
| `user-token-789` | Maria Santos | 12 | 1250 | 5 dias |
| `user-token-101` | Pedro Costa | 9 | 890 | 8 dias |
| `user-token-202` | Ana Oliveira | 15 | 2100 | 30 dias |
| `user-token-303` | Carlos Lima | 7 | 650 | 3 dias |

### 🎯 **APIs de Gamificação:**

\`\`\`typescript
// Perfil do usuário
GET /api/gamification/profile?token=TOKEN

// Ranking
GET /api/gamification/leaderboard?token=TOKEN&period=ALL_TIME

// Conquistas
GET /api/gamification/achievements?token=TOKEN
\`\`\`

### 🎨 **Interface Gamificada:**

- **Perfil colorido** com gradientes por nível
- **Barra de progresso** para próximo nível
- **Conquistas organizadas** por categoria e raridade
- **Ranking competitivo** com posições
- **Histórico de atividades** com pontos
- **Dicas de gamificação** para engajamento

### 🔄 **Sistema Automático:**

- ✅ **Pontos automáticos** ao criar denúncias
- ✅ **Conquistas desbloqueadas** automaticamente
- ✅ **Níveis calculados** em tempo real
- ✅ **Ranking atualizado** dinamicamente
- ✅ **Notificações** de level up e conquistas
- ✅ **Streak tracking** diário

### 🏆 **Perfeito para Hackathon:**

- **Dados mocados** prontos para demonstração
- **Interface visual** impactante
- **Sistema completo** e funcional
- **Fácil de testar** e apresentar
- **Engajamento garantido** dos usuários

## 🎉 **Pronto para Impressionar!**

O sistema está **100% funcional** com dados de teste, interface completa e todas as mecânicas de gamificação implementadas. Perfeito para demonstrar em hackathons e impressionar os jurados!
