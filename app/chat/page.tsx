"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Send, Phone, Video, MoreVertical, Paperclip, Smile } from "lucide-react"
import Link from "next/link"

interface Message {
  id: number
  sender: "user" | "support"
  message: string
  time: string
  status?: "sent" | "delivered" | "read"
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: "support",
      message: "Olá! Sou a Ana do suporte técnico. Como posso ajudá-lo hoje?",
      time: "14:30",
      status: "read",
    },
    {
      id: 2,
      sender: "user",
      message: "Oi Ana! Fiz uma denúncia sobre um buraco na minha rua há 3 dias e ainda não tive retorno.",
      time: "14:32",
      status: "read",
    },
    {
      id: 3,
      sender: "support",
      message:
        "Entendo sua preocupação. Pode me informar o número da sua denúncia para que eu possa verificar o status?",
      time: "14:33",
      status: "read",
    },
    {
      id: 4,
      sender: "user",
      message: "É a denúncia #001",
      time: "14:34",
      status: "delivered",
    },
  ])

  const [newMessage, setNewMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const sendMessage = () => {
    if (newMessage.trim()) {
      const message: Message = {
        id: messages.length + 1,
        sender: "user",
        message: newMessage,
        time: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
        status: "sent",
      }

      setMessages([...messages, message])
      setNewMessage("")

      // Simular resposta do suporte
      setIsTyping(true)
      setTimeout(() => {
        setIsTyping(false)
        const supportResponse: Message = {
          id: messages.length + 2,
          sender: "support",
          message:
            "Verifiquei sua denúncia #001. Ela está em análise pela equipe técnica e deve ser resolvida em até 48 horas. Você receberá uma notificação quando for concluída.",
          time: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
          status: "read",
        }
        setMessages((prev) => [...prev, supportResponse])
      }, 2000)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      sendMessage()
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex flex-col">
      {/* Header */}
      <div className="bg-white shadow-sm border-b px-4 py-4 flex items-center justify-between">
        <div className="flex items-center">
          <Link href="/">
            <Button variant="ghost" size="sm" className="text-gray-600 hover:bg-gray-100 p-2 mr-2">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
              A
            </div>
            <div>
              <h1 className="text-lg font-semibold text-gray-900">Ana - Suporte</h1>
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <p className="text-sm text-gray-600">Online</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm">
            <Phone className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="sm">
            <Video className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="sm">
            <MoreVertical className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                message.sender === "user"
                  ? "bg-blue-500 text-white rounded-br-sm"
                  : "bg-white text-gray-900 rounded-bl-sm shadow-sm"
              }`}
            >
              <p className="text-sm">{message.message}</p>
              <div
                className={`flex items-center justify-between mt-1 ${
                  message.sender === "user" ? "text-blue-100" : "text-gray-500"
                }`}
              >
                <span className="text-xs">{message.time}</span>
                {message.sender === "user" && message.status && (
                  <span className="text-xs">
                    {message.status === "sent" && "✓"}
                    {message.status === "delivered" && "✓✓"}
                    {message.status === "read" && "✓✓"}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white text-gray-900 rounded-2xl rounded-bl-sm shadow-sm px-4 py-2">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div
                  className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                  style={{ animationDelay: "0.1s" }}
                ></div>
                <div
                  className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                  style={{ animationDelay: "0.2s" }}
                ></div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Responses */}
      <div className="px-4 py-2">
        <div className="flex space-x-2 overflow-x-auto">
          <Badge
            variant="outline"
            className="cursor-pointer hover:bg-gray-100 whitespace-nowrap"
            onClick={() => setNewMessage("Qual o status da minha denúncia?")}
          >
            Status da denúncia
          </Badge>
          <Badge
            variant="outline"
            className="cursor-pointer hover:bg-gray-100 whitespace-nowrap"
            onClick={() => setNewMessage("Como faço para acompanhar?")}
          >
            Como acompanhar
          </Badge>
          <Badge
            variant="outline"
            className="cursor-pointer hover:bg-gray-100 whitespace-nowrap"
            onClick={() => setNewMessage("Obrigado pela ajuda!")}
          >
            Obrigado
          </Badge>
        </div>
      </div>

      {/* Input Area */}
      <div className="bg-white border-t px-4 py-4">
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm">
            <Paperclip className="w-5 h-5" />
          </Button>
          <div className="flex-1 relative">
            <Input
              placeholder="Digite sua mensagem..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              className="pr-10"
            />
            <Button variant="ghost" size="sm" className="absolute right-1 top-1/2 transform -translate-y-1/2">
              <Smile className="w-4 h-4" />
            </Button>
          </div>
          <Button onClick={sendMessage} disabled={!newMessage.trim()} className="bg-blue-500 hover:bg-blue-600">
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
