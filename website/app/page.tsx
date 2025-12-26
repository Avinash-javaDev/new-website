import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import {
  ArrowRight,
  MessageSquare,
  Phone,
  Zap,
  Bot,
  Workflow,
  Lightbulb,
  ShieldCheck,
  TrendingUp,
  Clock,
} from "lucide-react"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow pt-16">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-24 md:py-32">
          {/* Background decoration */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full opacity-20 pointer-events-none">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,var(--color-primary)_0%,transparent_70%)]" />
          </div>

          <div className="container relative mx-auto px-4 text-center">
            <Badge variant="outline" className="mb-6 px-4 py-1 border-primary/20 bg-primary/5 text-primary">
              <span className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                India's SME AI Partner
              </span>
            </Badge>

            <h1 className="text-4xl md:text-7xl font-bold tracking-tight mb-6 text-balance max-w-4xl mx-auto">
              Practical AI Solutions <br className="hidden md:block" /> Built for{" "}
              <span className="text-primary">SMEs</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed text-pretty">
              We help small and mid-sized businesses adopt AI across sales, customer engagement, automation, and
              operations.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="h-12 px-8 font-semibold w-full sm:w-auto" asChild>
                <Link href="/contact">Talk to Our AI Assistant</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-12 px-8 font-semibold w-full sm:w-auto bg-transparent"
                asChild
              >
                <Link href="/contact">Schedule AI Consultation</Link>
              </Button>
            </div>

            <div className="mt-8">
              <Link
                href="/contact"
                className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center justify-center gap-1 mx-auto"
              >
                Submit your Inquiries <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </section>

        {/* What We Do Section */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="text-3xl font-bold mb-4 italic text-primary">What We Do</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Saksham AI is an India-focused Artificial Intelligence company helping SMEs leverage AI to improve
                efficiency, customer experience, and growth.
              </p>
            </div>

            <div id="solutions" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: "AI CRM & Sales Automation",
                  desc: "AI-powered lead qualification, chat & voice agents, smart routing, proposal generation.",
                  icon: <Zap className="w-6 h-6" />,
                  link: "/solutions/ai-crm",
                },
                {
                  title: "AI Voice & Chat Agents",
                  desc: "24x7 AI assistants for customer engagement, lead qualification, and support.",
                  icon: <MessageSquare className="w-6 h-6" />,
                  link: "/solutions/voice-chat-agents",
                },
                {
                  title: "AI Automation & Workflows",
                  desc: "Automation of repetitive processes using AI and intelligent workflows.",
                  icon: <Workflow className="w-6 h-6" />,
                  link: "/solutions/automation-workflows",
                },
                {
                  title: "AI Consulting & Training",
                  desc: "AI readiness assessment, roadmap, implementation, and hands-on training.",
                  icon: <Lightbulb className="w-6 h-6" />,
                  link: "/solutions/consulting-training",
                },
                {
                  title: "AI Audit",
                  desc: "A structured assessment of current processes, data readiness, systems, and AI opportunities.",
                  icon: <ShieldCheck className="w-6 h-6" />,
                  link: "/solutions/ai-audit",
                },
              ].map((solution, idx) => (
                <Link key={idx} href={solution.link} className="group">
                  <Card className="h-full bg-card border-white/5 hover:border-primary/50 transition-all duration-300">
                    <CardHeader>
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-background transition-colors duration-300 text-primary">
                        {solution.icon}
                      </div>
                      <CardTitle className="text-xl">{solution.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground leading-relaxed">{solution.desc}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Why Saksham AI Section */}
        <section id="why-us" className="py-24 overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="lg:w-1/2">
                <Badge variant="outline" className="mb-4 text-primary border-primary/20 bg-primary/5">
                  The Saksham AI Edge
                </Badge>
                <h2 className="text-3xl md:text-5xl font-bold mb-8 tracking-tight">
                  Why <span className="text-primary italic">Saksham AI</span>?
                </h2>

                <div className="space-y-6">
                  {[
                    {
                      title: "Built for SME challenges",
                      desc: "Solutions tailored for small and medium-sized businesses with specific budget and scale needs.",
                      icon: <TrendingUp className="w-5 h-5 text-primary" />,
                    },
                    {
                      title: "Faster lead response",
                      desc: "Instant AI engagement ensures you never lose a lead due to delayed human response.",
                      icon: <Clock className="w-5 h-5 text-primary" />,
                    },
                    {
                      title: "Affordable & scalable",
                      desc: "Cost-effective AI implementations that grow alongside your business success.",
                      icon: <Zap className="w-5 h-5 text-primary" />,
                    },
                    {
                      title: "Local business understanding",
                      desc: "India-focused expertise that understands local market dynamics and SME operations.",
                      icon: <ShieldCheck className="w-5 h-5 text-primary" />,
                    },
                  ].map((item, idx) => (
                    <div key={idx} className="flex gap-4 group">
                      <div className="mt-1 p-2 rounded-full bg-primary/10 group-hover:bg-primary group-hover:text-background transition-colors duration-300">
                        {item.icon}
                      </div>
                      <div>
                        <h4 className="font-semibold text-lg">{item.title}</h4>
                        <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:w-1/2 relative">
                <div className="relative z-10 rounded-2xl border border-white/10 bg-card/50 backdrop-blur-xl overflow-hidden shadow-2xl">
                  <div className="p-1 border-b border-white/5 bg-muted/50 flex items-center gap-1.5 px-4 h-10">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                  </div>
                  <div className="p-12 aspect-square md:aspect-video bg-background/20 flex flex-col justify-center items-center text-center">
                    <div className="relative">
                      <Bot className="w-20 h-20 text-primary mb-6 animate-pulse" />
                      <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary rounded-full flex items-center justify-center animate-bounce">
                        <Zap className="w-4 h-4 text-background" />
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold mb-3 tracking-tight">AI ROI Dashboard</h3>
                    <p className="text-muted-foreground max-w-sm leading-relaxed">
                      Visualize efficiency gains and growth metrics in real-time with our custom AI integration panels.
                    </p>
                    <Button variant="link" className="mt-4 text-primary group">
                      Learn how it works{" "}
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
                {/* Decorative background blurs */}
                <div className="absolute -top-20 -right-20 w-80 h-80 bg-primary/20 blur-[100px] rounded-full animate-pulse" />
                <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-blue-500/10 blur-[100px] rounded-full" />
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-24 border-t border-white/5 bg-gradient-to-b from-transparent to-muted/20">
          <div className="container mx-auto px-4">
            <div className="bg-primary/90 backdrop-blur-sm rounded-3xl p-12 text-center text-background relative overflow-hidden shadow-2xl border border-white/10">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.3)_0%,transparent_70%)] pointer-events-none" />
              <h2 className="text-3xl md:text-6xl font-extrabold mb-6 relative z-10 tracking-tight">
                Ready to AI-Empower your Business?
              </h2>
              <p className="text-lg md:text-xl mb-10 opacity-90 max-w-2xl mx-auto relative z-10 font-medium">
                Join the SME revolution in India. Practical, scalable, and ROI-driven AI implementation starts here.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
                <Button
                  size="lg"
                  variant="secondary"
                  className="h-14 px-10 text-lg font-bold w-full sm:w-auto hover:scale-105 transition-transform"
                  asChild
                >
                  <Link href="/contact">Start Your AI Audit</Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-14 px-10 text-lg font-bold border-background/20 hover:bg-background/10 w-full sm:w-auto text-background bg-transparent"
                  asChild
                >
                  <Link href="/contact">
                    Talk to Us <Phone className="ml-2 w-5 h-5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
