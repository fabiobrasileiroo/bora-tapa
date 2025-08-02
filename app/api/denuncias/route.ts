import { type NextRequest, NextResponse } from "next/server"
import { findUserByToken, findDenunciasByUserId, createDenunciaMemory } from "@/lib/gamification-memory"
import { mockDenuncias, mockUsers } from "@/lib/mock-data"

export async function POST(request: NextRequest) {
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

    // Validação básica
    if (!body.categoria || !body.subcategoria || !body.descricao) {
      return NextResponse.json({ success: false, message: "Campos obrigatórios não preenchidos" }, { status: 400 })
    }

    // Processar coordenadas se fornecidas
    let latitude = null
    let longitude = null
    if (body.localizacao && body.localizacao.includes(",")) {
      const coords = body.localizacao.split(",")
      latitude = Number.parseFloat(coords[0].trim())
      longitude = Number.parseFloat(coords[1].trim())
    }

    // Criar denúncia usando sistema em memória
    const denuncia = await createDenunciaMemory(user.id, {
      categoria: body.categoria,
      subcategoria: body.subcategoria,
      titulo: body.titulo,
      descricao: body.descricao,
      endereco: body.endereco || body.localizacao,
      latitude,
      longitude,
      prioridade: body.prioridade,
    })

    return NextResponse.json({
      success: true,
      id: denuncia.id,
      message: "Denúncia enviada com sucesso!",
      data: {
        id: denuncia.id,
        categoria: denuncia.categoria,
        subcategoria: denuncia.subcategoria,
        status: denuncia.status,
        prioridade: denuncia.prioridade,
        pointsEarned: denuncia.pointsAwarded,
        createdAt: denuncia.createdAt,
      },
    })
  } catch (error) {
    console.error("Erro ao criar denúncia:", error)
    return NextResponse.json({ success: false, message: "Erro interno do servidor" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const token = searchParams.get("token")
    const status = searchParams.get("status")
    const categoria = searchParams.get("categoria")
    const page = Number.parseInt(searchParams.get("page") || "1")
    const limit = Number.parseInt(searchParams.get("limit") || "10")

    if (!token) {
      return NextResponse.json({ success: false, message: "Token não fornecido" }, { status: 400 })
    }

    const user = findUserByToken(token)
    if (!user) {
      return NextResponse.json({ success: false, message: "Token inválido" }, { status: 401 })
    }

    // Buscar denúncias
    let denuncias = mockDenuncias

    // Se não for admin, mostrar apenas denúncias do usuário
    if (user.role === "CITIZEN") {
      denuncias = findDenunciasByUserId(user.id)
    }

    // Aplicar filtros
    if (status && status !== "todos") {
      denuncias = denuncias.filter((d) => d.status === status.toUpperCase())
    }

    if (categoria && categoria !== "todos") {
      denuncias = denuncias.filter((d) => d.categoria === categoria)
    }

    // Ordenar por data
    denuncias = denuncias.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())

    // Paginação
    const total = denuncias.length
    const startIndex = (page - 1) * limit
    const paginatedDenuncias = denuncias.slice(startIndex, startIndex + limit)

    // Adicionar dados do usuário
    const denunciasWithUser = paginatedDenuncias.map((denuncia) => {
      const denunciaUser = mockUsers.find((u) => u.id === denuncia.userId)
      return {
        ...denuncia,
        user: {
          id: denunciaUser?.id || "",
          name: denunciaUser?.name || "Usuário",
          email: denunciaUser?.email,
        },
        photos: [], // Mock vazio
        comments: [], // Mock vazio
        _count: {
          comments: 0,
          photos: 0,
        },
      }
    })

    // Estatísticas
    const userDenuncias = user.role === "CITIZEN" ? findDenunciasByUserId(user.id) : mockDenuncias
    const statsFormatted = {
      total: userDenuncias.length,
      pendentes: userDenuncias.filter((d) => d.status === "PENDENTE").length,
      emAndamento: userDenuncias.filter((d) => d.status === "EM_ANDAMENTO").length,
      resolvidas: userDenuncias.filter((d) => d.status === "RESOLVIDO").length,
      rejeitadas: userDenuncias.filter((d) => d.status === "REJEITADO").length,
    }

    return NextResponse.json({
      success: true,
      data: denunciasWithUser,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
      stats: statsFormatted,
    })
  } catch (error) {
    console.error("Erro ao buscar denúncias:", error)
    return NextResponse.json({ success: false, message: "Erro interno do servidor" }, { status: 500 })
  }
}
