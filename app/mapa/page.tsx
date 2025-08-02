"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, MapPin, Clock, CheckCircle, AlertTriangle, Search, Filter } from "lucide-react"
import Link from "next/link"

interface Denuncia {
  id: string
  categoria: string
  subcategoria: string
  descricao: string
  status: "pendente" | "em_andamento" | "resolvido"
  prioridade: "baixa" | "media" | "alta" | "critica"
  distancia: string
  data: string
  endereco: string
}

export default function MapaPage() {
  const [denuncias, setDenuncias] = useState<Denuncia[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [filtroStatus, setFiltroStatus] = useState("todos")
  const [filtroCategoria, setFiltroCategoria] = useState("todos")
  const [busca, setBusca] = useState("")

  useEffect(() => {
    // Simular carregamento de dados
    setTimeout(() => {
      setDenuncias([
        {
          id: "001",
          categoria: "via_publica",
          subcategoria: "buraco_asfalto",
          descricao: "Buraco grande causando acidentes de moto",
          status: "em_andamento",
          prioridade: "alta",
          distancia: "150m",
          data: "2 dias atrás",
          endereco: "Rua das Flores, 123",
        },
        {
          id: "002",
          categoria: "sinalizacao",
          subcategoria: "semaforo_quebrado",
          descricao: "Semáforo intermitente no cruzamento principal",
          status: "pendente",
          prioridade: "critica",
          distancia: "300m",
          data: "1 dia atrás",
          endereco: "Av. Principal x Rua Central",
        },
        {
          id: "003",
          categoria: "iluminacao",
          subcategoria: "poste_quebrado",
          descricao: "Poste caído após temporal",
          status: "resolvido",
          prioridade: "media",
          distancia: "500m",
          data: "5 dias atrás",
          endereco: "Rua da Paz, 456",
        },
        {
          id: "004",
          categoria: "drenagem",
          subcategoria: "bueiro_entupido",
          descricao: "Alagamento constante em dias de chuva",
          status: "em_andamento",
          prioridade: "alta",
          distancia: "800m",
          data: "3 dias atrás",
          endereco: "Rua do Comércio, 789",
        },
      ])
      setIsLoading(false)
    }, 1000)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pendente":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "em_andamento":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "resolvido":
        return "bg-green-100 text-green-800 border-green-200"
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

  const getStatusText = (status: string) => {
    switch (status) {
      case "pendente":
        return "Aguardando"
      case "em_andamento":
        return "Em Andamento"
      case "resolvido":
        return "Resolvido"
      default:
        return status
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

  const getCategoriaInfo = (categoria: string, subcategoria: string) => {
    const categorias: any = {
      via_publica: { nome: "Via Pública", icon: "🛣️" },
      sinalizacao: { nome: "Sinalização", icon: "🚦" },
      iluminacao: { nome: "Iluminação", icon: "💡" },
      drenagem: { nome: "Drenagem", icon: "🌊" },
      limpeza: { nome: "Limpeza", icon: "🗑️" },
      outros: { nome: "Outros", icon: "❓" },
    }
    return categorias[categoria] || { nome: "Outros", icon: "❓" }
  }

  const denunciasFiltradas = denuncias.filter((denuncia) => {
    const matchStatus = filtroStatus === "todos" || denuncia.status === filtroStatus
    const matchCategoria = filtroCategoria === "todos" || denuncia.categoria === filtroCategoria
    const matchBusca =
      busca === "" ||
      denuncia.descricao.toLowerCase().includes(busca.toLowerCase()) ||
      denuncia.endereco.toLowerCase().includes(busca.toLowerCase())

    return matchStatus && matchCategoria && matchBusca
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b px-4 py-4 flex items-center">
        <Link href="/">
          <Button variant="ghost" size="sm" className="text-gray-600 hover:bg-gray-100 p-2">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <h1 className="ml-3 text-xl font-semibold text-gray-900">Mapa de Denúncias</h1>
      </div>

      <div className="p-4">
        {/* Mapa Placeholder */}
        <Card className="mb-4 bg-white/80 backdrop-blur shadow-sm">
          <CardContent className="p-0">
            <div className="h-48 bg-gradient-to-br from-blue-100 via-green-50 to-blue-100 rounded-lg flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
              <div className="text-center z-10">
                <MapPin className="w-12 h-12 text-blue-600 mx-auto mb-2" />
                <p className="text-gray-700 font-semibold">Mapa Interativo</p>
                <p className="text-sm text-gray-500">Visualização geográfica das denúncias</p>
              </div>
              {/* Pins simulados */}
              <div className="absolute top-8 left-12 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <div className="absolute top-16 right-16 w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
              <div className="absolute bottom-12 left-20 w-3 h-3 bg-green-500 rounded-full"></div>
              <div className="absolute bottom-8 right-8 w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
            </div>
          </CardContent>
        </Card>

        {/* Filtros */}
        <Card className="mb-4 bg-white/80 backdrop-blur shadow-sm">
          <CardContent className="p-4">
            <div className="space-y-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Buscar por descrição ou endereço..."
                  className="pl-10 bg-white"
                  value={busca}
                  onChange={(e) => setBusca(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Select value={filtroStatus} onValueChange={setFiltroStatus}>
                  <SelectTrigger className="bg-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todos">Todos os Status</SelectItem>
                    <SelectItem value="pendente">Pendente</SelectItem>
                    <SelectItem value="em_andamento">Em Andamento</SelectItem>
                    <SelectItem value="resolvido">Resolvido</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={filtroCategoria} onValueChange={setFiltroCategoria}>
                  <SelectTrigger className="bg-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="todos">Todas Categorias</SelectItem>
                    <SelectItem value="via_publica">🛣️ Via Pública</SelectItem>
                    <SelectItem value="sinalizacao">🚦 Sinalização</SelectItem>
                    <SelectItem value="iluminacao">💡 Iluminação</SelectItem>
                    <SelectItem value="drenagem">🌊 Drenagem</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Lista de Denúncias */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Denúncias Encontradas ({denunciasFiltradas.length})</h2>
            <Button variant="outline" size="sm" className="bg-white">
              <Filter className="w-4 h-4 mr-1" />
              Filtros
            </Button>
          </div>

          {isLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="animate-pulse bg-white/80">
                  <CardContent className="p-4">
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {denunciasFiltradas.map((denuncia) => {
                const categoriaInfo = getCategoriaInfo(denuncia.categoria, denuncia.subcategoria)
                return (
                  <Card key={denuncia.id} className="hover:shadow-md transition-all bg-white/80 backdrop-blur">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className={`w-3 h-3 rounded-full ${getPrioridadeColor(denuncia.prioridade)}`}></div>
                          <span className="text-lg">{categoriaInfo.icon}</span>
                          <div>
                            <h3 className="font-semibold text-gray-900">{categoriaInfo.nome}</h3>
                            <p className="text-xs text-gray-500">ID: #{denuncia.id}</p>
                          </div>
                        </div>
                        <Badge className={getStatusColor(denuncia.status)}>
                          {getStatusIcon(denuncia.status)}
                          <span className="ml-1">{getStatusText(denuncia.status)}</span>
                        </Badge>
                      </div>

                      <p className="text-gray-700 text-sm mb-3 line-clamp-2">{denuncia.descricao}</p>

                      <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                        <div className="flex items-center">
                          <MapPin className="w-3 h-3 mr-1" />
                          {denuncia.endereco}
                        </div>
                        <div>
                          {denuncia.distancia} • {denuncia.data}
                        </div>
                      </div>

                      <div className="flex justify-between items-center">
                        <div className="flex items-center space-x-2">
                          <Badge variant="outline" className="text-xs">
                            {denuncia.prioridade.charAt(0).toUpperCase() + denuncia.prioridade.slice(1)}
                          </Badge>
                        </div>
                        <Button variant="outline" size="sm" className="bg-white">
                          Ver Detalhes
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </div>

        {/* Botão para nova denúncia */}
        <div className="mt-8 text-center">
          <Link href="/denunciar">
            <Button className="w-full h-12 bg-red-600 hover:bg-red-700 shadow-lg">
              <AlertTriangle className="w-5 h-5 mr-2" />
              Nova Denúncia
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
