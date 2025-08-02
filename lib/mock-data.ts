// Tipos para dados em memória
export interface MockUser {
  id: string
  name: string
  email: string
  phone?: string
  role: "CITIZEN" | "ADMIN" | "MODERATOR"
  token: string
  totalPoints: number
  level: number
  currentStreak: number
  maxStreak: number
  lastActivity: Date
  createdAt: Date
  updatedAt: Date
}

export interface MockDenuncia {
  id: string
  userId: string
  categoria: string
  subcategoria: string
  titulo: string
  descricao: string
  endereco?: string
  latitude?: number
  longitude?: number
  prioridade: "BAIXA" | "MEDIA" | "ALTA" | "CRITICA"
  status: "PENDENTE" | "EM_ANDAMENTO" | "RESOLVIDO" | "REJEITADO"
  responsavel: string
  pointsAwarded: number
  createdAt: Date
  updatedAt: Date
}

export interface MockAchievement {
  id: string
  key: string
  name: string
  description: string
  icon: string
  category: string
  points: number
  rarity: "COMMON" | "RARE" | "EPIC" | "LEGENDARY"
  isActive: boolean
  createdAt: Date
}

export interface MockUserAchievement {
  id: string
  userId: string
  achievementId: string
  unlockedAt: Date
  progress: number
}

export interface MockPointHistory {
  id: string
  userId: string
  points: number
  action: string
  description: string
  relatedId?: string
  createdAt: Date
}

export interface MockNotification {
  id: string
  userId: string
  type: string
  title: string
  message: string
  isRead: boolean
  data?: any
  createdAt: Date
}

export interface MockLeaderboard {
  userId: string
  points: number
  position: number
  period: "WEEKLY" | "MONTHLY" | "ALL_TIME"
}

// Função para gerar IDs únicos
export function generateId(): string {
  return Math.random().toString(36).substr(2, 9)
}

// Dados mockados
export const mockUsers: MockUser[] = [
  {
    id: "user-1",
    name: "João Silva",
    email: "joao@email.com",
    phone: "(11) 99999-0001",
    role: "CITIZEN",
    token: "user-token-456",
    totalPoints: 850,
    level: 6,
    currentStreak: 5,
    maxStreak: 12,
    lastActivity: new Date(),
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date(),
  },
  {
    id: "user-2",
    name: "Maria Santos",
    email: "maria@email.com",
    phone: "(11) 99999-0002",
    role: "CITIZEN",
    token: "user-token-789",
    totalPoints: 1450,
    level: 12,
    currentStreak: 8,
    maxStreak: 25,
    lastActivity: new Date(),
    createdAt: new Date("2024-01-10"),
    updatedAt: new Date(),
  },
  {
    id: "user-3",
    name: "Ana Oliveira",
    email: "ana@email.com",
    phone: "(11) 99999-0003",
    role: "ADMIN",
    token: "admin-token-123",
    totalPoints: 2100,
    level: 15,
    currentStreak: 15,
    maxStreak: 45,
    lastActivity: new Date(),
    createdAt: new Date("2024-01-05"),
    updatedAt: new Date(),
  },
  {
    id: "user-4",
    name: "Carlos Pereira",
    email: "carlos@email.com",
    phone: "(11) 99999-0004",
    role: "CITIZEN",
    token: "user-token-101",
    totalPoints: 320,
    level: 3,
    currentStreak: 2,
    maxStreak: 7,
    lastActivity: new Date(),
    createdAt: new Date("2024-02-01"),
    updatedAt: new Date(),
  },
  {
    id: "user-5",
    name: "Lucia Costa",
    email: "lucia@email.com",
    phone: "(11) 99999-0005",
    role: "MODERATOR",
    token: "mod-token-555",
    totalPoints: 1850,
    level: 13,
    currentStreak: 12,
    maxStreak: 30,
    lastActivity: new Date(),
    createdAt: new Date("2024-01-20"),
    updatedAt: new Date(),
  },
]

export const mockDenuncias: MockDenuncia[] = [
  {
    id: "den-1",
    userId: "user-1",
    categoria: "via_publica",
    subcategoria: "buraco_asfalto",
    titulo: "Buraco grande na Rua das Flores",
    descricao: "Buraco muito grande que está causando acidentes",
    endereco: "Rua das Flores, 123 - Centro",
    latitude: -23.5505,
    longitude: -46.6333,
    prioridade: "ALTA",
    status: "RESOLVIDO",
    responsavel: "Secretaria de Obras",
    pointsAwarded: 10,
    createdAt: new Date("2024-01-20"),
    updatedAt: new Date("2024-01-25"),
  },
  {
    id: "den-2",
    userId: "user-1",
    categoria: "sinalizacao",
    subcategoria: "semaforo_quebrado",
    titulo: "Semáforo não funciona",
    descricao: "Semáforo piscando amarelo há 3 dias",
    endereco: "Av. Principal com Rua Central",
    latitude: -23.5515,
    longitude: -46.6343,
    prioridade: "CRITICA",
    status: "EM_ANDAMENTO",
    responsavel: "Secretaria de Trânsito",
    pointsAwarded: 10,
    createdAt: new Date("2024-01-22"),
    updatedAt: new Date("2024-01-23"),
  },
  {
    id: "den-3",
    userId: "user-2",
    categoria: "iluminacao",
    subcategoria: "poste_quebrado",
    titulo: "Poste de luz quebrado",
    descricao: "Poste caído após temporal",
    endereco: "Rua da Paz, 456",
    latitude: -23.5525,
    longitude: -46.6353,
    prioridade: "ALTA",
    status: "PENDENTE",
    responsavel: "Secretaria de Serviços Urbanos",
    pointsAwarded: 10,
    createdAt: new Date("2024-01-25"),
    updatedAt: new Date("2024-01-25"),
  },
  {
    id: "den-4",
    userId: "user-2",
    categoria: "limpeza",
    subcategoria: "lixo_acumulado",
    titulo: "Lixo acumulado na praça",
    descricao: "Muito lixo espalhado na Praça Central",
    endereco: "Praça Central",
    latitude: -23.5535,
    longitude: -46.6363,
    prioridade: "MEDIA",
    status: "RESOLVIDO",
    responsavel: "Secretaria de Limpeza Urbana",
    pointsAwarded: 10,
    createdAt: new Date("2024-01-18"),
    updatedAt: new Date("2024-01-20"),
  },
  {
    id: "den-5",
    userId: "user-4",
    categoria: "drenagem",
    subcategoria: "bueiro_entupido",
    titulo: "Bueiro entupido causando alagamento",
    descricao: "Água parada há dias, mosquitos se proliferando",
    endereco: "Rua do Comércio, 789",
    latitude: -23.5545,
    longitude: -46.6373,
    prioridade: "ALTA",
    status: "EM_ANDAMENTO",
    responsavel: "Secretaria de Saneamento",
    pointsAwarded: 10,
    createdAt: new Date("2024-01-28"),
    updatedAt: new Date("2024-01-29"),
  },
]

export const mockAchievements: MockAchievement[] = [
  // Conquistas de Denúncias
  {
    id: "ach-1",
    key: "first_report",
    name: "Primeiro Passo",
    description: "Faça sua primeira denúncia",
    icon: "🚀",
    category: "DENUNCIAS",
    points: 25,
    rarity: "COMMON",
    isActive: true,
    createdAt: new Date("2024-01-01"),
  },
  {
    id: "ach-2",
    key: "reporter_bronze",
    name: "Repórter Bronze",
    description: "Faça 5 denúncias",
    icon: "🥉",
    category: "DENUNCIAS",
    points: 50,
    rarity: "COMMON",
    isActive: true,
    createdAt: new Date("2024-01-01"),
  },
  {
    id: "ach-3",
    key: "reporter_silver",
    name: "Repórter Prata",
    description: "Faça 15 denúncias",
    icon: "🥈",
    category: "DENUNCIAS",
    points: 100,
    rarity: "RARE",
    isActive: true,
    createdAt: new Date("2024-01-01"),
  },
  {
    id: "ach-4",
    key: "reporter_gold",
    name: "Repórter Ouro",
    description: "Faça 50 denúncias",
    icon: "🥇",
    category: "DENUNCIAS",
    points: 250,
    rarity: "EPIC",
    isActive: true,
    createdAt: new Date("2024-01-01"),
  },
  {
    id: "ach-5",
    key: "reporter_legend",
    name: "Lenda da Comunidade",
    description: "Faça 100 denúncias",
    icon: "👑",
    category: "DENUNCIAS",
    points: 500,
    rarity: "LEGENDARY",
    isActive: true,
    createdAt: new Date("2024-01-01"),
  },

  // Conquistas de Nível
  {
    id: "ach-6",
    key: "level_5",
    name: "Cidadão Ativo",
    description: "Alcance o nível 5",
    icon: "⭐",
    category: "NIVEL",
    points: 75,
    rarity: "COMMON",
    isActive: true,
    createdAt: new Date("2024-01-01"),
  },
  {
    id: "ach-7",
    key: "level_10",
    name: "Guardião da Cidade",
    description: "Alcance o nível 10",
    icon: "🛡️",
    category: "NIVEL",
    points: 150,
    rarity: "RARE",
    isActive: true,
    createdAt: new Date("2024-01-01"),
  },

  // Conquistas de Pontos
  {
    id: "ach-8",
    key: "points_1000",
    name: "Milionário de Pontos",
    description: "Acumule 1000 pontos",
    icon: "💎",
    category: "PONTOS",
    points: 100,
    rarity: "RARE",
    isActive: true,
    createdAt: new Date("2024-01-01"),
  },

  // Conquistas de Streak
  {
    id: "ach-9",
    key: "streak_7",
    name: "Semana Dedicada",
    description: "Mantenha 7 dias consecutivos",
    icon: "🔥",
    category: "STREAK",
    points: 50,
    rarity: "COMMON",
    isActive: true,
    createdAt: new Date("2024-01-01"),
  },
  {
    id: "ach-10",
    key: "streak_30",
    name: "Mês Imparável",
    description: "Mantenha 30 dias consecutivos",
    icon: "🌟",
    category: "STREAK",
    points: 200,
    rarity: "EPIC",
    isActive: true,
    createdAt: new Date("2024-01-01"),
  },
  {
    id: "ach-11",
    key: "streak_100",
    name: "Lenda dos Streaks",
    description: "Mantenha 100 dias consecutivos",
    icon: "🏆",
    category: "STREAK",
    points: 500,
    rarity: "LEGENDARY",
    isActive: true,
    createdAt: new Date("2024-01-01"),
  },

  // Conquistas de Qualidade
  {
    id: "ach-12",
    key: "quality_expert",
    name: "Especialista em Qualidade",
    description: "Tenha 10 denúncias resolvidas",
    icon: "✅",
    category: "QUALIDADE",
    points: 150,
    rarity: "RARE",
    isActive: true,
    createdAt: new Date("2024-01-01"),
  },
]

export const mockUserAchievements: MockUserAchievement[] = [
  {
    id: "ua-1",
    userId: "user-1",
    achievementId: "ach-1",
    unlockedAt: new Date("2024-01-20"),
    progress: 100,
  },
  {
    id: "ua-2",
    userId: "user-1",
    achievementId: "ach-2",
    unlockedAt: new Date("2024-01-25"),
    progress: 100,
  },
  {
    id: "ua-3",
    userId: "user-1",
    achievementId: "ach-6",
    unlockedAt: new Date("2024-01-28"),
    progress: 100,
  },
  {
    id: "ua-4",
    userId: "user-2",
    achievementId: "ach-1",
    unlockedAt: new Date("2024-01-18"),
    progress: 100,
  },
  {
    id: "ua-5",
    userId: "user-2",
    achievementId: "ach-2",
    unlockedAt: new Date("2024-01-22"),
    progress: 100,
  },
  {
    id: "ua-6",
    userId: "user-2",
    achievementId: "ach-3",
    unlockedAt: new Date("2024-01-26"),
    progress: 100,
  },
  {
    id: "ua-7",
    userId: "user-2",
    achievementId: "ach-6",
    unlockedAt: new Date("2024-01-24"),
    progress: 100,
  },
  {
    id: "ua-8",
    userId: "user-2",
    achievementId: "ach-7",
    unlockedAt: new Date("2024-01-30"),
    progress: 100,
  },
  {
    id: "ua-9",
    userId: "user-2",
    achievementId: "ach-8",
    unlockedAt: new Date("2024-01-29"),
    progress: 100,
  },
]

export const mockPointHistory: MockPointHistory[] = [
  {
    id: "ph-1",
    userId: "user-1",
    points: 25,
    action: "FIRST_DENUNCIA",
    description: "Primeira denúncia criada",
    relatedId: "den-1",
    createdAt: new Date("2024-01-20"),
  },
  {
    id: "ph-2",
    userId: "user-1",
    points: 10,
    action: "DENUNCIA_CREATED",
    description: "Denúncia criada",
    relatedId: "den-2",
    createdAt: new Date("2024-01-22"),
  },
  {
    id: "ph-3",
    userId: "user-1",
    points: 20,
    action: "DENUNCIA_RESOLVED",
    description: "Denúncia resolvida",
    relatedId: "den-1",
    createdAt: new Date("2024-01-25"),
  },
  {
    id: "ph-4",
    userId: "user-2",
    points: 25,
    action: "FIRST_DENUNCIA",
    description: "Primeira denúncia criada",
    relatedId: "den-4",
    createdAt: new Date("2024-01-18"),
  },
  {
    id: "ph-5",
    userId: "user-2",
    points: 10,
    action: "DENUNCIA_CREATED",
    description: "Denúncia criada",
    relatedId: "den-3",
    createdAt: new Date("2024-01-25"),
  },
]

export const mockNotifications: MockNotification[] = [
  {
    id: "not-1",
    userId: "user-1",
    type: "STATUS_UPDATE",
    title: "Denúncia Resolvida",
    message: "Sua denúncia #den-1 foi resolvida! Você ganhou 20 pontos extras.",
    isRead: false,
    data: { denunciaId: "den-1", pointsEarned: 20 },
    createdAt: new Date("2024-01-25"),
  },
  {
    id: "not-2",
    userId: "user-1",
    type: "LEVEL_UP",
    title: "🎉 Parabéns! Você subiu de nível!",
    message: "Você alcançou o nível 6! Continue fazendo a diferença na sua comunidade.",
    isRead: false,
    data: { oldLevel: 5, newLevel: 6, totalPoints: 850 },
    createdAt: new Date("2024-01-28"),
  },
  {
    id: "not-3",
    userId: "user-2",
    type: "ACHIEVEMENT_UNLOCKED",
    title: "🏆 Nova Conquista Desbloqueada!",
    message: "Parabéns! Você desbloqueou: Repórter Prata",
    isRead: true,
    data: {
      achievementId: "ach-3",
      achievementName: "Repórter Prata",
      points: 100,
      rarity: "RARE",
    },
    createdAt: new Date("2024-01-26"),
  },
]

export const mockLeaderboard: MockLeaderboard[] = [
  { userId: "user-3", points: 2100, position: 1, period: "ALL_TIME" },
  { userId: "user-5", points: 1850, position: 2, period: "ALL_TIME" },
  { userId: "user-2", points: 1450, position: 3, period: "ALL_TIME" },
  { userId: "user-1", points: 850, position: 4, period: "ALL_TIME" },
  { userId: "user-4", points: 320, position: 5, period: "ALL_TIME" },
]

// Funções de busca
export function findUserById(id: string): MockUser | undefined {
  return mockUsers.find((user) => user.id === id)
}

export function findUserByToken(token: string): MockUser | undefined {
  return mockUsers.find((user) => user.token === token)
}

export function findDenunciasByUserId(userId: string): MockDenuncia[] {
  return mockDenuncias.filter((denuncia) => denuncia.userId === userId)
}

export function findUserAchievements(userId: string): MockUserAchievement[] {
  return mockUserAchievements.filter((ua) => ua.userId === userId)
}

export function findPointHistory(userId: string): MockPointHistory[] {
  return mockPointHistory
    .filter((ph) => ph.userId === userId)
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
}

export function findNotifications(userId: string): MockNotification[] {
  return mockNotifications
    .filter((n) => n.userId === userId)
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
}

export function findLeaderboard(period: "WEEKLY" | "MONTHLY" | "ALL_TIME"): MockLeaderboard[] {
  return mockLeaderboard.filter((lb) => lb.period === period).sort((a, b) => a.position - b.position)
}
