"use client"

import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Home, MapPin } from "lucide-react"
import Link from "next/link"

export default function ConfirmacaoPage() {
  const searchParams = useSearchParams()
  const id = searchParams.get("id") || "12345"

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <CardTitle className="text-xl text-gray-800">Denúncia Enviada!</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6 text-center">
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Número da sua denúncia:</p>
            <p className="text-2xl font-bold text-blue-600">#{id}</p>
          </div>

          <div className="text-left space-y-3">
            <p className="text-gray-700">
              <strong>Obrigado!</strong> Sua denúncia foi recebida e será analisada pela equipe responsável.
            </p>

            <div className="bg-blue-50 p-3 rounded-lg">
              <p className="text-blue-800 text-sm">
                📱 <strong>Acompanhe:</strong> Você pode acompanhar o status da sua denúncia no mapa de problemas.
              </p>
            </div>

            <div className="bg-yellow-50 p-3 rounded-lg">
              <p className="text-yellow-800 text-sm">
                ⏱️ <strong>Prazo:</strong> Problemas são analisados em até 5 dias úteis.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <Link href="/mapa" className="block">
              <Button variant="outline" className="w-full h-12 bg-transparent">
                <MapPin className="w-5 h-5 mr-2" />
                Ver no Mapa
              </Button>
            </Link>

            <Link href="/" className="block">
              <Button className="w-full h-12 bg-blue-600 hover:bg-blue-700">
                <Home className="w-5 h-5 mr-2" />
                Voltar ao Início
              </Button>
            </Link>
          </div>

          <p className="text-sm text-gray-500">Juntos fazemos a diferença! 💪</p>
        </CardContent>
      </Card>
    </div>
  )
}
