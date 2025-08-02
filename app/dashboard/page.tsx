"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import {
  BarChart3,
  Users,
  AlertTriangle,
  CheckCircle,
  Clock,
  TrendingUp,
  MapPin,
  Bell,
  ArrowLeft,
  Activity,
  Target,
  Award,
  Zap,
} from "lucide-react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"

interface DashboardStats {
  totalDenuncias: number
  denunciasPendentes: number
  denunciasResolvidas: number
  denunciasEmAndamento: number
  totalUsuarios: number
  usuariosAtivos: number
  tempoMedioResolucao: string
  satisfacaoMedia: number
  denunciasHoje: number
  crescimentoMensal: number
}

interface RecentActivity {
  id: string
  type: "denuncia" | "resolucao" | "usuario"
  message: string
  time: string
  priority?: "baixa" | "media" | "alta" | "critica"
}

export default function DashboardPage() {
  const searchParams = useSearchParams()
  const token = searchParams.get("token") || "admin-token-123"

  const [stats, setStats] = useState<DashboardStats>({
    totalDenuncias: 1247,
    denunciasPendentes: 89,
    denunciasResolvidas: 1058,
    denunciasEmAndamento: 100,
    totalUsuarios: 3421,
    usuariosAtivos: 892,
    tempoMedioResolucao: "3.2 dias",
    satisfacaoMedia: 94,
    denunciasHoje: 23,
    crescimentoMensal: 15.8,
  })

  const [recentActivity, setRecentActivity] = useState<RecentActivity[]>([
    {
      id: "1",
      type: "denuncia",
      message: "Nova denúncia crítica: Semáforo quebrado na Av. Principal",
      time: "2 min",
      priority: "critica",
    },
    {
      id: "2",
      type: "resolucao",
      message: "Buraco na Rua das Flores foi resolvido",
      time: "15 min",
    },
    {
      id: "3",
      type: "usuario",
      message: "João Silva atingiu nível 6 na gamificação",
      time: "32 min",
    },
    {
      id: "4",
      type: "denuncia",
      message: "Denúncia de iluminação recebida na Rua da Paz",
      time: "1h",
      priority: "alta",
    },
    {
      id: "5",
      type: "resolucao",
      message: "Limpeza urbana concluída na Praça Central",
      time: "2h",
    },
  ])

  const categorias = [
    { nome: "Via Pública", total: 456, resolvidas: 389, pendentes: 67, cor: "bg-blue-500" },
    { nome: "Sinalização", total: 234, resolvidas: 198, pendentes: 36, cor: "bg-yellow-500" },
    { nome: "Iluminação", total: 189, resolvidas: 156, pendentes: 33, cor: "bg-purple-500" },
    { nome: "Drenagem", total: 167, resolvidas: 134, pendentes: 33, cor: "bg-green-500" },
    { nome: "Limpeza", total: 201, resolvidas: 181, pendentes: 20, cor: "bg-orange-500" },
  ]

  const getPriorityColor = (priority?: string) => {
    switch (priority) {
      case "critica":
        return "bg-red-100 text-red-800 border-red-200"
      case "alta":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "media":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "baixa":
        return "bg-green-100 text-green-800 border-green-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "denuncia":
        return <AlertTriangle className="w-4 h-4 text-orange-500" />
      case "resolucao":
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case "usuario":
        return <Users className="w-4 h-4 text-blue-500" />
      default:
        return <Activity className="w-4 h-4 text-gray-500" />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href={`/?token=${token}`}>
              <Button variant="ghost" size="sm" className="text-gray-600 hover:text-gray-900">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Dashboard Administrativo</h1>
              <p className="text-gray-500 mt-1">Visão geral do sistema SASI</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Badge className="bg-green-100 text-green-800">Sistema Online</Badge>
            <Button variant="ghost" size="sm" className="relative">
              <Bell className="w-5 h-5" />
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-400 rounded-full"></div>
            </Button>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="minimal-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Total de Denúncias</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.totalDenuncias.toLocaleString()}</p>
                  <div className="flex items-center mt-2">
                    <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                    <span className="text-sm text-green-600">+{stats.crescimentoMensal}% este mês</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="minimal-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Pendentes</p>
                  <p className="text-3xl font-bold text-orange-600">{stats.denunciasPendentes}</p>
                  <div className="flex items-center mt-2">
                    <Clock className="w-4 h-4 text-orange-500 mr-1" />
                    <span className="text-sm text-gray-600">Requer atenção</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-orange-50 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="minimal-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Resolvidas</p>
                  <p className="text-3xl font-bold text-green-600">{stats.denunciasResolvidas.toLocaleString()}</p>
                  <div className="flex items-center mt-2">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-1" />
                    <span className="text-sm text-gray-600">
                      {Math.round((stats.denunciasResolvidas / stats.totalDenuncias) * 100)}% do total
                    </span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="minimal-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Usuários Ativos</p>
                  <p className="text-3xl font-bold text-purple-600">{stats.usuariosAtivos.toLocaleString()}</p>
                  <div className="flex items-center mt-2">
                    <Users className="w-4 h-4 text-purple-500 mr-1" />
                    <span className="text-sm text-gray-600">de {stats.totalUsuarios.toLocaleString()} total</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Performance Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="minimal-card">
            <CardHeader>
              <CardTitle className="flex items-center text-gray-900">
                <Target className="w-5 h-5 mr-2" />
                Métricas de Performance
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600">Taxa de Resolução</span>
                  <span className="text-sm font-semibold text-gray-900">
                    {Math.round((stats.denunciasResolvidas / stats.totalDenuncias) * 100)}%
                  </span>
                </div>
                <Progress
                  value={Math.round((stats.denunciasResolvidas / stats.totalDenuncias) * 100)}
                  className="h-2"
                />
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600">Satisfação dos Usuários</span>
                  <span className="text-sm font-semibold text-gray-900">{stats.satisfacaoMedia}%</span>
                </div>
                <Progress value={stats.satisfacaoMedia} className="h-2" />
              </div>
              <div className="pt-2 border-t border-gray-100">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Tempo Médio de Resolução</span>
                  <span className="text-sm font-semibold text-gray-900">{stats.tempoMedioResolucao}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="minimal-card">
            <CardHeader>
              <CardTitle className="flex items-center text-gray-900">
                <Zap className="w-5 h-5 mr-2" />
                Atividade Hoje
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">{stats.denunciasHoje}</div>
                <p className="text-gray-600 text-sm">Novas denúncias hoje</p>
                <div className="mt-4 grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-lg font-semibold text-green-600">{stats.denunciasEmAndamento}</div>
                    <div className="text-xs text-gray-500">Em andamento</div>
                  </div>
                  <div>
                    <div className="text-lg font-semibold text-orange-600">{stats.denunciasPendentes}</div>
                    <div className="text-xs text-gray-500">Aguardando</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="minimal-card">
            <CardHeader>
              <CardTitle className="flex items-center text-gray-900">
                <Award className="w-5 h-5 mr-2" />
                Gamificação
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Usuários Engajados</span>
                  <span className="text-sm font-semibold text-gray-900">78%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Pontos Distribuídos</span>
                  <span className="text-sm font-semibold text-gray-900">45.2K</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Conquistas Desbloqueadas</span>
                  <span className="text-sm font-semibold text-gray-900">234</span>
                </div>
                <Link href={`/gamificacao?token=${token}`}>
                  <Button variant="outline" size="sm" className="w-full mt-3 bg-transparent">
                    Ver Detalhes
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Categories Overview */}
        <Card className="minimal-card">
          <CardHeader>
            <CardTitle className="flex items-center text-gray-900">
              <MapPin className="w-5 h-5 mr-2" />
              Denúncias por Categoria
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {categorias.map((categoria, index) => (
                <div key={index} className="text-center">
                  <div
                    className={`w-16 h-16 ${categoria.cor} rounded-lg mx-auto mb-3 flex items-center justify-center`}
                  >
                    <span className="text-white text-xl font-bold">{categoria.total}</span>
                  </div>
                  <h3 className="font-medium text-gray-900 text-sm">{categoria.nome}</h3>
                  <div className="mt-2 space-y-1">
                    <div className="text-xs text-green-600">{categoria.resolvidas} resolvidas</div>
                    <div className="text-xs text-orange-600">{categoria.pendentes} pendentes</div>
                  </div>
                  <div className="mt-2">
                    <Progress value={Math.round((categoria.resolvidas / categoria.total) * 100)} className="h-1" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="minimal-card">
          <CardHeader>
            <CardTitle className="flex items-center justify-between text-gray-900">
              <div className="flex items-center">
                <Activity className="w-5 h-5 mr-2" />
                Atividade Recente
              </div>
              <Button variant="ghost" size="sm" className="text-gray-500 hover:text-gray-900">
                Ver todas
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex-shrink-0 mt-1">{getActivityIcon(activity.type)}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900">{activity.message}</p>
                    <div className="flex items-center mt-1 space-x-2">
                      <span className="text-xs text-gray-500">{activity.time}</span>
                      {activity.priority && (
                        <Badge className={`text-xs ${getPriorityColor(activity.priority)}`}>
                          {activity.priority.toUpperCase()}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href={`/admin?token=${token}`}>
            <Card className="minimal-card hover-minimal cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Gerenciar Denúncias</h3>
                <p className="text-gray-600 text-sm">Visualizar e gerenciar todas as denúncias</p>
              </CardContent>
            </Card>
          </Link>

          <Link href={`/relatorios?token=${token}`}>
            <Card className="minimal-card hover-minimal cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <BarChart3 className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Relatórios</h3>
                <p className="text-gray-600 text-sm">Análises e estatísticas detalhadas</p>
              </CardContent>
            </Card>
          </Link>

          <Link href={`/mapa?token=${token}`}>
            <Card className="minimal-card hover-minimal cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Mapa Interativo</h3>
                <p className="text-gray-600 text-sm">Visualizar denúncias no mapa</p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  )
}
