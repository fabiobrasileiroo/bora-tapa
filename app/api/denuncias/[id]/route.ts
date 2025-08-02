import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { getUserFromToken } from "@/lib/auth"
import { notifyStatusChange } from "@/lib/utils/notifications"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { searchParams } = new URL(request.url)
    const token = searchParams.get("token")

    if (!token) {
      return NextResponse.json({ success: false, message: "Token não fornecido" }, { status: 400 })
    }

    const user = await getUserFromToken(token)
    if (!user) {
      return NextResponse.json({ success: false, message: "Token inválido" }, { status: 401 })
    }

    const denuncia = await prisma.denuncia.findUnique({
      where: { id: params.id },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        photos: true,
        comments: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
              },
            },
          },
          orderBy: {
            createdAt: "asc",
          },
        },
        statusHistory: {
          orderBy: {
            createdAt: "desc",
          },
        },
      },
    })

    if (!denuncia) {
      return NextResponse.json({ success: false, message: "Denúncia não encontrada" }, { status: 404 })
    }

    // Verificar permissão (usuário só pode ver suas próprias denúncias, exceto admins)
    if (user.role === "CITIZEN" && denuncia.userId !== user.id) {
      return NextResponse.json({ success: false, message: "Acesso negado" }, { status: 403 })
    }

    return NextResponse.json({
      success: true,
      data: denuncia,
    })
  } catch (error) {
    console.error("Erro ao buscar denúncia:", error)
    return NextResponse.json({ success: false, message: "Erro interno do servidor" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { searchParams } = new URL(request.url)
    const token = searchParams.get("token")
    const body = await request.json()

    if (!token) {
      return NextResponse.json({ success: false, message: "Token não fornecido" }, { status: 400 })
    }

    const user = await getUserFromToken(token)
    if (!user) {
      return NextResponse.json({ success: false, message: "Token inválido" }, { status: 401 })
    }

    const denuncia = await prisma.denuncia.findUnique({
      where: { id: params.id },
    })

    if (!denuncia) {
      return NextResponse.json({ success: false, message: "Denúncia não encontrada" }, { status: 404 })
    }

    // Verificar permissões
    const canEdit = user.role !== "CITIZEN" || denuncia.userId === user.id
    if (!canEdit) {
      return NextResponse.json({ success: false, message: "Acesso negado" }, { status: 403 })
    }

    const oldStatus = denuncia.status
    const updateData: any = {}

    // Campos que podem ser atualizados
    if (body.status && user.role !== "CITIZEN") {
      updateData.status = body.status.toUpperCase()
      if (body.status.toUpperCase() === "RESOLVIDO") {
        updateData.resolvedAt = new Date()
      }
    }

    if (body.responsavel && user.role !== "CITIZEN") {
      updateData.responsavel = body.responsavel
    }

    if (body.avaliacao && denuncia.userId === user.id) {
      updateData.avaliacao = Number.parseInt(body.avaliacao)
    }

    const updatedDenuncia = await prisma.denuncia.update({
      where: { id: params.id },
      data: updateData,
    })

    // Criar histórico se status mudou
    if (updateData.status && updateData.status !== oldStatus) {
      await prisma.statusHistory.create({
        data: {
          denunciaId: params.id,
          oldStatus: oldStatus,
          newStatus: updateData.status,
          reason: body.reason || "Status atualizado",
          changedBy: user.id,
        },
      })

      // Notificar usuário sobre mudança de status
      await notifyStatusChange(params.id, updateData.status)
    }

    return NextResponse.json({
      success: true,
      data: updatedDenuncia,
      message: "Denúncia atualizada com sucesso",
    })
  } catch (error) {
    console.error("Erro ao atualizar denúncia:", error)
    return NextResponse.json({ success: false, message: "Erro interno do servidor" }, { status: 500 })
  }
}
