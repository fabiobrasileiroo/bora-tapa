import { type NextRequest, NextResponse } from "next/server"
import { findUserByToken, getGamificationProfile } from "@/lib/gamification-memory"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const token = searchParams.get("token")

    if (!token) {
      return NextResponse.json({ success: false, message: "Token não fornecido" }, { status: 400 })
    }

    const user = findUserByToken(token)
    if (!user) {
      return NextResponse.json({ success: false, message: "Token inválido" }, { status: 401 })
    }

    const profile = getGamificationProfile(user.id)
    if (!profile) {
      return NextResponse.json({ success: false, message: "Perfil não encontrado" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      data: profile,
    })
  } catch (error) {
    console.error("Erro ao buscar perfil de gamificação:", error)
    return NextResponse.json({ success: false, message: "Erro interno do servidor" }, { status: 500 })
  }
}
