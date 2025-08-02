import { prisma } from "./prisma"
import type { PointAction } from "@prisma/client"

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

// Adicionar pontos ao usuário
export async function addPoints(
  userId: string,
  action: PointAction,
  points?: number,
  description?: string,
  relatedId?: string,
) {
  const pointsToAdd = points || POINT_VALUES[action] || 0

  // Buscar usuário atual
  const user = await prisma.user.findUnique({
    where: { id: userId },
  })

  if (!user) return null

  const oldLevel = user.level
  const newTotalPoints = user.totalPoints + pointsToAdd
  const newLevel = calculateLevel(newTotalPoints)

  // Atualizar usuário
  const updatedUser = await prisma.user.update({
    where: { id: userId },
    data: {
      totalPoints: newTotalPoints,
      level: newLevel,
      lastActivity: new Date(),
    },
  })

  // Registrar histórico de pontos
  await prisma.pointHistory.create({
    data: {
      userId,
      points: pointsToAdd,
      action,
      description: description || `${action.replace("_", " ").toLowerCase()}`,
      relatedId,
    },
  })

  // Se subiu de nível, criar notificação
  if (newLevel > oldLevel) {
    await prisma.notification.create({
      data: {
        userId,
        type: "LEVEL_UP",
        title: "🎉 Parabéns! Você subiu de nível!",
        message: `Você alcançou o nível ${newLevel}! Continue fazendo a diferença na sua comunidade.`,
        data: JSON.stringify({ oldLevel, newLevel, totalPoints: newTotalPoints }),
      },
    })
  }

  // Verificar conquistas
  await checkAchievements(userId)

  return updatedUser
}

// Verificar e desbloquear conquistas
export async function checkAchievements(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      denuncias: true,
      userAchievements: {
        include: { achievement: true },
      },
    },
  })

  if (!user) return

  const achievements = await prisma.achievement.findMany({
    where: { isActive: true },
  })

  const unlockedAchievements = user.userAchievements.map((ua) => ua.achievement.key)

  for (const achievement of achievements) {
    if (unlockedAchievements.includes(achievement.key)) continue

    const requirement = achievement.requirement as any
    let shouldUnlock = false

    switch (achievement.key) {
      case "first_report":
        shouldUnlock = user.denuncias.length >= 1
        break
      case "reporter_bronze":
        shouldUnlock = user.denuncias.length >= 5
        break
      case "reporter_silver":
        shouldUnlock = user.denuncias.length >= 15
        break
      case "reporter_gold":
        shouldUnlock = user.denuncias.length >= 50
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
      case "quality_expert":
        const resolvedCount = user.denuncias.filter((d) => d.status === "RESOLVIDO").length
        shouldUnlock = resolvedCount >= 10
        break
    }

    if (shouldUnlock) {
      await unlockAchievement(userId, achievement.id)
    }
  }
}

// Desbloquear conquista
export async function unlockAchievement(userId: string, achievementId: string) {
  const achievement = await prisma.achievement.findUnique({
    where: { id: achievementId },
  })

  if (!achievement) return

  // Criar registro de conquista
  await prisma.userAchievement.create({
    data: {
      userId,
      achievementId,
    },
  })

  // Adicionar pontos da conquista
  await addPoints(userId, "ACHIEVEMENT_UNLOCKED", achievement.points, `Conquista desbloqueada: ${achievement.name}`)

  // Criar notificação
  await prisma.notification.create({
    data: {
      userId,
      type: "ACHIEVEMENT_UNLOCKED",
      title: "🏆 Nova Conquista Desbloqueada!",
      message: `Parabéns! Você desbloqueou: ${achievement.name}`,
      data: JSON.stringify({
        achievementId,
        achievementName: achievement.name,
        points: achievement.points,
        rarity: achievement.rarity,
      }),
    },
  })
}

// Atualizar streak do usuário
export async function updateStreak(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
  })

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

  await prisma.user.update({
    where: { id: userId },
    data: {
      currentStreak: newStreak,
      maxStreak: newMaxStreak,
      lastActivity: today,
    },
  })

  // Bonus por streak
  if (newStreak > 1 && newStreak % 7 === 0) {
    await addPoints(
      userId,
      "STREAK_BONUS",
      POINT_VALUES.STREAK_BONUS * (newStreak / 7),
      `Bônus de ${newStreak} dias consecutivos`,
    )
  }
}

// Atualizar leaderboard
export async function updateLeaderboard() {
  const periods = ["WEEKLY", "MONTHLY", "ALL_TIME"] as const

  for (const period of periods) {
    let dateFilter = {}

    if (period === "WEEKLY") {
      const weekAgo = new Date()
      weekAgo.setDate(weekAgo.getDate() - 7)
      dateFilter = { gte: weekAgo }
    } else if (period === "MONTHLY") {
      const monthAgo = new Date()
      monthAgo.setMonth(monthAgo.getMonth() - 1)
      dateFilter = { gte: monthAgo }
    }

    // Buscar pontos por usuário no período
    const userPoints = await prisma.pointHistory.groupBy({
      by: ["userId"],
      where: period !== "ALL_TIME" ? { createdAt: dateFilter } : {},
      _sum: { points: true },
      orderBy: { _sum: { points: "desc" } },
    })

    // Atualizar leaderboard
    for (let i = 0; i < userPoints.length; i++) {
      const userPoint = userPoints[i]
      await prisma.leaderboard.upsert({
        where: {
          userId_period: {
            userId: userPoint.userId,
            period: period,
          },
        },
        update: {
          points: userPoint._sum.points || 0,
          position: i + 1,
          updatedAt: new Date(),
        },
        create: {
          userId: userPoint.userId,
          period: period,
          points: userPoint._sum.points || 0,
          position: i + 1,
        },
      })
    }
  }
}
