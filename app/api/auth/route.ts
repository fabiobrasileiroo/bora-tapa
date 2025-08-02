import { type NextRequest, NextResponse } from "next/server"
import { findUserByToken, mockUsers, generateId } from "@/lib/mock-data"

export async function POST(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const token = searchParams.get("token")

    if (!token) {
      return NextResponse.json({ success: false, message: "Token não fornecido" }, { status: 400 })
    }

    // Verificar se usuário já existe
    let user = findUserByToken(token)

    // Se não existe, criar novo usuário
    if (!user) {
      const newUser = {
        id: generateId(),
        name: `Usuário ${token.slice(-6)}`,
        email: `user-${token.slice(-6)}@email.com`,
        phone: `(11) 99999-${Math.floor(Math.random() * 10000)
          .toString()
          .padStart(4, "0")}`,
        role: "CITIZEN" as const,
        token,
        totalPoints: 0,
        level: 1,
        currentStreak: 0,
        maxStreak: 0,
        lastActivity: new Date(),
        createdAt: new Date(),
        updatedAt: new Date(),
      }

      mockUsers.push(newUser)
      user = newUser
    }

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        totalPoints: user.totalPoints,
        level: user.level,
        currentStreak: user.currentStreak,
        maxStreak: user.maxStreak,
        createdAt: user.createdAt,
      },
      message: user ? "Login realizado com sucesso" : "Usuário criado com sucesso",
    })
  } catch (error) {
    console.error("Erro na autenticação:", error)
    return NextResponse.json({ success: false, message: "Erro interno do servidor" }, { status: 500 })
  }
}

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

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        totalPoints: user.totalPoints,
        level: user.level,
        currentStreak: user.currentStreak,
        maxStreak: user.maxStreak,
        createdAt: user.createdAt,
      },
    })
  } catch (error) {
    console.error("Erro ao verificar usuário:", error)
    return NextResponse.json({ success: false, message: "Erro interno do servidor" }, { status: 500 })
  }
}
