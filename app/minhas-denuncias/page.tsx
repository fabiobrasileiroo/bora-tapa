"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  ArrowLeft,
  Search,
  Eye,
  MessageSquare,
  Calendar,
  MapPin,
  Clock,
  CheckCircle,
  AlertTriangle,
  Star,
} from "lucide-react"
import Link from "next/link"

interface MinhasDenuncias {
  id: string
  categoria: string
  subcategoria: string
  descricao: string
  status: "pendente" | "em_andamento" | "resolvido" | "rejeitado"
  prioridade: "baixa" | "media" | "alta" | "critica"
  data: string
  endereco: string
  fotos: number
  comentarios: number
  avaliacao?: number
  tempoResposta?: string
}

export default function MinhasDenunciasPage() {
  const [denuncias, setDenuncias] = useState<MinhasDenuncias[]>([
    {
      id: "001",
      categoria: "Via Pública",
      subcategoria: "Buraco no Asfalto",
      descricao: "Buraco grande causando acidentes de moto na via principal",
      status: "em_andamento",
      prioridade: "alta",
      data: "2024-01-15",
      endereco: "Rua das Flores, 123",
      fotos: 3,
      comentarios: 2,
      tempoResposta: "2 dias",
    },
    {
      id: "002",
      categoria: "Iluminação",
      subcategoria: "Poste Quebrado",
      descricao: "Poste de luz caído após temporal, deixando rua escura",
      status: "resolvido",
      prioridade: "media",
      data: "2024-01-10",
      endereco: "Rua da Paz, 456",
      fotos: 2,
      comentarios: 1,
      avaliacao: 5,
      tempoResposta: "3 dias",
    },
    {
      id: "003",
      categoria: "Sinalização",
      subcategoria: "Semáforo Quebrado",
      descricao: "Semáforo intermitente causando confusão no trânsito",
      status: "pendente",
      prioridade: "critica",
      data: "2024-01-18",
      endereco: "Av. Principal x Rua Central",
      fotos: 1,
      comentarios: 0,
    },
  ])

  const [filtroStatus, setFiltroStatus] = useState("todos")
  const [busca, setBusca] = useState("")

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pendente":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "em_andamento":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "resolvido":
        return "bg-green-100 text-green-800 border-green-200"
      case "rejeitado":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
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

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pendente":
        return <Clock className="w-4 h-4" />
      case "em_andamento":
        return <AlertTriangle className="w-4 h-4" />
      case "resolvido":
        return <CheckCircle className="w-4 h-4" />
      default:
        return null
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "pendente":
        return "Aguardando Análise"
      case "em_andamento":
        return "Em Andamento"
      case "resolvido":
        return "Resolvido"
      case "rejeitado":
        return "Rejeitado"
      default:
        return status
    }
  }

  const denunciasFiltradas = denuncias.filter((denuncia) => {
    const matchStatus = filtroStatus === "todos" || denuncia.status === filtroStatus
    const matchBusca =
      busca === "" ||
      denuncia.descricao.toLowerCase().includes(busca.toLowerCase()) ||
      denuncia.endereco.toLowerCase().includes(busca.toLowerCase()) ||
      denuncia.categoria.toLowerCase().includes(busca.toLowerCase())

    return matchStatus && matchBusca
  })

  const stats = {
    total: denuncias.length,
    pendentes: denuncias.filter((d) => d.status === "pendente").length,
    emAndamento: denuncias.filter((d) => d.status === "em_andamento").length,
    resolvidas: denuncias.filter((d) => d.status === "resolvido").length,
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
        <h1 className="ml-3 text-xl font-semibold text-gray-900">Minhas Denúncias</h1>
      </div>

      <div className="p-4">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-2 mb-6">
          <Card className="bg-white/80 backdrop-blur">
            <CardContent className="p-3 text-center">
              <div className="text-lg font-bold text-gray-900">{stats.total}</div>
              <div className="text-xs text-gray-600">Total</div>
            </CardContent>
          </Card>
          <Card className="bg-yellow-50/80 backdrop-blur">
            <CardContent className="p-3 text-center">
              <div className="text-lg font-bold text-yellow-700">{stats.pendentes}</div>
              <div className="text-xs text-yellow-600">Pendentes</div>
            </CardContent>
          </Card>
          <Card className="bg-blue-50/80 backdrop-blur">
            <CardContent className="p-3 text-center">
              <div className="text-lg font-bold text-blue-700">{stats.emAndamento}</div>
              <div className="text-xs text-blue-600">Em Andamento</div>
            </CardContent>
          </Card>
          <Card className="bg-green-50/80 backdrop-blur">
            <CardContent className="p-3 text-center">
              <div className="text-lg font-bold text-green-700">{stats.resolvidas}</div>
              <div className="text-xs text-green-600">Resolvidas</div>
            </CardContent>
          </Card>
        </div>

        {/* Filtros */}
        <Card className="mb-4 bg-white/80 backdrop-blur">
          <CardContent className="p-4">
            <div className="space-y-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Buscar nas suas denúncias..."
                  className="pl-10 bg-white"
                  value={busca}
                  onChange={(e) => setBusca(e.target.value)}
                />
              </div>

              <Select value={filtroStatus} onValueChange={setFiltroStatus}>
                <SelectTrigger className="bg-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos os Status</SelectItem>
                  <SelectItem value="pendente">Pendente</SelectItem>
                  <SelectItem value="em_andamento">Em Andamento</SelectItem>
                  <SelectItem value="resolvido">Resolvido</SelectItem>
                  <SelectItem value="rejeitado">Rejeitado</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Lista de Denúncias */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Suas Denúncias ({denunciasFiltradas.length})</h2>
            <Link href="/denunciar">
              <Button size="sm" className="bg-red-600 hover:bg-red-700">
                + Nova Denúncia
              </Button>
            </Link>
          </div>

          <div className="space-y-3">
            {denunciasFiltradas.map((denuncia) => (
              <Card key={denuncia.id} className="hover:shadow-md transition-all bg-white/80 backdrop-blur">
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
                      {getStatusIcon(denuncia.status)}
                      <span className="ml-1">{getStatusText(denuncia.status)}</span>
                    </Badge>
                  </div>

                  <p className="text-sm text-gray-700 mb-3 line-clamp-2">{denuncia.descricao}</p>

                  <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center">
                        <MapPin className="w-3 h-3 mr-1" />
                        {denuncia.endereco}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-3 h-3 mr-1" />
                        {denuncia.data}
                      </div>
                    </div>
                    {denuncia.tempoResposta && (
                      <div className="flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {denuncia.tempoResposta}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-xs text-gray-500">
                      <span>📷 {denuncia.fotos} fotos</span>
                      <span>💬 {denuncia.comentarios} comentários</span>
                      {denuncia.avaliacao && (
                        <div className="flex items-center">
                          <Star className="w-3 h-3 text-yellow-500 mr-1" />
                          <span>{denuncia.avaliacao}/5</span>
                        </div>
                      )}
                    </div>

                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4 mr-1" />
                        Ver
                      </Button>
                      {denuncia.status !== "resolvido" && (
                        <Link href="/chat">
                          <Button variant="outline" size="sm">
                            <MessageSquare className="w-4 h-4 mr-1" />
                            Chat
                          </Button>
                        </Link>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {denunciasFiltradas.length === 0 && (
          <Card className="bg-white/80 backdrop-blur">
            <CardContent className="p-8 text-center">
              <AlertTriangle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Nenhuma denúncia encontrada</h3>
              <p className="text-gray-600 mb-4">
                {busca || filtroStatus !== "todos"
                  ? "Tente ajustar os filtros de busca"
                  : "Você ainda não fez nenhuma denúncia"}
              </p>
              <Link href="/denunciar">
                <Button className="bg-red-600 hover:bg-red-700">Fazer Primeira Denúncia</Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
