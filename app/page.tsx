"use client"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  MapPin,
  AlertTriangle,
  TrendingUp,
  Users,
  Clock,
  Bell,
  MessageSquare,
  BarChart3,
  FileText,
  Shield,
} from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export default function HomePage() {
  const [user, setUser] = useState({ name: "João Silva", role: "citizen", notifications: 3 })
  const [stats, setStats] = useState({
    resolved: 1247,
    inProgress: 89,
    pending: 156,
    users: 3421,
    thisMonth: 234,
    avgTime: "3.2 dias",
  })

  const recentActivity = [
    { id: 1, type: "resolved", message: "Buraco na Rua das Flores foi resolvido", time: "2h" },
    { id: 2, type: "new", message: "Nova denúncia de sinalização recebida", time: "4h" },
    { id: 3, type: "progress", message: "Iluminação em análise pela equipe", time: "6h" },
    { id: 4, type: "resolved", message: "Limpeza urbana concluída na Av. Central", time: "8h" },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Minimalista */}
      <div className="bg-white border-b border-gray-100 px-4 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Olá, {user.name}</h1>
            <p className="text-gray-500 mt-1">Central de Gestão Urbana</p>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/notificacoes">
              <Button variant="ghost" size="sm" className="relative text-gray-600 hover:text-gray-900">
                <Bell className="w-5 h-5" />
                {user.notifications > 0 && (
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-yellow-400 rounded-full"></div>
                )}
              </Button>
            </Link>
            <Link href="/perfil">
              <div className="w-8 h-8 bg-gray-900 rounded-full flex items-center justify-center text-white text-sm font-medium">
                {user.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
            </Link>
          </div>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Stats Minimalistas */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="minimal-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Resolvidos</p>
                  <p className="text-2xl font-semibold text-gray-900">{stats.resolved.toLocaleString()}</p>
                </div>
                <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="minimal-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Em Andamento</p>
                  <p className="text-2xl font-semibold text-gray-900">{stats.inProgress}</p>
                </div>
                <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="minimal-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Pendentes</p>
                  <p className="text-2xl font-semibold text-gray-900">{stats.pending}</p>
                </div>
                <div className="w-10 h-10 bg-yellow-50 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="minimal-card">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Usuários</p>
                  <p className="text-2xl font-semibold text-gray-900">{stats.users.toLocaleString()}</p>
                </div>
                <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Ação Principal */}
        <Link href="/denunciar">
          <Card className="bg-gray-900 text-white hover:bg-gray-800 transition-colors cursor-pointer">
            <CardContent className="p-6 flex items-center space-x-4">
              <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-lg">Nova Denúncia</h3>
                <p className="text-gray-300 text-sm">Reportar problema urbano</p>
              </div>
              <div className="text-gray-400">→</div>
            </CardContent>
          </Card>
        </Link>

        {/* Menu Grid Minimalista */}
        <div className="grid grid-cols-2 gap-4">
          <Link href="/mapa">
            <Card className="minimal-card hover-minimal cursor-pointer">
              <CardContent className="p-4 text-center">
                <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <MapPin className="w-5 h-5 text-gray-600" />
                </div>
                <h3 className="font-medium text-gray-900">Mapa</h3>
                <p className="text-xs text-gray-500 mt-1">Ver denúncias</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/minhas-denuncias">
            <Card className="minimal-card hover-minimal cursor-pointer">
              <CardContent className="p-4 text-center">
                <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <FileText className="w-5 h-5 text-gray-600" />
                </div>
                <h3 className="font-medium text-gray-900">Minhas Denúncias</h3>
                <p className="text-xs text-gray-500 mt-1">Acompanhar</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/chat">
            <Card className="minimal-card hover-minimal cursor-pointer">
              <CardContent className="p-4 text-center">
                <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <MessageSquare className="w-5 h-5 text-gray-600" />
                </div>
                <h3 className="font-medium text-gray-900">Suporte</h3>
                <p className="text-xs text-gray-500 mt-1">Chat</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/relatorios">
            <Card className="minimal-card hover-minimal cursor-pointer">
              <CardContent className="p-4 text-center">
                <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <BarChart3 className="w-5 h-5 text-gray-600" />
                </div>
                <h3 className="font-medium text-gray-900">Relatórios</h3>
                <p className="text-xs text-gray-500 mt-1">Analytics</p>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Admin Panel (se for admin) */}
        {user.role === "admin" && (
          <Link href="/admin">
            <Card className="border-2 border-yellow-400 bg-yellow-50 hover:bg-yellow-100 transition-colors cursor-pointer">
              <CardContent className="p-4 flex items-center space-x-4">
                <div className="w-10 h-10 bg-yellow-400 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-gray-900" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">Painel Administrativo</h3>
                  <p className="text-gray-600 text-sm">Gerenciar sistema</p>
                </div>
                <Badge className="bg-yellow-400 text-gray-900">Admin</Badge>
              </CardContent>
            </Card>
          </Link>
        )}

        {/* Atividade Recente */}
        <Card className="minimal-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Atividade Recente</h3>
              <Link href="/atividades">
                <Button variant="ghost" size="sm" className="text-gray-500 hover:text-gray-900">
                  Ver todas
                </Button>
              </Link>
            </div>
            <div className="space-y-3">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3">
                  <div
                    className={`w-2 h-2 rounded-full mt-2 ${
                      activity.type === "resolved"
                        ? "bg-green-400"
                        : activity.type === "new"
                          ? "bg-blue-400"
                          : "bg-yellow-400"
                    }`}
                  ></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900">{activity.message}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Métricas Simples */}
        <Card className="minimal-card">
          <CardContent className="p-4">
            <h3 className="font-semibold text-gray-900 mb-4">Este Mês</h3>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-xl font-semibold text-gray-900">{stats.thisMonth}</div>
                <div className="text-xs text-gray-500">Denúncias</div>
              </div>
              <div>
                <div className="text-xl font-semibold text-gray-900">{stats.avgTime}</div>
                <div className="text-xs text-gray-500">Tempo Médio</div>
              </div>
              <div>
                <div className="text-xl font-semibold text-gray-900">94%</div>
                <div className="text-xs text-gray-500">Satisfação</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
