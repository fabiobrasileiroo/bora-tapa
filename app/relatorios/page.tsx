"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Download, BarChart3, TrendingUp, TrendingDown, Users, CheckCircle, Clock } from "lucide-react"
import Link from "next/link"

export default function RelatoriosPage() {
  const [periodo, setPeriodo] = useState("30")

  const stats = {
    totalDenuncias: 1247,
    novasDenuncias: 234,
    resolvidas: 189,
    emAndamento: 89,
    pendentes: 156,
    tempoMedioResolucao: "3.2 dias",
    satisfacao: 94,
    usuariosAtivos: 3421,
  }

  const categorias = [
    { nome: "Via Pública", total: 456, resolvidas: 342, porcentagem: 75 },
    { nome: "Sinalização", total: 234, resolvidas: 198, porcentagem: 85 },
    { nome: "Iluminação", total: 189, resolvidas: 156, porcentagem: 83 },
    { nome: "Drenagem", total: 167, resolvidas: 123, porcentagem: 74 },
    { nome: "Limpeza", total: 134, resolvidas: 98, porcentagem: 73 },
    { nome: "Outros", total: 67, resolvidas: 45, porcentagem: 67 },
  ]

  const tendencias = [
    { periodo: "Esta semana", denuncias: 67, variacao: +12, tipo: "aumento" },
    { periodo: "Este mês", denuncias: 234, variacao: -8, tipo: "reducao" },
    { periodo: "Este ano", denuncias: 1247, variacao: +23, tipo: "aumento" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b px-4 py-4 flex items-center">
        <Link href="/">
          <Button variant="ghost" size="sm" className="text-gray-600 hover:bg-gray-100 p-2">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <h1 className="ml-3 text-xl font-semibold text-gray-900">Relatórios e Analytics</h1>
      </div>

      <div className="p-4">
        {/* Filtros */}
        <Card className="mb-6 bg-white/80 backdrop-blur">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Período de Análise</h3>
                <p className="text-sm text-gray-600">Selecione o período para gerar relatórios</p>
              </div>
              <Select value={periodo} onValueChange={setPeriodo}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7">7 dias</SelectItem>
                  <SelectItem value="30">30 dias</SelectItem>
                  <SelectItem value="90">90 dias</SelectItem>
                  <SelectItem value="365">1 ano</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Métricas Principais */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm">Total Denúncias</p>
                  <p className="text-2xl font-bold">{stats.totalDenuncias.toLocaleString()}</p>
                </div>
                <BarChart3 className="w-8 h-8 text-blue-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm">Taxa Resolução</p>
                  <p className="text-2xl font-bold">76%</p>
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
                  <p className="text-2xl font-bold">{stats.tempoMedioResolucao}</p>
                </div>
                <Clock className="w-8 h-8 text-purple-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-yellow-100 text-sm">Satisfação</p>
                  <p className="text-2xl font-bold">{stats.satisfacao}%</p>
                </div>
                <Users className="w-8 h-8 text-yellow-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tendências */}
        <Card className="mb-6 bg-white/80 backdrop-blur">
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="w-5 h-5 mr-2" />
              Tendências
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {tendencias.map((tendencia, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <h4 className="font-semibold text-gray-900">{tendencia.periodo}</h4>
                    <p className="text-sm text-gray-600">{tendencia.denuncias} denúncias</p>
                  </div>
                  <div
                    className={`flex items-center ${tendencia.tipo === "aumento" ? "text-green-600" : "text-red-600"}`}
                  >
                    {tendencia.tipo === "aumento" ? (
                      <TrendingUp className="w-4 h-4 mr-1" />
                    ) : (
                      <TrendingDown className="w-4 h-4 mr-1" />
                    )}
                    <span className="font-semibold">{Math.abs(tendencia.variacao)}%</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Categorias */}
        <Card className="mb-6 bg-white/80 backdrop-blur">
          <CardHeader>
            <CardTitle>Denúncias por Categoria</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {categorias.map((categoria, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-900">{categoria.nome}</span>
                    <span className="text-sm text-gray-600">
                      {categoria.resolvidas}/{categoria.total} ({categoria.porcentagem}%)
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${categoria.porcentagem}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Botões de Export */}
        <Card className="bg-white/80 backdrop-blur">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Download className="w-5 h-5 mr-2" />
              Exportar Relatórios
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Button className="w-full bg-transparent" variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Relatório Completo (PDF)
              </Button>
              <Button className="w-full bg-transparent" variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Dados de Denúncias (Excel)
              </Button>
              <Button className="w-full bg-transparent" variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Relatório de Performance (PDF)
              </Button>
              <Button className="w-full bg-transparent" variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Analytics Detalhado (CSV)
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
