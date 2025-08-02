"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  ArrowLeft,
  User,
  Bell,
  Shield,
  Smartphone,
  Mail,
  MessageSquare,
  Moon,
  Sun,
  Globe,
  HelpCircle,
} from "lucide-react"
import Link from "next/link"

export default function ConfiguracoesPage() {
  const [perfil, setPerfil] = useState({
    nome: "João Silva",
    email: "joao@email.com",
    telefone: "(11) 99999-9999",
    endereco: "Rua das Flores, 123 - Centro",
  })

  const [notificacoes, setNotificacoes] = useState({
    push: true,
    email: true,
    sms: false,
    denunciaStatus: true,
    novasFuncionalidades: true,
    manutencao: false,
  })

  const [preferencias, setPreferencias] = useState({
    tema: "claro",
    idioma: "pt-BR",
    localizacao: true,
    analytics: true,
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
        <h1 className="ml-3 text-xl font-semibold text-gray-900">Configurações</h1>
      </div>

      <div className="p-4">
        <Tabs defaultValue="perfil" className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-white">
            <TabsTrigger value="perfil" className="text-xs">
              Perfil
            </TabsTrigger>
            <TabsTrigger value="notificacoes" className="text-xs">
              Notificações
            </TabsTrigger>
            <TabsTrigger value="preferencias" className="text-xs">
              Preferências
            </TabsTrigger>
            <TabsTrigger value="ajuda" className="text-xs">
              Ajuda
            </TabsTrigger>
          </TabsList>

          {/* Tab Perfil */}
          <TabsContent value="perfil" className="space-y-4">
            <Card className="bg-white/80 backdrop-blur">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <User className="w-5 h-5 mr-2" />
                  Informações Pessoais
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="nome">Nome Completo</Label>
                  <Input
                    id="nome"
                    value={perfil.nome}
                    onChange={(e) => setPerfil({ ...perfil, nome: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={perfil.email}
                    onChange={(e) => setPerfil({ ...perfil, email: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="telefone">Telefone</Label>
                  <Input
                    id="telefone"
                    value={perfil.telefone}
                    onChange={(e) => setPerfil({ ...perfil, telefone: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="endereco">Endereço Principal</Label>
                  <Input
                    id="endereco"
                    value={perfil.endereco}
                    onChange={(e) => setPerfil({ ...perfil, endereco: e.target.value })}
                  />
                </div>

                <Button className="w-full">Salvar Alterações</Button>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="w-5 h-5 mr-2" />
                  Segurança
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button variant="outline" className="w-full bg-transparent">
                  Alterar Senha
                </Button>
                <Button variant="outline" className="w-full bg-transparent">
                  Configurar Autenticação em 2 Fatores
                </Button>
                <Button variant="outline" className="w-full text-red-600 border-red-200 bg-transparent">
                  Excluir Conta
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab Notificações */}
          <TabsContent value="notificacoes" className="space-y-4">
            <Card className="bg-white/80 backdrop-blur">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Bell className="w-5 h-5 mr-2" />
                  Tipos de Notificação
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Smartphone className="w-5 h-5 text-blue-600" />
                    <div>
                      <h4 className="font-medium">Notificações Push</h4>
                      <p className="text-sm text-gray-600">Alertas no dispositivo</p>
                    </div>
                  </div>
                  <Switch
                    checked={notificacoes.push}
                    onCheckedChange={(checked) => setNotificacoes({ ...notificacoes, push: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-green-600" />
                    <div>
                      <h4 className="font-medium">Email</h4>
                      <p className="text-sm text-gray-600">Atualizações por email</p>
                    </div>
                  </div>
                  <Switch
                    checked={notificacoes.email}
                    onCheckedChange={(checked) => setNotificacoes({ ...notificacoes, email: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <MessageSquare className="w-5 h-5 text-purple-600" />
                    <div>
                      <h4 className="font-medium">SMS</h4>
                      <p className="text-sm text-gray-600">Notificações urgentes</p>
                    </div>
                  </div>
                  <Switch
                    checked={notificacoes.sms}
                    onCheckedChange={(checked) => setNotificacoes({ ...notificacoes, sms: checked })}
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur">
              <CardHeader>
                <CardTitle>Conteúdo das Notificações</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Status das Denúncias</h4>
                    <p className="text-sm text-gray-600">Atualizações sobre suas denúncias</p>
                  </div>
                  <Switch
                    checked={notificacoes.denunciaStatus}
                    onCheckedChange={(checked) => setNotificacoes({ ...notificacoes, denunciaStatus: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Novas Funcionalidades</h4>
                    <p className="text-sm text-gray-600">Novidades da plataforma</p>
                  </div>
                  <Switch
                    checked={notificacoes.novasFuncionalidades}
                    onCheckedChange={(checked) => setNotificacoes({ ...notificacoes, novasFuncionalidades: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Manutenção do Sistema</h4>
                    <p className="text-sm text-gray-600">Avisos de manutenção</p>
                  </div>
                  <Switch
                    checked={notificacoes.manutencao}
                    onCheckedChange={(checked) => setNotificacoes({ ...notificacoes, manutencao: checked })}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab Preferências */}
          <TabsContent value="preferencias" className="space-y-4">
            <Card className="bg-white/80 backdrop-blur">
              <CardHeader>
                <CardTitle>Aparência e Idioma</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Tema</Label>
                  <Select
                    value={preferencias.tema}
                    onValueChange={(value) => setPreferencias({ ...preferencias, tema: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="claro">
                        <div className="flex items-center">
                          <Sun className="w-4 h-4 mr-2" />
                          Claro
                        </div>
                      </SelectItem>
                      <SelectItem value="escuro">
                        <div className="flex items-center">
                          <Moon className="w-4 h-4 mr-2" />
                          Escuro
                        </div>
                      </SelectItem>
                      <SelectItem value="automatico">
                        <div className="flex items-center">
                          <Globe className="w-4 h-4 mr-2" />
                          Automático
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Idioma</Label>
                  <Select
                    value={preferencias.idioma}
                    onValueChange={(value) => setPreferencias({ ...preferencias, idioma: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pt-BR">🇧🇷 Português (Brasil)</SelectItem>
                      <SelectItem value="en-US">🇺🇸 English (US)</SelectItem>
                      <SelectItem value="es-ES">🇪🇸 Español</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur">
              <CardHeader>
                <CardTitle>Privacidade</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Compartilhar Localização</h4>
                    <p className="text-sm text-gray-600">Para denúncias mais precisas</p>
                  </div>
                  <Switch
                    checked={preferencias.localizacao}
                    onCheckedChange={(checked) => setPreferencias({ ...preferencias, localizacao: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Analytics</h4>
                    <p className="text-sm text-gray-600">Ajudar a melhorar o app</p>
                  </div>
                  <Switch
                    checked={preferencias.analytics}
                    onCheckedChange={(checked) => setPreferencias({ ...preferencias, analytics: checked })}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab Ajuda */}
          <TabsContent value="ajuda" className="space-y-4">
            <Card className="bg-white/80 backdrop-blur">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <HelpCircle className="w-5 h-5 mr-2" />
                  Central de Ajuda
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  📖 Como fazer uma denúncia
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  🗺️ Como usar o mapa
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  📱 Configurar notificações
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  💬 Usar o chat de suporte
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  ❓ Perguntas frequentes
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur">
              <CardHeader>
                <CardTitle>Suporte</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="/chat">
                  <Button className="w-full">💬 Chat com Suporte</Button>
                </Link>
                <Button variant="outline" className="w-full bg-transparent">
                  📧 Enviar Email
                </Button>
                <Button variant="outline" className="w-full bg-transparent">
                  📞 Ligar para Suporte
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur">
              <CardContent className="p-4 text-center text-sm text-gray-600">
                <p>Versão 2.1.0</p>
                <p>© 2024 Central de Denúncias</p>
                <div className="flex justify-center space-x-4 mt-2">
                  <Button variant="link" size="sm" className="text-xs">
                    Termos de Uso
                  </Button>
                  <Button variant="link" size="sm" className="text-xs">
                    Privacidade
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
