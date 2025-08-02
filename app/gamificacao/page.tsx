"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  ArrowLeft,
  Trophy,
  Star,
  Target,
  TrendingUp,
  Award,
  Zap,
  Crown,
  Medal,
  Flame,
  Users,
  Calendar,
  Gift,
} from "lucide-react"
import Link from "next/link"

interface UserProfile {
  user: {
    id: string
    name: string
    level: number
    totalPoints: number
    currentStreak: number
    maxStreak: number
  }
  stats: {
    totalDenuncias: number
    denunciasResolvidas: number
    totalPoints: number
    currentLevel: number
    pointsForNextLevel: number
    currentStreak: number
    maxStreak: number
    totalAchievements: number
  }
  achievements: any[]
  recentActivity: any[]
  ranking: number | null
}

interface LeaderboardEntry {
  position: number
  user: {
    id: string
    name: string
    level: number
  }
  points: number
  isCurrentUser: boolean
}

export default function GamificacaoPage() {
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([])
  const [achievements, setAchievements] = useState<any>({})
  const [isLoading, setIsLoading] = useState(true)
  const [selectedPeriod, setSelectedPeriod] = useState("ALL_TIME")

  // Mock token para teste
  const mockToken = "user-token-456"

  useEffect(() => {
    loadGamificationData()
  }, [selectedPeriod])

  const loadGamificationData = async () => {
    setIsLoading(true)
    try {
      // Carregar perfil
      const profileRes = await fetch(`/api/gamification/profile?token=${mockToken}`)
      if (profileRes.ok) {
        const profileData = await profileRes.json()
        setProfile(profileData.data)
      }

      // Carregar leaderboard
      const leaderboardRes = await fetch(
        `/api/gamification/leaderboard?token=${mockToken}&period=${selectedPeriod}&limit=20`,
      )
      if (leaderboardRes.ok) {
        const leaderboardData = await leaderboardRes.json()
        setLeaderboard(leaderboardData.data.leaderboard)
      }

      // Carregar conquistas
      const achievementsRes = await fetch(`/api/gamification/achievements?token=${mockToken}`)
      if (achievementsRes.ok) {
        const achievementsData = await achievementsRes.json()
        setAchievements(achievementsData.data)
      }
    } catch (error) {
      console.error("Erro ao carregar dados:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const getLevelColor = (level: number) => {
    if (level >= 15) return "from-purple-500 to-pink-500"
    if (level >= 10) return "from-yellow-400 to-orange-500"
    if (level >= 5) return "from-blue-500 to-cyan-500"
    return "from-green-500 to-emerald-500"
  }

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "LEGENDARY":
        return "from-purple-500 to-pink-500"
      case "EPIC":
        return "from-purple-400 to-blue-500"
      case "RARE":
        return "from-blue-500 to-cyan-500"
      case "COMMON":
        return "from-gray-400 to-gray-500"
      default:
        return "from-gray-400 to-gray-500"
    }
  }

  const getRarityIcon = (rarity: string) => {
    switch (rarity) {
      case "LEGENDARY":
        return <Crown className="w-4 h-4" />
      case "EPIC":
        return <Star className="w-4 h-4" />
      case "RARE":
        return <Medal className="w-4 h-4" />
      case "COMMON":
        return <Award className="w-4 h-4" />
      default:
        return <Award className="w-4 h-4" />
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-400 mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando gamificação...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b px-4 py-4 flex items-center">
        <Link href="/">
          <Button variant="ghost" size="sm" className="text-gray-600 hover:bg-gray-100 p-2">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <h1 className="ml-3 text-xl font-semibold text-gray-900">Gamificação</h1>
        <Badge className="ml-auto bg-yellow-400 text-gray-900">
          <Trophy className="w-4 h-4 mr-1" />
          Nível {profile?.user.level || 1}
        </Badge>
      </div>

      <div className="p-4">
        {/* Perfil do Usuário */}
        {profile && (
          <Card className={`mb-6 bg-gradient-to-r ${getLevelColor(profile.user.level)} text-white`}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold">{profile.user.name || "Cidadão Ativo"}</h2>
                  <p className="text-white/80">
                    Nível {profile.user.level} • {profile.user.totalPoints} pontos
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold">{profile.ranking ? `#${profile.ranking}` : "🏆"}</div>
                  <p className="text-white/80 text-sm">Ranking</p>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Progresso para o próximo nível</span>
                    <span>{profile.stats.pointsForNextLevel} pontos restantes</span>
                  </div>
                  <Progress
                    value={profile.stats.pointsForNextLevel > 0 ? ((profile.user.totalPoints % 100) / 100) * 100 : 100}
                    className="h-2 bg-white/20"
                  />
                </div>

                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold">{profile.stats.totalDenuncias}</div>
                    <div className="text-white/80 text-xs">Denúncias</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold flex items-center justify-center">
                      <Flame className="w-5 h-5 mr-1" />
                      {profile.user.currentStreak}
                    </div>
                    <div className="text-white/80 text-xs">Sequência</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{profile.stats.totalAchievements}</div>
                    <div className="text-white/80 text-xs">Conquistas</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Tabs */}
        <Tabs defaultValue="conquistas" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-white">
            <TabsTrigger value="conquistas">Conquistas</TabsTrigger>
            <TabsTrigger value="ranking">Ranking</TabsTrigger>
            <TabsTrigger value="atividade">Atividade</TabsTrigger>
          </TabsList>

          {/* Tab Conquistas */}
          <TabsContent value="conquistas" className="space-y-4">
            {achievements.achievementsByCategory &&
              Object.entries(achievements.achievementsByCategory).map(
                ([category, categoryAchievements]: [string, any]) => (
                  <Card key={category} className="bg-white/80 backdrop-blur">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg capitalize flex items-center">
                        {category === "DENUNCIAS" && <Target className="w-5 h-5 mr-2" />}
                        {category === "ENGAGEMENT" && <Users className="w-5 h-5 mr-2" />}
                        {category === "QUALITY" && <Star className="w-5 h-5 mr-2" />}
                        {category === "STREAK" && <Flame className="w-5 h-5 mr-2" />}
                        {category === "SPECIAL" && <Gift className="w-5 h-5 mr-2" />}
                        {category.toLowerCase().replace("_", " ")}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 gap-3">
                        {categoryAchievements.map((achievement: any) => (
                          <div
                            key={achievement.id}
                            className={`p-4 rounded-lg border-2 transition-all ${
                              achievement.isUnlocked
                                ? `bg-gradient-to-r ${getRarityColor(achievement.rarity)} text-white border-transparent`
                                : "bg-gray-50 border-gray-200 text-gray-600"
                            }`}
                          >
                            <div className="flex items-start justify-between">
                              <div className="flex items-start space-x-3">
                                <div className={`text-2xl ${achievement.isUnlocked ? "grayscale-0" : "grayscale"}`}>
                                  {achievement.icon}
                                </div>
                                <div className="flex-1">
                                  <h3
                                    className={`font-semibold ${achievement.isUnlocked ? "text-white" : "text-gray-900"}`}
                                  >
                                    {achievement.name}
                                  </h3>
                                  <p
                                    className={`text-sm ${achievement.isUnlocked ? "text-white/80" : "text-gray-600"}`}
                                  >
                                    {achievement.description}
                                  </p>
                                  {achievement.isUnlocked && achievement.unlockedAt && (
                                    <p className="text-xs text-white/60 mt-1">
                                      Desbloqueado em {new Date(achievement.unlockedAt).toLocaleDateString()}
                                    </p>
                                  )}
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="flex items-center space-x-1 mb-1">
                                  {getRarityIcon(achievement.rarity)}
                                  <span
                                    className={`text-sm font-medium ${achievement.isUnlocked ? "text-white" : "text-gray-600"}`}
                                  >
                                    {achievement.points}pts
                                  </span>
                                </div>
                                {achievement.isUnlocked && (
                                  <Badge className="bg-white/20 text-white border-white/30">✓ Conquistado</Badge>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ),
              )}

            {achievements.stats && (
              <Card className="bg-white/80 backdrop-blur">
                <CardContent className="p-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900 mb-2">
                      {achievements.stats.unlocked}/{achievements.stats.total}
                    </div>
                    <p className="text-gray-600 mb-3">Conquistas Desbloqueadas</p>
                    <Progress value={achievements.stats.progress} className="h-3" />
                    <p className="text-sm text-gray-500 mt-2">{achievements.stats.progress}% completo</p>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Tab Ranking */}
          <TabsContent value="ranking" className="space-y-4">
            <Card className="bg-white/80 backdrop-blur">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center">
                    <Trophy className="w-5 h-5 mr-2" />
                    Ranking de Cidadãos
                  </CardTitle>
                  <div className="flex space-x-2">
                    <Button
                      variant={selectedPeriod === "WEEKLY" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedPeriod("WEEKLY")}
                      className="text-xs"
                    >
                      Semanal
                    </Button>
                    <Button
                      variant={selectedPeriod === "MONTHLY" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedPeriod("MONTHLY")}
                      className="text-xs"
                    >
                      Mensal
                    </Button>
                    <Button
                      variant={selectedPeriod === "ALL_TIME" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedPeriod("ALL_TIME")}
                      className="text-xs"
                    >
                      Geral
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {leaderboard.map((entry, index) => (
                    <div
                      key={entry.user.id}
                      className={`flex items-center justify-between p-3 rounded-lg ${
                        entry.isCurrentUser ? "bg-yellow-50 border-2 border-yellow-200" : "bg-gray-50"
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                            entry.position === 1
                              ? "bg-yellow-400 text-gray-900"
                              : entry.position === 2
                                ? "bg-gray-300 text-gray-700"
                                : entry.position === 3
                                  ? "bg-orange-400 text-white"
                                  : "bg-gray-200 text-gray-600"
                          }`}
                        >
                          {entry.position <= 3
                            ? entry.position === 1
                              ? "🥇"
                              : entry.position === 2
                                ? "🥈"
                                : "🥉"
                            : entry.position}
                        </div>
                        <div>
                          <h3 className={`font-semibold ${entry.isCurrentUser ? "text-yellow-800" : "text-gray-900"}`}>
                            {entry.user.name}
                            {entry.isCurrentUser && <span className="ml-2 text-yellow-600">(Você)</span>}
                          </h3>
                          <p className="text-sm text-gray-600">Nível {entry.user.level}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-gray-900">{entry.points.toLocaleString()}</div>
                        <div className="text-sm text-gray-600">pontos</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab Atividade */}
          <TabsContent value="atividade" className="space-y-4">
            <Card className="bg-white/80 backdrop-blur">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="w-5 h-5 mr-2" />
                  Atividade Recente
                </CardTitle>
              </CardHeader>
              <CardContent>
                {profile?.recentActivity && profile.recentActivity.length > 0 ? (
                  <div className="space-y-3">
                    {profile.recentActivity.map((activity: any) => (
                      <div key={activity.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                            <Zap className="w-4 h-4 text-blue-600" />
                          </div>
                          <div>
                            <h3 className="font-medium text-gray-900">{activity.description}</h3>
                            <p className="text-sm text-gray-600">
                              {new Date(activity.createdAt).toLocaleDateString("pt-BR")}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-green-600">+{activity.points}</div>
                          <div className="text-xs text-gray-500">pontos</div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <TrendingUp className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Nenhuma atividade ainda</h3>
                    <p className="text-gray-600 mb-4">Faça sua primeira denúncia para começar a ganhar pontos!</p>
                    <Link href="/denunciar">
                      <Button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900">Fazer Denúncia</Button>
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Dicas de Gamificação */}
            <Card className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
              <CardContent className="p-4">
                <h3 className="font-semibold mb-3 flex items-center">
                  <Star className="w-5 h-5 mr-2" />
                  Dicas para Ganhar Mais Pontos
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-white rounded-full mr-2"></span>
                    Faça denúncias com fotos (+5 pontos extras)
                  </div>
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-white rounded-full mr-2"></span>
                    Mantenha uma sequência diária (+5 pontos por semana)
                  </div>
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-white rounded-full mr-2"></span>
                    Acompanhe suas denúncias até a resolução (+20 pontos)
                  </div>
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-white rounded-full mr-2"></span>
                    Desbloqueie conquistas para bônus especiais
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
