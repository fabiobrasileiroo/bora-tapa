import { type NextRequest, NextResponse } from "next/server"
import { findUserByToken, getAchievementsData } from "@/lib/gamification-memory"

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

    const achievements = getAchievementsData(user.id)

    return NextResponse.json({
      success: true,
      data: achievements,
    })
  } catch (error) {
    console.error("Erro ao buscar conquistas:", error)
    return NextResponse.json({ success: false, message: "Erro interno do servidor" }, { status: 500 })
  }
}
