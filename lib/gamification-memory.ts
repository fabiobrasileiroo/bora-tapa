import {
  mockDenuncias,
  mockAchievements,
  mockUserAchievements,
  mockPointHistory,
  mockNotifications,
  findUserById,
  findUserByToken,
  findDenunciasByUserId,
  findUserAchievements,
  findPointHistory,
  findLeaderboard,
  generateId,
  type MockUser,
  type MockDenuncia,
  type MockPointHistory,
  type MockUserAchievement,
  type MockNotification,
} from "./mock-data"

// Sistema de Pontos
export const POINT_VALUES = {
  DENUNCIA_CREATED: 10,
  PHOTO_UPLOADED: 5,
  COMMENT_ADDED: 3,
  DENUNCIA_RESOLVED: 20,
  STREAK_BONUS: 5,
  QUALITY_BONUS: 15,
  FIRST_DENUNCIA: 25,
  ACHIEVEMENT_UNLOCKED: 50,
}

// Sistema de Níveis
export const LEVEL_THRESHOLDS = [0, 50, 150, 300, 500, 750, 1050, 1400, 1800, 2250, 2750, 3300, 3900, 4550, 5250, 6000]

export function calculateLevel(totalPoints: number): number {
  let level = 1
  for (let i = 0; i < LEVEL_THRESHOLDS.length; i++) {
    if (totalPoints >= LEVEL_THRESHOLDS[i]) {
      level = i + 1
    } else {
      break
    }
  }
  return level
}

export function getPointsForNextLevel(currentPoints: number): number {
  const currentLevel = calculateLevel(currentPoints)
  if (currentLevel >= LEVEL_THRESHOLDS.length) {
    return 0 // Nível máximo
  }
  return LEVEL_THRESHOLDS[currentLevel] - currentPoints
}

// Adicionar pontos ao usuário (versão em memória)
export async function addPointsMemory(
  userId: string,
  action: keyof typeof POINT_VALUES,
  points?: number,
  description?: string,
  relatedId?: string,
): Promise<MockUser | null> {
  const pointsToAdd = points || POINT_VALUES[action] || 0

  // Buscar usuário atual
  const user = findUserById(userId)
  if (!user) return null

  const oldLevel = user.level
  const newTotalPoints = user.totalPoints + pointsToAdd
  const newLevel = calculateLevel(newTotalPoints)

  // Atualizar usuário em memória
  user.totalPoints = newTotalPoints
  user.level = newLevel
  user.lastActivity = new Date()
  user.updatedAt = new Date()

  // Registrar histórico de pontos
  const pointHistoryEntry: MockPointHistory = {
    id: generateId(),
    userId,
    points: pointsToAdd,
    action: action as any,
    description: description || `${action.replace("_", " ").toLowerCase()}`,
    relatedId,
    createdAt: new Date(),
  }
  mockPointHistory.push(pointHistoryEntry)

  // Se subiu de nível, criar notificação
  if (newLevel > oldLevel) {
    const notification: MockNotification = {
      id: generateId(),
      userId,
      type: "LEVEL_UP",
      title: "🎉 Parabéns! Você subiu de nível!",
      message: `Você alcançou o nível ${newLevel}! Continue fazendo a diferença na sua comunidade.`,
      isRead: false,
      data: { oldLevel, newLevel, totalPoints: newTotalPoints },
      createdAt: new Date(),
    }
    mockNotifications.push(notification)
  }

  // Verificar conquistas
  await checkAchievementsMemory(userId)

  return user
}

// Verificar e desbloquear conquistas (versão em memória)
export async function checkAchievementsMemory(userId: string) {
  const user = findUserById(userId)
  if (!user) return

  const userDenuncias = findDenunciasByUserId(userId)
  const userAchievements = findUserAchievements(userId)
  const unlockedAchievementIds = userAchievements.map((ua) => ua.achievementId)

  for (const achievement of mockAchievements) {
    if (!achievement.isActive || unlockedAchievementIds.includes(achievement.id)) continue

    let shouldUnlock = false

    switch (achievement.key) {
      case "first_report":
        shouldUnlock = userDenuncias.length >= 1
        break
      case "reporter_bronze":
        shouldUnlock = userDenuncias.length >= 5
        break
      case "reporter_silver":
        shouldUnlock = userDenuncias.length >= 15
        break
      case "reporter_gold":
        shouldUnlock = userDenuncias.length >= 50
        break
      case "reporter_legend":
        shouldUnlock = userDenuncias.length >= 100
        break
      case "level_5":
        shouldUnlock = user.level >= 5
        break
      case "level_10":
        shouldUnlock = user.level >= 10
        break
      case "points_1000":
        shouldUnlock = user.totalPoints >= 1000
        break
      case "streak_7":
        shouldUnlock = user.maxStreak >= 7
        break
      case "streak_30":
        shouldUnlock = user.maxStreak >= 30
        break
      case "streak_100":
        shouldUnlock = user.maxStreak >= 100
        break
      case "quality_expert":
        const resolvedCount = userDenuncias.filter((d) => d.status === "RESOLVIDO").length
        shouldUnlock = resolvedCount >= 10
        break
    }

    if (shouldUnlock) {
      await unlockAchievementMemory(userId, achievement.id)
    }
  }
}

// Desbloquear conquista (versão em memória)
export async function unlockAchievementMemory(userId: string, achievementId: string) {
  const achievement = mockAchievements.find((a) => a.id === achievementId)
  if (!achievement) return

  // Verificar se já foi desbloqueada
  const existingAchievement = mockUserAchievements.find(
    (ua) => ua.userId === userId && ua.achievementId === achievementId,
  )
  if (existingAchievement) return

  // Criar registro de conquista
  const userAchievement: MockUserAchievement = {
    id: generateId(),
    userId,
    achievementId,
    unlockedAt: new Date(),
    progress: 100,
  }
  mockUserAchievements.push(userAchievement)

  // Adicionar pontos da conquista
  await addPointsMemory(
    userId,
    "ACHIEVEMENT_UNLOCKED",
    achievement.points,
    `Conquista desbloqueada: ${achievement.name}`,
  )

  // Criar notificação
  const notification: MockNotification = {
    id: generateId(),
    userId,
    type: "ACHIEVEMENT_UNLOCKED",
    title: "🏆 Nova Conquista Desbloqueada!",
    message: `Parabéns! Você desbloqueou: ${achievement.name}`,
    isRead: false,
    data: {
      achievementId,
      achievementName: achievement.name,
      points: achievement.points,
      rarity: achievement.rarity,
    },
    createdAt: new Date(),
  }
  mockNotifications.push(notification)
}

// Atualizar streak do usuário (versão em memória)
export async function updateStreakMemory(userId: string) {
  const user = findUserById(userId)
  if (!user) return

  const today = new Date()
  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)

  const lastActivity = user.lastActivity
  let newStreak = 1

  if (lastActivity) {
    const lastActivityDate = new Date(lastActivity.toDateString())
    const yesterdayDate = new Date(yesterday.toDateString())

    if (lastActivityDate.getTime() === yesterdayDate.getTime()) {
      newStreak = user.currentStreak + 1
    }
  }

  const newMaxStreak = Math.max(user.maxStreak, newStreak)

  // Atualizar usuário
  user.currentStreak = newStreak
  user.maxStreak = newMaxStreak
  user.lastActivity = today
  user.updatedAt = new Date()

  // Bonus por streak
  if (newStreak > 1 && newStreak % 7 === 0) {
    await addPointsMemory(
      userId,
      "STREAK_BONUS",
      POINT_VALUES.STREAK_BONUS * (newStreak / 7),
      `Bônus de ${newStreak} dias consecutivos`,
    )
  }
}

// Criar denúncia (versão em memória)
export async function createDenunciaMemory(
  userId: string,
  denunciaData: {
    categoria: string
    subcategoria: string
    titulo?: string
    descricao: string
    endereco?: string
    latitude?: number
    longitude?: number
    prioridade?: string
  },
): Promise<MockDenuncia> {
  const user = findUserById(userId)
  if (!user) throw new Error("Usuário não encontrado")

  // Verificar se é a primeira denúncia
  const userDenuncias = findDenunciasByUserId(userId)
  const isFirstDenuncia = userDenuncias.length === 0

  // Criar denúncia
  const denuncia: MockDenuncia = {
    id: generateId(),
    userId,
    categoria: denunciaData.categoria,
    subcategoria: denunciaData.subcategoria,
    titulo: denunciaData.titulo || `${denunciaData.categoria} - ${denunciaData.subcategoria}`,
    descricao: denunciaData.descricao,
    endereco: denunciaData.endereco,
    latitude: denunciaData.latitude,
    longitude: denunciaData.longitude,
    prioridade: (denunciaData.prioridade?.toUpperCase() as any) || "MEDIA",
    status: "PENDENTE",
    responsavel: determinarResponsavel(denunciaData.categoria),
    pointsAwarded: 10,
    createdAt: new Date(),
    updatedAt: new Date(),
  }

  mockDenuncias.push(denuncia)

  // Sistema de Gamificação
  if (isFirstDenuncia) {
    await addPointsMemory(userId, "FIRST_DENUNCIA", 25, "Primeira denúncia criada", denuncia.id)
  } else {
    await addPointsMemory(userId, "DENUNCIA_CREATED", 10, "Denúncia criada", denuncia.id)
  }

  // Atualizar streak
  await updateStreakMemory(userId)

  // Criar notificação
  const notification: MockNotification = {
    id: generateId(),
    userId,
    type: "STATUS_UPDATE",
    title: "Denúncia Recebida",
    message: `Sua denúncia #${denuncia.id.slice(-6)} foi recebida e será analisada em breve. Você ganhou ${isFirstDenuncia ? 25 : 10} pontos!`,
    isRead: false,
    data: { denunciaId: denuncia.id, pointsEarned: isFirstDenuncia ? 25 : 10 },
    createdAt: new Date(),
  }
  mockNotifications.push(notification)

  return denuncia
}

function determinarResponsavel(categoria: string): string {
  const responsaveis: { [key: string]: string } = {
    via_publica: "Secretaria de Obras",
    sinalizacao: "Secretaria de Trânsito",
    iluminacao: "Secretaria de Serviços Urbanos",
    drenagem: "Secretaria de Saneamento",
    limpeza: "Secretaria de Limpeza Urbana",
    outros: "Secretaria Geral",
  }

  return responsaveis[categoria] || "Secretaria Geral"
}

// Funções de busca para as APIs
export function getGamificationProfile(userId: string) {
  const user = findUserById(userId)
  if (!user) return null

  const userDenuncias = findDenunciasByUserId(userId)
  const userAchievements = findUserAchievements(userId)
  const pointHistory = findPointHistory(userId)
  const ranking = findLeaderboard("ALL_TIME").find((lb) => lb.userId === userId)

  const stats = {
    totalDenuncias: userDenuncias.length,
    denunciasResolvidas: userDenuncias.filter((d) => d.status === "RESOLVIDO").length,
    totalPoints: user.totalPoints,
    currentLevel: user.level,
    pointsForNextLevel: getPointsForNextLevel(user.totalPoints),
    currentStreak: user.currentStreak,
    maxStreak: user.maxStreak,
    totalAchievements: userAchievements.length,
    lastActivity: user.lastActivity,
  }

  return {
    user: {
      id: user.id,
      name: user.name,
      level: user.level,
      totalPoints: user.totalPoints,
      currentStreak: user.currentStreak,
      maxStreak: user.maxStreak,
    },
    stats,
    achievements: userAchievements.map((ua) => {
      const achievement = mockAchievements.find((a) => a.id === ua.achievementId)
      return {
        ...ua,
        achievement,
      }
    }),
    recentActivity: pointHistory.slice(0, 10),
    ranking: ranking?.position || null,
  }
}

export function getLeaderboardData(period: "WEEKLY" | "MONTHLY" | "ALL_TIME", limit = 50) {
  const leaderboard = findLeaderboard(period).slice(0, limit)

  return leaderboard.map((entry) => {
    const user = findUserById(entry.userId)
    return {
      position: entry.position,
      user: {
        id: user?.id || "",
        name: user?.name || `Usuário ${entry.userId.slice(-6)}`,
        level: user?.level || 1,
      },
      points: entry.points,
      isCurrentUser: false, // Será definido na API
    }
  })
}

export function getAchievementsData(userId: string) {
  const userAchievements = findUserAchievements(userId)
  const unlockedIds = userAchievements.map((ua) => ua.achievementId)

  // Organizar por categoria
  const achievementsByCategory = mockAchievements.reduce((acc, achievement) => {
    if (!acc[achievement.category]) {
      acc[achievement.category] = []
    }

    const userAchievement = userAchievements.find((ua) => ua.achievementId === achievement.id)

    acc[achievement.category].push({
      ...achievement,
      isUnlocked: unlockedIds.includes(achievement.id),
      unlockedAt: userAchievement?.unlockedAt || null,
    })

    return acc
  }, {} as any)

  return {
    achievementsByCategory,
    stats: {
      total: mockAchievements.length,
      unlocked: userAchievements.length,
      progress: Math.round((userAchievements.length / mockAchievements.length) * 100),
    },
  }
}

// Exportar função de busca por token
export { findUserByToken }
