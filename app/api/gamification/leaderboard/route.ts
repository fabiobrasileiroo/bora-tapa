import { type NextRequest, NextResponse } from "next/server"
import { findUserByToken, getLeaderboardData } from "@/lib/gamification-memory"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const token = searchParams.get("token")
    const period = (searchParams.get("period") as "WEEKLY" | "MONTHLY" | "ALL_TIME") || "ALL_TIME"
    const limit = Number.parseInt(searchParams.get("limit") || "50")

    if (!token) {
      return NextResponse.json({ success: false, message: "Token não fornecido" }, { status: 400 })
    }

    const user = findUserByToken(token)
    if (!user) {
      return NextResponse.json({ success: false, message: "Token inválido" }, { status: 401 })
    }

    const leaderboard = getLeaderboardData(period, limit)

    // Marcar o usuário atual
    const leaderboardWithCurrentUser = leaderboard.map((entry) => ({
      ...entry,
      isCurrentUser: entry.user.id === user.id,
    }))

    return NextResponse.json({
      success: true,
      data: {
        leaderboard: leaderboardWithCurrentUser,
        period,
        currentUser: {
          position: leaderboard.find((entry) => entry.user.id === user.id)?.position || null,
          points: user.totalPoints,
        },
      },
    })
  } catch (error) {
    console.error("Erro ao buscar leaderboard:", error)
    return NextResponse.json({ success: false, message: "Erro interno do servidor" }, { status: 500 })
  }
}
