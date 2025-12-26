import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import {
  Zap,
  MessageSquare,
  Workflow,
  Lightbulb,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ClipboardList,
  TrendingUp,
} from "lucide-react"

const solutions = {
  "ai-crm": {
    title: "AI CRM & Sales Automation",
    subtitle: "Turn every lead into a loyal customer with intelligent automation.",
    description:
      "AI-powered lead qualification, chat & voice agents, smart routing, and proposal generation built into your sales funnel.",
    icon: <Zap className="w-12 h-12" />,
    features: [
      "AI-powered lead qualification",
      "Smart routing to best-fit sales agents",
      "Automated proposal generation",
      "Intelligent follow-up sequences",
      "CRM data enrichment",
    ],
    benefits:
      "Reduce manual data entry by 80% and increase lead conversion rates with real-time response capabilities.",
  },
  "voice-chat-agents": {
    title: "AI Voice & Chat Agents",
    subtitle: "24x7 human-like engagement in any language.",
    description:
      "Multi-modal AI assistants that handle customer queries, qualify leads, and provide 24x7 support without human intervention.",
    icon: <MessageSquare className="w-12 h-12" />,
    features: [
      "Natural language understanding",
      "Multi-lingual support (Hindi, English, etc.)",
      "Seamless human handoff",
      "Appointment scheduling integration",
      "Sentiment analysis and reporting",
    ],
    benefits: "Provide instant support 24x7 and handle 10x more customer interactions without increasing head count.",
  },
  "automation-workflows": {
    title: "AI Automation & Workflows",
    subtitle: "Automate the repetitive, focus on the creative.",
    description:
      "Custom-built workflows that use intelligent AI nodes to connect your apps and automate complex business processes.",
    icon: <Workflow className="w-12 h-12" />,
    features: [
      "Cross-platform app integration",
      "Intelligent data processing",
      "Automated document sorting",
      "Custom n8n and Zapier workflows",
      "Operational bottleneck removal",
    ],
    benefits: "Save hundreds of hours per month by automating repetitive data movement and administrative tasks.",
  },
  "consulting-training": {
    title: "AI Consulting & Training",
    subtitle: "Strategic roadmap for your SME's AI future.",
    description:
      "Expert guidance from readiness assessment to hands-on training for your entire team to ensure successful AI adoption.",
    icon: <Lightbulb className="w-12 h-12" />,
    features: [
      "AI readiness assessment",
      "Custom implementation roadmaps",
      "Hands-on team training",
      "Strategy and ROI workshops",
      "Continuous optimization support",
    ],
    benefits: "Avoid costly implementation mistakes and ensure your team actually uses the AI tools you build.",
  },
  "ai-audit": {
    title: "AI Audit",
    subtitle: "Discover your hidden growth opportunities with AI.",
    description:
      "A structured assessment of your SME’s current processes, data readiness, and systems to identify high-ROI AI opportunities.",
    icon: <ShieldCheck className="w-12 h-12" />,
    features: [
      "Business process review",
      "Data & technology readiness assessment",
      "AI opportunity identification",
      "Risk & cost-benefit analysis",
      "Actionable quick-win roadmap",
    ],
    benefits:
      "Get a clear, low-risk plan for AI adoption tailored specifically to your business's current maturity level.",
  },
}

export default function SolutionPage({ params }: { params: { slug: string } }) {
  const solution = solutions[params.slug as keyof typeof solutions]

  if (!solution) {
    notFound()
  }

  return (
    <div className="flex flex-col min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,var(--color-primary)_0%,transparent_50%)] opacity-10 pointer-events-none" />

        <div className="container relative mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-2/3">
              <Badge variant="outline" className="mb-6 px-4 py-1 border-primary/20 bg-primary/5 text-primary">
                Saksham AI Solutions
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">{solution.title}</h1>
              <p className="text-xl md:text-2xl text-primary font-medium mb-6 italic">{solution.subtitle}</p>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mb-8">{solution.description}</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="h-12 px-8 font-semibold" asChild>
                  <Link href="/contact">Book Free Consultation</Link>
                </Button>
                <Button size="lg" variant="outline" className="h-12 px-8 font-semibold bg-transparent" asChild>
                  <Link href="/contact">Inquire about {params.slug.replace("-", " ")}</Link>
                </Button>
              </div>
            </div>
            <div className="lg:w-1/3 flex justify-center">
              <div className="w-48 h-48 md:w-64 md:h-64 rounded-3xl bg-primary/10 flex items-center justify-center text-primary relative group">
                <div className="absolute inset-0 bg-primary/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />
                <div className="relative z-10 transition-transform duration-500 group-hover:scale-110">
                  {solution.icon}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features & Benefits */}
      <section className="py-24 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                <ClipboardList className="text-primary" /> Key Features
              </h2>
              <div className="grid gap-4">
                {solution.features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-4 p-4 rounded-xl bg-card border border-white/5 group hover:border-primary/30 transition-colors"
                  >
                    <CheckCircle2 className="text-primary shrink-0" />
                    <span className="font-medium text-lg">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-12">
              <div>
                <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                  <TrendingUp className="text-primary" /> Business Impact
                </h2>
                <div className="p-8 rounded-2xl bg-primary text-background font-medium text-xl leading-relaxed shadow-xl">
                  "{solution.benefits}"
                </div>
              </div>
              <div className="bg-card border border-white/5 rounded-2xl p-8">
                <h3 className="text-xl font-bold mb-4">Why SMEs choose this solution?</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Unlike enterprise software that takes months to deploy, our {solution.title} is designed for rapid 2-4
                  week implementation with local support and affordable SME pricing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4 italic">Implementation Process</h2>
            <p className="text-muted-foreground">Our ROI-driven approach to AI adoption.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", name: "Audit", desc: "Process review & identification" },
              { step: "02", name: "Strategy", desc: "Custom ROI roadmap design" },
              { step: "03", name: "Build", desc: "AI development & integration" },
              { step: "04", name: "Scale", desc: "Training & continuous growth" },
            ].map((p, idx) => (
              <div key={idx} className="relative group">
                <div className="mb-4 text-5xl font-black text-primary/10 group-hover:text-primary transition-colors duration-500">
                  {p.step}
                </div>
                <h4 className="text-xl font-bold mb-2">{p.name}</h4>
                <p className="text-sm text-muted-foreground">{p.desc}</p>
                {idx < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 translate-x-1/2 text-primary opacity-20">
                    <ArrowRight />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dynamic CTA */}
      <section className="py-24 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-background mb-8 tracking-tight">
            Interested in {solution.title}?
          </h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" variant="secondary" className="h-14 px-10 text-lg font-bold" asChild>
              <Link href="/contact">Request a Demo</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-14 px-10 text-lg font-bold border-background/20 hover:bg-background/10 text-background bg-transparent"
              asChild
            >
              <Link href="/contact">Talk to an AI Expert</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
