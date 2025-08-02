import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

async function seedGamification() {
  console.log("🎮 Iniciando seed de gamificação...")

  // Criar conquistas
  const achievements = [
    // Categoria: DENUNCIAS
    {
      key: "first_report",
      name: "Primeiro Passo",
      description: "Faça sua primeira denúncia e comece a fazer a diferença!",
      icon: "🚀",
      category: "DENUNCIAS",
      points: 25,
      rarity: "COMMON",
      requirement: { denuncias: 1 },
    },
    {
      key: "reporter_bronze",
      name: "Cidadão Ativo",
      description: "Faça 5 denúncias e mostre seu comprometimento",
      icon: "🥉",
      category: "DENUNCIAS",
      points: 50,
      rarity: "COMMON",
      requirement: { denuncias: 5 },
    },
    {
      key: "reporter_silver",
      name: "Guardião da Cidade",
      description: "Faça 15 denúncias e seja um verdadeiro guardião",
      icon: "🥈",
      category: "DENUNCIAS",
      points: 100,
      rarity: "RARE",
      requirement: { denuncias: 15 },
    },
    {
      key: "reporter_gold",
      name: "Herói Urbano",
      description: "Faça 50 denúncias e torne-se um herói da sua comunidade",
      icon: "🥇",
      category: "DENUNCIAS",
      points: 250,
      rarity: "EPIC",
      requirement: { denuncias: 50 },
    },
    {
      key: "reporter_legend",
      name: "Lenda Viva",
      description: "Faça 100 denúncias e entre para a história",
      icon: "👑",
      category: "DENUNCIAS",
      points: 500,
      rarity: "LEGENDARY",
      requirement: { denuncias: 100 },
    },

    // Categoria: ENGAGEMENT
    {
      key: "social_butterfly",
      name: "Borboleta Social",
      description: "Comente em 10 denúncias diferentes",
      icon: "🦋",
      category: "ENGAGEMENT",
      points: 75,
      rarity: "RARE",
      requirement: { comments: 10 },
    },
    {
      key: "photographer",
      name: "Fotógrafo Urbano",
      description: "Adicione fotos em 20 denúncias",
      icon: "📸",
      category: "ENGAGEMENT",
      points: 100,
      rarity: "RARE",
      requirement: { photos: 20 },
    },

    // Categoria: QUALITY
    {
      key: "quality_expert",
      name: "Especialista em Qualidade",
      description: "Tenha 10 denúncias resolvidas",
      icon: "⭐",
      category: "QUALITY",
      points: 150,
      rarity: "EPIC",
      requirement: { resolved: 10 },
    },
    {
      key: "detail_master",
      name: "Mestre dos Detalhes",
      description: "Faça denúncias com descrições detalhadas (média de 100+ caracteres)",
      icon: "🔍",
      category: "QUALITY",
      points: 100,
      rarity: "RARE",
      requirement: { detailed_reports: 15 },
    },

    // Categoria: STREAK
    {
      key: "streak_7",
      name: "Semana Dedicada",
      description: "Mantenha uma sequência de 7 dias",
      icon: "🔥",
      category: "STREAK",
      points: 100,
      rarity: "RARE",
      requirement: { streak: 7 },
    },
    {
      key: "streak_30",
      name: "Mês Imparável",
      description: "Mantenha uma sequência de 30 dias",
      icon: "🌟",
      category: "STREAK",
      points: 300,
      rarity: "EPIC",
      requirement: { streak: 30 },
    },
    {
      key: "streak_100",
      name: "Centenário",
      description: "Mantenha uma sequência de 100 dias",
      icon: "💎",
      category: "STREAK",
      points: 1000,
      rarity: "LEGENDARY",
      requirement: { streak: 100 },
    },

    // Categoria: SPECIAL
    {
      key: "early_bird",
      name: "Madrugador",
      description: "Faça uma denúncia antes das 6h da manhã",
      icon: "🌅",
      category: "SPECIAL",
      points: 50,
      rarity: "RARE",
      requirement: { early_morning: 1 },
    },
    {
      key: "night_owl",
      name: "Coruja Noturna",
      description: "Faça uma denúncia depois das 23h",
      icon: "🦉",
      category: "SPECIAL",
      points: 50,
      rarity: "RARE",
      requirement: { late_night: 1 },
    },
    {
      key: "weekend_warrior",
      name: "Guerreiro de Fim de Semana",
      description: "Faça 10 denúncias nos fins de semana",
      icon: "⚔️",
      category: "SPECIAL",
      points: 100,
      rarity: "EPIC",
      requirement: { weekend_reports: 10 },
    },
    {
      key: "level_5",
      name: "Veterano",
      description: "Alcance o nível 5",
      icon: "🎖️",
      category: "SPECIAL",
      points: 100,
      rarity: "RARE",
      requirement: { level: 5 },
    },
    {
      key: "level_10",
      name: "Especialista",
      description: "Alcance o nível 10",
      icon: "🏆",
      category: "SPECIAL",
      points: 200,
      rarity: "EPIC",
      requirement: { level: 10 },
    },
    {
      key: "points_1000",
      name: "Milionário de Pontos",
      description: "Acumule 1000 pontos",
      icon: "💰",
      category: "SPECIAL",
      points: 100,
      rarity: "EPIC",
      requirement: { points: 1000 },
    },
  ]

  for (const achievement of achievements) {
    await prisma.achievement.upsert({
      where: { key: achievement.key },
      update: {},
      create: {
        key: achievement.key,
        name: achievement.name,
        description: achievement.description,
        icon: achievement.icon,
        category: achievement.category as any,
        points: achievement.points,
        rarity: achievement.rarity as any,
        requirement: achievement.requirement,
      },
    })
  }

  // Criar dados de teste para usuários
  const testUsers = [
    {
      sasiToken: "user-token-456",
      name: "João Silva",
      totalPoints: 450,
      level: 6,
      currentStreak: 12,
      maxStreak: 15,
    },
    {
      sasiToken: "user-token-789",
      name: "Maria Santos",
      totalPoints: 1250,
      level: 12,
      currentStreak: 5,
      maxStreak: 25,
    },
    {
      sasiToken: "user-token-101",
      name: "Pedro Costa",
      totalPoints: 890,
      level: 9,
      currentStreak: 8,
      maxStreak: 20,
    },
    {
      sasiToken: "user-token-202",
      name: "Ana Oliveira",
      totalPoints: 2100,
      level: 15,
      currentStreak: 30,
      maxStreak: 45,
    },
    {
      sasiToken: "user-token-303",
      name: "Carlos Lima",
      totalPoints: 650,
      level: 7,
      currentStreak: 3,
      maxStreak: 12,
    },
  ]

  for (const userData of testUsers) {
    const user = await prisma.user.upsert({
      where: { sasiToken: userData.sasiToken },
      update: {
        totalPoints: userData.totalPoints,
        level: userData.level,
        currentStreak: userData.currentStreak,
        maxStreak: userData.maxStreak,
        lastActivity: new Date(),
      },
      create: {
        sasiToken: userData.sasiToken,
        name: userData.name,
        totalPoints: userData.totalPoints,
        level: userData.level,
        currentStreak: userData.currentStreak,
        maxStreak: userData.maxStreak,
        lastActivity: new Date(),
        role: "CITIZEN",
      },
    })

    // Criar histórico de pontos para cada usuário
    const pointActions = [
      { action: "DENUNCIA_CREATED", points: 10, description: "Denúncia criada" },
      { action: "PHOTO_UPLOADED", points: 5, description: "Foto adicionada" },
      { action: "DENUNCIA_RESOLVED", points: 20, description: "Denúncia resolvida" },
      { action: "STREAK_BONUS", points: 15, description: "Bônus de sequência" },
      { action: "ACHIEVEMENT_UNLOCKED", points: 50, description: "Conquista desbloqueada" },
    ]

    for (let i = 0; i < 10; i++) {
      const randomAction = pointActions[Math.floor(Math.random() * pointActions.length)]
      const randomDate = new Date()
      randomDate.setDate(randomDate.getDate() - Math.floor(Math.random() * 30))

      await prisma.pointHistory.create({
        data: {
          userId: user.id,
          points: randomAction.points,
          action: randomAction.action as any,
          description: randomAction.description,
          createdAt: randomDate,
        },
      })
    }

    // Desbloquear algumas conquistas aleatórias
    const allAchievements = await prisma.achievement.findMany()
    const randomAchievements = allAchievements
      .sort(() => 0.5 - Math.random())
      .slice(0, Math.floor(Math.random() * 5) + 2)

    for (const achievement of randomAchievements) {
      await prisma.userAchievement.upsert({
        where: {
          userId_achievementId: {
            userId: user.id,
            achievementId: achievement.id,
          },
        },
        update: {},
        create: {
          userId: user.id,
          achievementId: achievement.id,
          unlockedAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
        },
      })
    }
  }

  // Criar leaderboard
  const users = await prisma.user.findMany({
    orderBy: { totalPoints: "desc" },
  })

  const periods = ["WEEKLY", "MONTHLY", "ALL_TIME"] as const

  for (const period of periods) {
    for (let i = 0; i < users.length; i++) {
      const user = users[i]
      let points = user.totalPoints

      // Simular pontos diferentes para períodos diferentes
      if (period === "WEEKLY") {
        points = Math.floor(user.totalPoints * 0.1 + Math.random() * 50)
      } else if (period === "MONTHLY") {
        points = Math.floor(user.totalPoints * 0.4 + Math.random() * 200)
      }

      await prisma.leaderboard.upsert({
        where: {
          userId_period: {
            userId: user.id,
            period: period,
          },
        },
        update: {
          points: points,
          position: i + 1,
        },
        create: {
          userId: user.id,
          period: period,
          points: points,
          position: i + 1,
        },
      })
    }
  }

  console.log("✅ Seed de gamificação concluído!")
}

seedGamification()
  .catch((e) => {
    console.error("❌ Erro no seed de gamificação:", e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
