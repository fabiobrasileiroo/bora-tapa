import { prisma } from "./prisma"
import type { User } from "@prisma/client"

export async function getUserFromToken(token: string): Promise<User | null> {
  if (!token) return null

  try {
    // Buscar usuário pelo token SASI
    let user = await prisma.user.findUnique({
      where: { sasiToken: token },
    })

    // Se não existir, criar novo usuário
    if (!user) {
      user = await prisma.user.create({
        data: {
          sasiToken: token,
          name: `Usuário ${token.slice(-6)}`, // Nome temporário
          role: "CITIZEN",
        },
      })
    }

    return user
  } catch (error) {
    console.error("Erro ao buscar/criar usuário:", error)
    return null
  }
}

export async function validateUserAccess(token: string): Promise<boolean> {
  const user = await getUserFromToken(token)
  return user?.isActive ?? false
}

export async function updateUserProfile(
  token: string,
  data: {
    name?: string
    email?: string
    phone?: string
    address?: string
  },
) {
  return await prisma.user.update({
    where: { sasiToken: token },
    data: {
      ...data,
      updatedAt: new Date(),
    },
  })
}
