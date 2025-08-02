"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  ArrowLeft,
  Users,
  AlertTriangle,
  BarChart3,
  Search,
  Filter,
  Download,
  Eye,
  CheckCircle,
  XCircle,
  Clock,
} from "lucide-react"
import Link from "next/link"

export default function AdminPage() {
  const [stats, setStats] = useState({
    totalUsers: 3421,
    activeDenuncias: 245,
    resolvedToday: 23,
    avgResponseTime: "2.4h",
    satisfactionRate: 94,
  })

  const [denuncias, setDenuncias] = useState([
    {
      id: "001",
      usuario: "Maria Silva",
      categoria: "Via Pública",
      subcategoria: "Buraco no Asfalto",
      status: "pendente",
      prioridade: "alta",
      data: "2024-01-15",
      endereco: "Rua das Flores, 123",
      descricao: "Buraco grande causando acidentes",
    },
    {
      id: "002",
      usuario: "João Santos",
      categoria: "Sinalização",
      subcategoria: "Semáforo Quebrado",
      status: "em_andamento",
      prioridade: "critica",
      data: "2024-01-14",
      endereco: "Av. Principal x Rua Central",
      descricao: "Semáforo intermitente no cruzamento",
    },
  ])

  const [usuarios, setUsuarios] = useState([
    {
      id: 1,
      nome: "Maria Silva",
      email: "maria@email.com",
      telefone: "(11) 99999-9999",
      denuncias: 12,
      status: "ativo",
      cadastro: "2023-06-15",
    },
    {
      id: 2,
      nome: "João Santos",
      email: "joao@email.com",
      telefone: "(11) 88888-8888",
      denuncias: 8,
      status: "ativo",
      cadastro: "2023-08-22",
    },
  ])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pendente":
        return "bg-yellow-100 text-yellow-800"
      case "em_andamento":
        return "bg-blue-100 text-blue-800"
      case "resolvido":
        return "bg-green-100 text-green-800"
      case "rejeitado":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getPrioridadeColor = (prioridade: string) => {
    switch (prioridade) {
      case "baixa":
        return "bg-green-500"
      case "media":
        return "bg-yellow-500"
      case "alta":
        return "bg-orange-500"
      case "critica":
        return "bg-red-500"
      default:
        return "bg-gray-500"
    }
  }

  const handleStatusChange = (id: string, newStatus: string) => {
    setDenuncias((prev) => prev.map((d) => (d.id === id ? { ...d, status: newStatus } : d)))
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
        <h1 className="ml-3 text-xl font-semibold text-gray-900">Painel Administrativo</h1>
        <Badge className="ml-auto bg-red-500">Admin</Badge>
      </div>

      <div className="p-4">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm">Usuários Totais</p>
                  <p className="text-2xl font-bold">{stats.totalUsers.toLocaleString()}</p>
                </div>
                <Users className="w-8 h-8 text-blue-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100 text-sm">Denúncias Ativas</p>
                  <p className="text-2xl font-bold">{stats.activeDenuncias}</p>
                </div>
                <AlertTriangle className="w-8 h-8 text-orange-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm">Resolvidas Hoje</p>
                  <p className="text-2xl font-bold">{stats.resolvedToday}</p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm">Tempo Médio</p>
                  <p className="text-2xl font-bold">{stats.avgResponseTime}</p>
                </div>
                <Clock className="w-8 h-8 text-purple-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="denuncias" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-white">
            <TabsTrigger value="denuncias">Denúncias</TabsTrigger>
            <TabsTrigger value="usuarios">Usuários</TabsTrigger>
            <TabsTrigger value="relatorios">Relatórios</TabsTrigger>
          </TabsList>

          {/* Tab Denúncias */}
          <TabsContent value="denuncias" className="space-y-4">
            <Card className="bg-white/80 backdrop-blur">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Gerenciar Denúncias</CardTitle>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <Filter className="w-4 h-4 mr-1" />
                      Filtros
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-1" />
                      Exportar
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex space-x-2">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input placeholder="Buscar denúncias..." className="pl-10" />
                    </div>
                    <Select>
                      <SelectTrigger className="w-32">
                        <SelectValue placeholder="Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="todos">Todos</SelectItem>
                        <SelectItem value="pendente">Pendente</SelectItem>
                        <SelectItem value="em_andamento">Em Andamento</SelectItem>
                        <SelectItem value="resolvido">Resolvido</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-3">
                    {denuncias.map((denuncia) => (
                      <Card key={denuncia.id} className="border">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center space-x-3">
                              <div className={`w-3 h-3 rounded-full ${getPrioridadeColor(denuncia.prioridade)}`}></div>
                              <div>
                                <h3 className="font-semibold text-gray-900">
                                  #{denuncia.id} - {denuncia.categoria}
                                </h3>
                                <p className="text-sm text-gray-600">{denuncia.subcategoria}</p>
                              </div>
                            </div>
                            <Badge className={getStatusColor(denuncia.status)}>
                              {denuncia.status.replace("_", " ")}
                            </Badge>
                          </div>

                          <p className="text-sm text-gray-700 mb-3">{denuncia.descricao}</p>

                          <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                            <span>Por: {denuncia.usuario}</span>
                            <span>{denuncia.endereco}</span>
                            <span>{denuncia.data}</span>
                          </div>

                          <div className="flex space-x-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleStatusChange(denuncia.id, "em_andamento")}
                            >
                              <Eye className="w-4 h-4 mr-1" />
                              Ver Detalhes
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleStatusChange(denuncia.id, "resolvido")}
                              className="text-green-600 border-green-200"
                            >
                              <CheckCircle className="w-4 h-4 mr-1" />
                              Resolver
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleStatusChange(denuncia.id, "rejeitado")}
                              className="text-red-600 border-red-200"
                            >
                              <XCircle className="w-4 h-4 mr-1" />
                              Rejeitar
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab Usuários */}
          <TabsContent value="usuarios" className="space-y-4">
            <Card className="bg-white/80 backdrop-blur">
              <CardHeader>
                <CardTitle>Gerenciar Usuários</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input placeholder="Buscar usuários..." className="pl-10" />
                  </div>

                  <div className="space-y-3">
                    {usuarios.map((usuario) => (
                      <Card key={usuario.id} className="border">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <h3 className="font-semibold text-gray-900">{usuario.nome}</h3>
                              <p className="text-sm text-gray-600">{usuario.email}</p>
                              <p className="text-xs text-gray-500">{usuario.telefone}</p>
                            </div>
                            <div className="text-right">
                              <Badge className="bg-green-100 text-green-800 mb-2">{usuario.status}</Badge>
                              <p className="text-xs text-gray-500">{usuario.denuncias} denúncias</p>
                              <p className="text-xs text-gray-500">Desde {usuario.cadastro}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab Relatórios */}
          <TabsContent value="relatorios" className="space-y-4">
            <Card className="bg-white/80 backdrop-blur">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="w-5 h-5 mr-2" />
                  Relatórios e Analytics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <Card className="border">
                    <CardContent className="p-4 text-center">
                      <div className="text-3xl font-bold text-blue-600 mb-2">94%</div>
                      <div className="text-sm text-gray-600">Taxa de Satisfação</div>
                    </CardContent>
                  </Card>
                  <Card className="border">
                    <CardContent className="p-4 text-center">
                      <div className="text-3xl font-bold text-green-600 mb-2">2.4h</div>
                      <div className="text-sm text-gray-600">Tempo Médio Resposta</div>
                    </CardContent>
                  </Card>
                </div>

                <div className="space-y-3">
                  <Button className="w-full bg-transparent" variant="outline">
                    <Download className="w-4 h-4 mr-2" />
                    Relatório Mensal (PDF)
                  </Button>
                  <Button className="w-full bg-transparent" variant="outline">
                    <Download className="w-4 h-4 mr-2" />
                    Dados de Denúncias (Excel)
                  </Button>
                  <Button className="w-full bg-transparent" variant="outline">
                    <Download className="w-4 h-4 mr-2" />
                    Analytics Completo (PDF)
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
