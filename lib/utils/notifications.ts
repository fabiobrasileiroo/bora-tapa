import { prisma } from "../prisma"
import type { NotificationType } from "@prisma/client"

export async function createNotification(
  userId: string,
  type: NotificationType,
  title: string,
  message: string,
  data?: any,
) {
  return await prisma.notification.create({
    data: {
      userId,
      type,
      title,
      message,
      data: data ? JSON.stringify(data) : null,
    },
  })
}

export async function notifyStatusChange(denunciaId: string, newStatus: string) {
  const denuncia = await prisma.denuncia.findUnique({
    where: { id: denunciaId },
    include: { user: true },
  })

  if (!denuncia) return

  const statusMessages = {
    EM_ANALISE: "Sua denúncia está sendo analisada pela equipe técnica",
    EM_ANDAMENTO: "Sua denúncia está sendo resolvida",
    RESOLVIDO: "Sua denúncia foi resolvida com sucesso",
    REJEITADO: "Sua denúncia foi rejeitada. Verifique os comentários para mais detalhes",
  }

  const message = statusMessages[newStatus as keyof typeof statusMessages] || "Status da sua denúncia foi atualizado"

  await createNotification(denuncia.userId, "STATUS_UPDATE", "Atualização de Status", message, {
    denunciaId,
    newStatus,
  })
}
