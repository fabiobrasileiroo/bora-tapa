import { type NextRequest, NextResponse } from "next/server"
import { findUserByToken, findNotifications } from "@/lib/mock-data"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const token = searchParams.get("token")
    const page = Number.parseInt(searchParams.get("page") || "1")
    const limit = Number.parseInt(searchParams.get("limit") || "20")

    if (!token) {
      return NextResponse.json({ success: false, message: "Token não fornecido" }, { status: 400 })
    }

    const user = findUserByToken(token)
    if (!user) {
      return NextResponse.json({ success: false, message: "Token inválido" }, { status: 401 })
    }

    const notifications = findNotifications(user.id)
    const total = notifications.length
    const startIndex = (page - 1) * limit
    const paginatedNotifications = notifications.slice(startIndex, startIndex + limit)

    const unreadCount = notifications.filter((n) => !n.isRead).length

    return NextResponse.json({
      success: true,
      data: paginatedNotifications,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
      unreadCount,
    })
  } catch (error) {
    console.error("Erro ao buscar notificações:", error)
    return NextResponse.json({ success: false, message: "Erro interno do servidor" }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const token = searchParams.get("token")
    const body = await request.json()

    if (!token) {
      return NextResponse.json({ success: false, message: "Token não fornecido" }, { status: 400 })
    }

    const user = findUserByToken(token)
    if (!user) {
      return NextResponse.json({ success: false, message: "Token inválido" }, { status: 401 })
    }

    const notifications = findNotifications(user.id)

    if (body.markAllAsRead) {
      notifications.forEach((n) => {
        n.isRead = true
      })
      return NextResponse.json({ success: true, message: "Todas as notificações foram marcadas como lidas" })
    }

    if (body.notificationId) {
      const notification = notifications.find((n) => n.id === body.notificationId)
      if (notification) {
        notification.isRead = true
        return NextResponse.json({ success: true, message: "Notificação marcada como lida" })
      }
    }

    return NextResponse.json({ success: false, message: "Notificação não encontrada" }, { status: 404 })
  } catch (error) {
    console.error("Erro ao atualizar notificação:", error)
    return NextResponse.json({ success: false, message: "Erro interno do servidor" }, { status: 500 })
  }
}
