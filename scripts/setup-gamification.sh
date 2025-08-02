#!/bin/bash

echo "🎮 Configurando Sistema de Gamificação..."

# Instalar dependências
echo "📦 Instalando dependências..."
npm install

# Gerar cliente Prisma
echo "🔧 Gerando cliente Prisma..."
npm run db:generate

# Aplicar schema
echo "🗄️ Aplicando schema ao banco..."
npm run db:push

# Executar seed principal
echo "🌱 Executando seed principal..."
npm run db:seed

# Executar seed de gamificação
echo "🎯 Executando seed de gamificação..."
npx tsx prisma/seed-gamification.ts

echo "✅ Sistema de Gamificação configurado com sucesso!"
echo ""
echo "🚀 Para testar:"
echo "1. npm run dev"
echo "2. Acesse: http://localhost:3000?token=user-token-456"
echo "3. Vá para: /gamificacao"
echo ""
echo "👥 Usuários de teste:"
echo "- user-token-456 (João Silva - Nível 6)"
echo "- user-token-789 (Maria Santos - Nível 12)"
echo "- user-token-101 (Pedro Costa - Nível 9)"
echo "- user-token-202 (Ana Oliveira - Nível 15)"
echo "- user-token-303 (Carlos Lima - Nível 7)"
