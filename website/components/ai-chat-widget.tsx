"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Bot, MessageSquare, X, Send, User, Zap } from "lucide-react"

export function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<{ role: "assistant" | "user"; content: string }[]>([
    {
      role: "assistant",
      content: "Hello! I'm the Saksham AI Assistant. How can I help you adopt AI for your business today?",
    },
  ])
  const [input, setInput] = useState("")

  const handleSend = () => {
    if (!input.trim()) return
    setMessages((prev) => [...prev, { role: "user", content: input }])
    setInput("")

    // Simple simulated response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "I've received your request. An expert can discuss this with you, or I can generate an AI Audit proposal right now. Would you like to proceed?",
        },
      ])
    }, 1000)
  }

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      {isOpen ? (
        <Card className="w-[350px] md:w-[400px] h-[500px] flex flex-col shadow-2xl border-primary/20 animate-in slide-in-from-bottom-5 duration-300">
          <CardHeader className="bg-primary p-4 flex flex-row items-center justify-between text-background rounded-t-xl">
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5" />
              <span className="font-bold">Saksham AI Expert</span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-background hover:bg-background/20"
              onClick={() => setIsOpen(false)}
            >
              <X className="w-5 h-5" />
            </Button>
          </CardHeader>
          <CardContent className="flex-grow overflow-y-auto p-4 space-y-4 scrollbar-thin">
            {messages.map((m, i) => (
              <div key={i} className={`flex items-start gap-2 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                    m.role === "assistant" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                  }`}
                >
                  {m.role === "assistant" ? <Bot className="w-5 h-5" /> : <User className="w-5 h-5" />}
                </div>
                <div
                  className={`p-3 rounded-2xl text-sm leading-relaxed max-w-[80%] ${
                    m.role === "assistant" ? "bg-muted" : "bg-primary text-background font-medium"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
          </CardContent>
          <CardFooter className="p-4 border-t border-white/5">
            <div className="flex w-full items-center gap-2">
              <Input
                placeholder="Ask Saksham AI..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                className="focus-visible:ring-primary"
              />
              <Button size="icon" onClick={handleSend}>
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </CardFooter>
          <div className="px-4 py-2 bg-muted/50 text-[10px] text-center text-muted-foreground flex items-center justify-center gap-1">
            <Zap className="w-3 h-3 text-primary" /> Powered by Saksham AI Agent Engine
          </div>
        </Card>
      ) : (
        <Button
          size="lg"
          className="h-16 w-16 rounded-full shadow-2xl hover:scale-110 transition-all duration-300 group"
          onClick={() => setIsOpen(true)}
        >
          <MessageSquare className="w-7 h-7 group-hover:rotate-12 transition-transform" />
        </Button>
      )}
    </div>
  )
}
