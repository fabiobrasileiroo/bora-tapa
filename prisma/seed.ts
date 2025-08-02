import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

async function main() {
  console.log("🌱 Iniciando seed do banco de dados...")

  // Criar categorias
  const categorias = [
    {
      key: "via_publica",
      name: "Via Pública",
      icon: "🛣️",
      description: "Problemas relacionados a ruas, calçadas e vias",
      subcategorias: [
        { key: "buraco_asfalto", name: "Buraco no Asfalto", icon: "🕳️" },
        { key: "buraco_calcada", name: "Buraco na Calçada", icon: "🚶" },
        { key: "asfalto_danificado", name: "Asfalto Danificado", icon: "⚠️" },
        { key: "calcada_quebrada", name: "Calçada Quebrada", icon: "🔨" },
        { key: "meio_fio_danificado", name: "Meio-fio Danificado", icon: "🧱" },
      ],
    },
    {
      key: "sinalizacao",
      name: "Sinalização",
      icon: "🚦",
      description: "Problemas com semáforos, placas e sinalização",
      subcategorias: [
        { key: "semaforo_quebrado", name: "Semáforo Quebrado", icon: "🚦" },
        { key: "placa_danificada", name: "Placa Danificada", icon: "🪧" },
        { key: "faixa_apagada", name: "Faixa de Pedestre Apagada", icon: "🚸" },
        { key: "sinalizacao_ausente", name: "Sinalização Ausente", icon: "❌" },
        { key: "lombada_danificada", name: "Lombada Danificada", icon: "⛰️" },
      ],
    },
    {
      key: "iluminacao",
      name: "Iluminação",
      icon: "💡",
      description: "Problemas com iluminação pública",
      subcategorias: [
        { key: "poste_quebrado", name: "Poste Quebrado", icon: "💡" },
        { key: "lampada_queimada", name: "Lâmpada Queimada", icon: "🔆" },
        { key: "fiacao_exposta", name: "Fiação Exposta", icon: "⚡" },
        { key: "iluminacao_insuficiente", name: "Iluminação Insuficiente", icon: "🌙" },
      ],
    },
    {
      key: "drenagem",
      name: "Drenagem",
      icon: "🌊",
      description: "Problemas com drenagem e saneamento",
      subcategorias: [
        { key: "bueiro_entupido", name: "Bueiro Entupido", icon: "🕳️" },
        { key: "alagamento", name: "Alagamento", icon: "🌊" },
        { key: "esgoto_vazamento", name: "Vazamento de Esgoto", icon: "🚰" },
        { key: "sarjeta_danificada", name: "Sarjeta Danificada", icon: "🏗️" },
      ],
    },
    {
      key: "limpeza",
      name: "Limpeza Urbana",
      icon: "🗑️",
      description: "Problemas com limpeza e coleta",
      subcategorias: [
        { key: "lixo_acumulado", name: "Lixo Acumulado", icon: "🗑️" },
        { key: "entulho", name: "Entulho na Via", icon: "🧱" },
        { key: "poda_necessaria", name: "Poda Necessária", icon: "🌳" },
        { key: "animal_morto", name: "Animal Morto na Via", icon: "⚠️" },
      ],
    },
  ]

  for (const categoria of categorias) {
    const createdCategoria = await prisma.category.upsert({
      where: { key: categoria.key },
      update: {},
      create: {
        key: categoria.key,
        name: categoria.name,
        icon: categoria.icon,
        description: categoria.description,
      },
    })

    for (const sub of categoria.subcategorias) {
      await prisma.subcategory.upsert({
        where: { key: sub.key },
        update: {},
        create: {
          categoryId: createdCategoria.id,
          key: sub.key,
          name: sub.name,
          icon: sub.icon,
        },
      })
    }
  }

  // Criar usuário admin de teste
  await prisma.user.upsert({
    where: { sasiToken: "admin-token-123" },
    update: {},
    create: {
      sasiToken: "admin-token-123",
      name: "Administrador",
      email: "admin@sistema.com",
      role: "ADMIN",
    },
  })

  // Criar usuário cidadão de teste
  await prisma.user.upsert({
    where: { sasiToken: "user-token-456" },
    update: {},
    create: {
      sasiToken: "user-token-456",
      name: "João Silva",
      email: "joao@email.com",
      phone: "(11) 99999-9999",
      address: "Rua das Flores, 123",
      role: "CITIZEN",
    },
  })

  // Configurações do sistema
  const configs = [
    { key: "max_file_size", value: "5242880", description: "Tamanho máximo de arquivo em bytes (5MB)" },
    { key: "allowed_file_types", value: "jpg,jpeg,png,gif", description: "Tipos de arquivo permitidos" },
    { key: "auto_assign_priority", value: "true", description: "Atribuir prioridade automaticamente" },
    { key: "notification_email", value: "true", description: "Enviar notificações por email" },
  ]

  for (const config of configs) {
    await prisma.systemConfig.upsert({
      where: { key: config.key },
      update: { value: config.value },
      create: config,
    })
  }

  console.log("✅ Seed concluído com sucesso!")
}

main()
  .catch((e) => {
    console.error("❌ Erro no seed:", e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
