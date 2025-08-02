"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, MapPin, Camera, Send, AlertTriangle } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function DenunciarPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    categoria: "",
    subcategoria: "",
    descricao: "",
    localizacao: "",
    prioridade: "media",
    foto: null as File | null,
  })
  const [isLoading, setIsLoading] = useState(false)
  const [locationLoading, setLocationLoading] = useState(false)

  const categorias = {
    via_publica: {
      nome: "Via Pública",
      icon: "🛣️",
      subcategorias: [
        { value: "buraco_asfalto", label: "Buraco no Asfalto", icon: "🕳️" },
        { value: "buraco_calcada", label: "Buraco na Calçada", icon: "🚶" },
        { value: "asfalto_danificado", label: "Asfalto Danificado", icon: "⚠️" },
        { value: "calcada_quebrada", label: "Calçada Quebrada", icon: "🔨" },
        { value: "meio_fio_danificado", label: "Meio-fio Danificado", icon: "🧱" },
      ],
    },
    sinalizacao: {
      nome: "Sinalização",
      icon: "🚦",
      subcategorias: [
        { value: "semaforo_quebrado", label: "Semáforo Quebrado", icon: "🚦" },
        { value: "placa_danificada", label: "Placa Danificada", icon: "🪧" },
        { value: "faixa_apagada", label: "Faixa de Pedestre Apagada", icon: "🚸" },
        { value: "sinalizacao_ausente", label: "Sinalização Ausente", icon: "❌" },
        { value: "lombada_danificada", label: "Lombada Danificada", icon: "⛰️" },
      ],
    },
    iluminacao: {
      nome: "Iluminação",
      icon: "💡",
      subcategorias: [
        { value: "poste_quebrado", label: "Poste Quebrado", icon: "💡" },
        { value: "lampada_queimada", label: "Lâmpada Queimada", icon: "🔆" },
        { value: "fiacao_exposta", label: "Fiação Exposta", icon: "⚡" },
        { value: "iluminacao_insuficiente", label: "Iluminação Insuficiente", icon: "🌙" },
      ],
    },
    drenagem: {
      nome: "Drenagem",
      icon: "🌊",
      subcategorias: [
        { value: "bueiro_entupido", label: "Bueiro Entupido", icon: "🕳️" },
        { value: "alagamento", label: "Alagamento", icon: "🌊" },
        { value: "esgoto_vazamento", label: "Vazamento de Esgoto", icon: "🚰" },
        { value: "sarjeta_danificada", label: "Sarjeta Danificada", icon: "🏗️" },
      ],
    },
    limpeza: {
      nome: "Limpeza Urbana",
      icon: "🗑️",
      subcategorias: [
        { value: "lixo_acumulado", label: "Lixo Acumulado", icon: "🗑️" },
        { value: "entulho", label: "Entulho na Via", icon: "🧱" },
        { value: "poda_necessaria", label: "Poda Necessária", icon: "🌳" },
        { value: "animal_morto", label: "Animal Morto na Via", icon: "⚠️" },
      ],
    },
    outros: {
      nome: "Outros",
      icon: "❓",
      subcategorias: [
        { value: "mobiliario_danificado", label: "Mobiliário Urbano Danificado", icon: "🪑" },
        { value: "vandalismo", label: "Vandalismo", icon: "🎨" },
        { value: "obstrucao_via", label: "Obstrução da Via", icon: "🚧" },
        { value: "outros", label: "Outros Problemas", icon: "❓" },
      ],
    },
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch("/api/denuncias", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        const result = await response.json()
        router.push(`/confirmacao?id=${result.id}`)
      }
    } catch (error) {
      console.error("Erro ao enviar denúncia:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const getLocation = () => {
    setLocationLoading(true)
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords
          setFormData((prev) => ({
            ...prev,
            localizacao: `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`,
          }))
          setLocationLoading(false)
        },
        (error) => {
          console.error("Erro ao obter localização:", error)
          setLocationLoading(false)
        },
      )
    }
  }

  const selectedCategoria = formData.categoria ? categorias[formData.categoria as keyof typeof categorias] : null

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Minimalista */}
      <div className="bg-white border-b border-gray-100 px-4 py-4 flex items-center">
        <Link href="/">
          <Button variant="ghost" size="sm" className="text-gray-600 hover:text-gray-900 p-2">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <h1 className="ml-3 text-xl font-semibold text-gray-900">Nova Denúncia</h1>
      </div>

      <div className="p-4">
        <Card className="minimal-card">
          <CardHeader className="pb-4">
            <CardTitle className="text-gray-900 flex items-center">
              <AlertTriangle className="w-5 h-5 mr-2 text-gray-600" />
              Detalhes do Problema
            </CardTitle>
            <p className="text-gray-500 text-sm">Preencha as informações para análise</p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Categoria Principal */}
              <div className="space-y-2">
                <Label htmlFor="categoria" className="text-base font-medium text-gray-900">
                  Categoria do Problema *
                </Label>
                <Select
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, categoria: value, subcategoria: "" }))}
                >
                  <SelectTrigger className="h-12 text-base">
                    <SelectValue placeholder="Selecione a categoria" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(categorias).map(([key, categoria]) => (
                      <SelectItem key={key} value={key}>
                        <span className="flex items-center">
                          <span className="mr-2">{categoria.icon}</span>
                          {categoria.nome}
                        </span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Subcategoria */}
              {selectedCategoria && (
                <div className="space-y-2">
                  <Label htmlFor="subcategoria" className="text-base font-medium text-gray-900">
                    Tipo Específico *
                  </Label>
                  <Select onValueChange={(value) => setFormData((prev) => ({ ...prev, subcategoria: value }))}>
                    <SelectTrigger className="h-12 text-base">
                      <SelectValue placeholder="Selecione o tipo específico" />
                    </SelectTrigger>
                    <SelectContent>
                      {selectedCategoria.subcategorias.map((sub) => (
                        <SelectItem key={sub.value} value={sub.value}>
                          <span className="flex items-center">
                            <span className="mr-2">{sub.icon}</span>
                            {sub.label}
                          </span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {/* Prioridade */}
              <div className="space-y-2">
                <Label htmlFor="prioridade" className="text-base font-medium text-gray-900">
                  Nível de Urgência
                </Label>
                <Select onValueChange={(value) => setFormData((prev) => ({ ...prev, prioridade: value }))}>
                  <SelectTrigger className="h-12 text-base">
                    <SelectValue placeholder="Média" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="baixa">🟢 Baixa - Pode aguardar</SelectItem>
                    <SelectItem value="media">🟡 Média - Atenção necessária</SelectItem>
                    <SelectItem value="alta">🟠 Alta - Problema sério</SelectItem>
                    <SelectItem value="critica">🔴 Crítica - Risco de acidentes</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Descrição */}
              <div className="space-y-2">
                <Label htmlFor="descricao" className="text-base font-medium text-gray-900">
                  Descrição Detalhada
                </Label>
                <Textarea
                  id="descricao"
                  placeholder="Descreva o problema com detalhes..."
                  className="min-h-[100px] text-base"
                  value={formData.descricao}
                  onChange={(e) => setFormData((prev) => ({ ...prev, descricao: e.target.value }))}
                />
              </div>

              {/* Localização */}
              <div className="space-y-2">
                <Label className="text-base font-medium text-gray-900">Localização *</Label>
                <div className="space-y-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={getLocation}
                    disabled={locationLoading}
                    className="w-full h-12 text-base hover-minimal bg-transparent"
                  >
                    <MapPin className="w-5 h-5 mr-2" />
                    {locationLoading ? "Localizando..." : "Usar Localização Atual"}
                  </Button>
                  <Input
                    placeholder="Ou digite o endereço completo"
                    className="h-12 text-base"
                    value={formData.localizacao}
                    onChange={(e) => setFormData((prev) => ({ ...prev, localizacao: e.target.value }))}
                  />
                </div>
              </div>

              {/* Foto */}
              <div className="space-y-2">
                <Label className="text-base font-medium text-gray-900">Evidência Fotográfica</Label>
                <div className="border-2 border-dashed border-gray-200 rounded-lg p-6 text-center">
                  <Camera className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                  <p className="text-gray-500 mb-3 text-sm">Fotos aceleram a resolução</p>
                  <Button type="button" variant="outline" className="text-base bg-transparent">
                    Adicionar Foto
                  </Button>
                </div>
              </div>

              {/* Submit */}
              <Button
                type="submit"
                disabled={isLoading || !formData.categoria || !formData.subcategoria || !formData.localizacao}
                className="w-full h-12 text-base bg-gray-900 hover:bg-gray-800"
              >
                {isLoading ? (
                  "Enviando..."
                ) : (
                  <>
                    <Send className="w-5 h-5 mr-2" />
                    Enviar Denúncia
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Informações */}
        <Card className="mt-4 bg-yellow-50 border-yellow-200">
          <CardContent className="p-4">
            <h3 className="font-semibold text-gray-900 mb-2">ℹ️ Informações</h3>
            <ul className="text-gray-700 text-sm space-y-1">
              <li>• Denúncias analisadas em até 48 horas</li>
              <li>• Problemas críticos têm prioridade</li>
              <li>• Você receberá atualizações sobre o status</li>
              <li>• Fotos aceleram a resolução em 70%</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
