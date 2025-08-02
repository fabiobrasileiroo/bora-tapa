import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Shield, Eye, AlertTriangle, Phone } from "lucide-react"
import Link from "next/link"

export default function DicasPage() {
  const dicas = [
    {
      icon: <Eye className="w-6 h-6" />,
      titulo: "Fique Atento",
      descricao: "Sempre observe buracos, sinalizações quebradas e obstáculos na rua antes de passar.",
    },
    {
      icon: <Shield className="w-6 h-6" />,
      titulo: "Use Equipamentos de Segurança",
      descricao: "Capacete, cinto de segurança e roupas claras ajudam a te proteger no trânsito.",
    },
    {
      icon: <AlertTriangle className="w-6 h-6" />,
      titulo: "Denuncie Problemas",
      descricao: "Quando ver algo perigoso, faça uma denúncia. Você pode salvar vidas!",
    },
    {
      icon: <Phone className="w-6 h-6" />,
      titulo: "Emergências",
      descricao: "Em caso de acidente, ligue 192 (SAMU) ou 193 (Bombeiros) imediatamente.",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-600 text-white px-4 py-4 flex items-center">
        <Link href="/">
          <Button variant="ghost" size="sm" className="text-white hover:bg-white/20 p-2">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <h1 className="ml-3 text-xl font-semibold">Dicas de Segurança</h1>
      </div>

      <div className="p-4">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-2">Proteja-se no Trânsito</h2>
          <p className="text-gray-600">Dicas simples para você e sua família ficarem seguros</p>
        </div>

        <div className="space-y-4">
          {dicas.map((dica, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 p-3 rounded-full text-blue-600">{dica.icon}</div>
                  <div>
                    <h3 className="font-semibold text-lg text-gray-800 mb-2">{dica.titulo}</h3>
                    <p className="text-gray-600 leading-relaxed">{dica.descricao}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Números de Emergência */}
        <Card className="mt-6 bg-red-50 border-red-200">
          <CardHeader>
            <CardTitle className="text-red-800 flex items-center">
              <Phone className="w-5 h-5 mr-2" />
              Números de Emergência
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-red-800">
              <div className="flex justify-between">
                <span>SAMU (Ambulância):</span>
                <strong>192</strong>
              </div>
              <div className="flex justify-between">
                <span>Bombeiros:</span>
                <strong>193</strong>
              </div>
              <div className="flex justify-between">
                <span>Polícia Militar:</span>
                <strong>190</strong>
              </div>
              <div className="flex justify-between">
                <span>Defesa Civil:</span>
                <strong>199</strong>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Call to Action */}
        <div className="mt-8 text-center">
          <Link href="/denunciar">
            <Button className="w-full h-12 bg-blue-600 hover:bg-blue-700">Fazer uma Denúncia Agora</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
