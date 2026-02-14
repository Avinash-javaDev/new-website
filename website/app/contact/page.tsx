"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Mail, Phone, MapPin, Send, MessageSquare, Bot, CheckCircle2 } from "lucide-react"
import { contactConfig } from "@/config/contact"
import { TalkToAIButton } from "@/components/talk-to-ai-button"

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [err, setErr] = useState<Record<string, string>>({})

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const name = (form.querySelector("[name=name]") as HTMLInputElement)?.value?.trim()
    const company = (form.querySelector("[name=company]") as HTMLInputElement)?.value?.trim()
    const email = (form.querySelector("[name=email]") as HTMLInputElement)?.value?.trim()
    const phone = (form.querySelector("[name=phone]") as HTMLInputElement)?.value?.trim()
    const req = (form.querySelector("[name=requirement]") as HTMLTextAreaElement)?.value?.trim()
    const next: Record<string, string> = {}
    if (!name) next.name = "Required"
    if (!company) next.company = "Required"
    if (!email) next.email = "Required"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Invalid email"
    if (!phone) next.phone = "Required"
    else if (!/^(\+91[\s-]?)?[6-9]\d{9}$/.test(phone.replace(/\s/g, ""))) next.phone = "Enter valid Indian number"
    if (!req) next.requirement = "Required"
    setErr(next)
    if (Object.keys(next).length) return
    setSubmitted(true)
  }

  return (
    <div className="flex flex-col min-h-screen pt-16">
      <section className="py-24 border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 pointer-events-none" />
        <div className="container relative mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="outline" className="mb-6 px-4 py-1 border-primary/20 bg-primary/5 text-primary">
              Connect with Saksham AI
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Let's AI-Empower your Business</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Have questions or ready to start your AI audit? Our experts (and our AI) are ready to assist you.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div className="space-y-12">
              <div>
                <h2 className="text-3xl font-bold mb-8 italic">Get in Touch</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">Email Us</h4>
                      <p className="text-muted-foreground">{contactConfig.email}</p>
                      <p className="text-xs text-primary mt-1">Average response time: 2 hours</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">Call Us</h4>
                      <p className="text-muted-foreground">{contactConfig.phone}</p>
                      <p className="text-xs text-primary mt-1">{contactConfig.hours}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">Visit Us</h4>
                      <p className="text-muted-foreground">{contactConfig.address}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-8 rounded-2xl bg-muted/30 border border-white/5">
                <div className="flex items-center gap-3 mb-4">
                  <Bot className="text-primary w-6 h-6" />
                  <h3 className="text-xl font-bold">Try our AI Assistant</h3>
                </div>
                <p className="text-muted-foreground mb-6">
                  Want instant answers about our pricing or integration capabilities? Our AI Assistant is available
                  24/7.
                </p>
                <TalkToAIButton variant="outline" className="w-full bg-transparent border-primary/20 hover:bg-primary/10">
                  <MessageSquare className="mr-2 w-4 h-4" /> Start AI Chat
                </TalkToAIButton>
              </div>
            </div>

            {/* Contact Form */}
            <Card className="bg-card border-white/5 shadow-2xl overflow-hidden">
              <CardHeader className="bg-muted/50 border-b border-white/5 p-8">
                <CardTitle className="text-2xl font-bold italic">Submit your Inquiries</CardTitle>
                <CardDescription>
                  Tell us about your business challenges and we'll get back to you with a tailored AI approach.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-8">
                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500 animate-bounce">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">Thank You!</h3>
                    <p className="text-muted-foreground mb-8">
                      Your inquiry has been received. One of our AI experts will reach out shortly.
                    </p>
                    <Button variant="outline" onClick={() => setSubmitted(false)}>
                      Send another inquiry
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Name</label>
                        <Input name="name" placeholder="John Doe" className={err.name ? "border-destructive" : ""} />
                        {err.name && <p className="text-xs text-destructive">{err.name}</p>}
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Company</label>
                        <Input name="company" placeholder="Acme Inc." className={err.company ? "border-destructive" : ""} />
                        {err.company && <p className="text-xs text-destructive">{err.company}</p>}
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Email</label>
                        <Input name="email" type="email" placeholder="john@company.com" className={err.email ? "border-destructive" : ""} />
                        {err.email && <p className="text-xs text-destructive">{err.email}</p>}
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Phone</label>
                        <Input name="phone" type="tel" placeholder="+91 00000 00000" className={err.phone ? "border-destructive" : ""} />
                        {err.phone && <p className="text-xs text-destructive">{err.phone}</p>}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Requirement</label>
                      <Textarea name="requirement" placeholder="Tell us about your business processes and where you'd like to implement AI..." className={`min-h-[120px] ${err.requirement ? "border-destructive" : ""}`} />
                      {err.requirement && <p className="text-xs text-destructive">{err.requirement}</p>}
                    </div>
                    <Button type="submit" className="w-full h-12 text-lg font-bold group">
                      Submit & Talk to AI{" "}
                      <Send className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
