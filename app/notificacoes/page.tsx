"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Bell, CheckCircle, AlertTriangle, Info, Trash2, BookMarkedIcon as MarkAsUnread } from "lucide-react"
import Link from "next/link"

interface Notificacao {
  id: number
  tipo: "sucesso" | "alerta" | "info" | "erro"
  titulo: string
  mensagem: string
  data: string
  lida: boolean
  denunciaId?: string
}

export default function NotificacoesPage() {
  const [notificacoes, setNotificacoes] = useState<Notificacao[]>([
    {
      id: 1,
      tipo: "sucesso",
      titulo: "Denúncia Resolvida",
      mensagem: "Sua denúncia #001 sobre buraco na Rua das Flores foi resolvida pela equipe técnica.",
      data: "2 horas atrás",
      lida: false,
      denunciaId: "001",
    },
    {
      id: 2,
      tipo: "info",
      titulo: "Atualização de Status",
      mensagem: "Sua denúncia #002 está sendo analisada pela equipe responsável.",
      data: "1 dia atrás",
      lida: false,
      denunciaId: "002",
    },
    {
      id: 3,
      tipo: "alerta",
      titulo: "Informações Adicionais",
      mensagem: "Precisamos de mais detalhes sobre sua denúncia #003. Por favor, acesse o chat.",
      data: "2 dias atrás",
      lida: true,
      denunciaId: "003",
    },
    {
      id: 4,
      tipo: "info",
      titulo: "Nova Funcionalidade",
      mensagem: "Agora você pode acompanhar suas denúncias em tempo real através do mapa interativo.",
      data: "3 dias atrás",
      lida: true,
    },
    {
      id: 5,
      tipo: "sucesso",
      titulo: "Avaliação Solicitada",
      mensagem: "Como foi sua experiência com a resolução da denúncia #004? Avalie nosso serviço.",
      data: "1 semana atrás",
      lida: true,
      denunciaId: "004",
    },
  ])

  const marcarComoLida = (id: number) => {
    setNotificacoes((prev) => prev.map((notif) => (notif.id === id ? { ...notif, lida: true } : notif)))
  }

  const marcarComoNaoLida = (id: number) => {
    setNotificacoes((prev) => prev.map((notif) => (notif.id === id ? { ...notif, lida: false } : notif)))
  }

  const excluirNotificacao = (id: number) => {
    setNotificacoes((prev) => prev.filter((notif) => notif.id !== id))
  }

  const marcarTodasComoLidas = () => {
    setNotificacoes((prev) => prev.map((notif) => ({ ...notif, lida: true })))
  }

  const getIconeNotificacao = (tipo: string) => {
    switch (tipo) {
      case "sucesso":
        return <CheckCircle className="w-5 h-5 text-green-600" />
      case "alerta":
        return <AlertTriangle className="w-5 h-5 text-yellow-600" />
      case "erro":
        return <AlertTriangle className="w-5 h-5 text-red-600" />
      case "info":
        return <Info className="w-5 h-5 text-blue-600" />
      default:
        return <Bell className="w-5 h-5 text-gray-600" />
    }
  }

  const getCorNotificacao = (tipo: string) => {
    switch (tipo) {
      case "sucesso":
        return "border-l-green-500 bg-green-50/50"
      case "alerta":
        return "border-l-yellow-500 bg-yellow-50/50"
      case "erro":
        return "border-l-red-500 bg-red-50/50"
      case "info":
        return "border-l-blue-500 bg-blue-50/50"
      default:
        return "border-l-gray-500 bg-gray-50/50"
    }
  }

  const naoLidas = notificacoes.filter((n) => !n.lida).length

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b px-4 py-4 flex items-center justify-between">
        <div className="flex items-center">
          <Link href="/">
            <Button variant="ghost" size="sm" className="text-gray-600 hover:bg-gray-100 p-2">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <h1 className="ml-3 text-xl font-semibold text-gray-900">Notificações</h1>
          {naoLidas > 0 && <Badge className="ml-2 bg-red-500">{naoLidas}</Badge>}
        </div>
        {naoLidas > 0 && (
          <Button variant="outline" size="sm" onClick={marcarTodasComoLidas}>
            Marcar todas como lidas
          </Button>
        )}
      </div>

      <div className="p-4">
        {notificacoes.length === 0 ? (
          <Card className="bg-white/80 backdrop-blur">
            <CardContent className="p-8 text-center">
              <Bell className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Nenhuma notificação</h3>
              <p className="text-gray-600">Você está em dia! Não há notificações pendentes.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {notificacoes.map((notificacao) => (
              <Card
                key={notificacao.id}
                className={`${getCorNotificacao(notificacao.tipo)} border-l-4 ${
                  !notificacao.lida ? "bg-white shadow-md" : "bg-white/60"
                } backdrop-blur transition-all hover:shadow-lg`}
              >
                <CardContent className="p-4">
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 mt-1">{getIconeNotificacao(notificacao.tipo)}</div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className={`font-semibold ${!notificacao.lida ? "text-gray-900" : "text-gray-700"}`}>
                            {notificacao.titulo}
                            {!notificacao.lida && (
                              <span className="ml-2 w-2 h-2 bg-blue-500 rounded-full inline-block"></span>
                            )}
                          </h3>
                          <p className={`text-sm mt-1 ${!notificacao.lida ? "text-gray-700" : "text-gray-600"}`}>
                            {notificacao.mensagem}
                          </p>
                          <p className="text-xs text-gray-500 mt-2">{notificacao.data}</p>
                        </div>

                        <div className="flex items-center space-x-1 ml-2">
                          {!notificacao.lida ? (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => marcarComoLida(notificacao.id)}
                              className="text-blue-600 hover:text-blue-700"
                            >
                              <CheckCircle className="w-4 h-4" />
                            </Button>
                          ) : (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => marcarComoNaoLida(notificacao.id)}
                              className="text-gray-600 hover:text-gray-700"
                            >
                              <MarkAsUnread className="w-4 h-4" />
                            </Button>
                          )}
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => excluirNotificacao(notificacao.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>

                      {notificacao.denunciaId && (
                        <div className="mt-3">
                          <Link href={`/minhas-denuncias`}>
                            <Button variant="outline" size="sm" className="text-xs bg-transparent">
                              Ver Denúncia #{notificacao.denunciaId}
                            </Button>
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Configurações de Notificação */}
        <Card className="mt-6 bg-white/80 backdrop-blur">
          <CardHeader>
            <CardTitle className="text-lg">Configurações de Notificação</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-gray-900">Notificações Push</h4>
                  <p className="text-sm text-gray-600">Receber notificações no dispositivo</p>
                </div>
                <Button variant="outline" size="sm">
                  Ativar
                </Button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-gray-900">Email</h4>
                  <p className="text-sm text-gray-600">Receber atualizações por email</p>
                </div>
                <Button variant="outline" size="sm">
                  Configurar
                </Button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-gray-900">SMS</h4>
                  <p className="text-sm text-gray-600">Notificações urgentes por SMS</p>
                </div>
                <Button variant="outline" size="sm">
                  Configurar
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
