# Denúncia Urbana - App Comunitário

Uma aplicação Next.js mobile-first para denúncia de problemas urbanos, desenvolvida para comunidades periféricas com foco em acessibilidade e linguagem simples.

## 🎯 Funcionalidades

- **Denúncia Simples**: Interface intuitiva para reportar buracos, sinalização precária, iluminação, etc.
- **Geolocalização**: Localização automática via GPS do dispositivo
- **Upload de Fotos**: Captura de evidências visuais dos problemas
- **Mapa Interativo**: Visualização de denúncias próximas
- **Acompanhamento**: Status das denúncias (pendente, em andamento, resolvido)
- **Dicas de Segurança**: Orientações para trânsito seguro

## 🚀 Tecnologias

- **Next.js 14** com App Router
- **TypeScript** para tipagem
- **Tailwind CSS** para estilização
- **shadcn/ui** para componentes
- **Lucide React** para ícones

## 📱 Design Mobile-First

- Interface otimizada para celulares
- Botões grandes e texto legível
- Alto contraste para acessibilidade
- Linguagem simples e direta

## 🔗 Integração com SASI

### Configuração de Ambiente

Crie um arquivo \`.env.local\` com:

\`\`\`
SASI_API_URL=https://api.sasi.io
SASI_API_KEY=sua_chave_aqui
\`\`\`

### Endpoints SASI

Para integrar com a plataforma SASI real, substitua as chamadas em \`app/api/denuncias/route.ts\`:

\`\`\`typescript
// Enviar denúncia para SASI
const sasiResponse = await fetch(process.env.SASI_API_URL + '/forms/denuncias/submissions', {
  method: 'POST',
  headers: {
    'Authorization': \`Bearer \${process.env.SASI_API_KEY}\`,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify(formData)
})

// Buscar denúncias do SASI
const denuncias = await fetch(process.env.SASI_API_URL + '/forms/denuncias/submissions', {
  headers: { 'Authorization': \`Bearer \${process.env.SASI_API_KEY}\` }
})
\`\`\`

### Webhook para Notificações

Configure no SASI Admin um webhook apontando para:
\`\`\`
https://seu-app.vercel.app/api/denuncias/webhook
\`\`\`

## 🛠️ Instalação

\`\`\`bash
npm install
npm run dev
\`\`\`

## 📦 Deploy

### Vercel (Recomendado)
\`\`\`bash
npm run build
vercel --prod
\`\`\`

### Integração no SASI
1. Hospede o app em uma URL pública
2. No SASI Admin, crie um módulo "Web App"
3. Configure a URL do seu app Next.js
4. O app será exibido como parte do aplicativo SASI

## 🎨 Personalização

### Cores e Tema
Edite \`tailwind.config.ts\` para personalizar:
- Cores primárias (azul/vermelho)
- Tipografia
- Espaçamentos

### Tipos de Problemas
Adicione novos tipos em \`app/denunciar/page.tsx\`:
\`\`\`tsx
<SelectItem value="novo_tipo">🆕 Novo Problema</SelectItem>
\`\`\`

## 🌟 Diferenciais vs SASI Padrão

| Limitação SASI | Solução Next.js |
|----------------|-----------------|
| Layout rígido | UI totalmente customizada |
| Sem mapa nativo | Mapa interativo com denúncias |
| Lógica limitada | Lógica complexa front/back |
| Interface básica | Componentes modernos e acessíveis |

## 📞 Suporte

Para dúvidas sobre integração SASI ou desenvolvimento, consulte:
- [Documentação SASI](https://docs.sasi.io)
- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
