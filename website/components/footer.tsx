import Link from "next/link"
import { Bot, Mail, Phone, MapPin } from "lucide-react"
import { contactConfig } from "@/config/contact"

export function Footer() {
  return (
    <footer className="py-16 border-t border-white/5 bg-muted/10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
                <Bot className="text-background w-4 h-4" />
              </div>
              <span className="text-lg font-bold tracking-tight">Saksham AI</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              India-focused Artificial Intelligence company helping SMEs leverage AI to improve efficiency and growth.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-sm uppercase tracking-wider">Solutions</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/solutions/ai-crm" className="hover:text-primary transition-colors">
                  AI CRM
                </Link>
              </li>
              <li>
                <Link href="/solutions/voice-chat-agents" className="hover:text-primary transition-colors">
                  AI Agents
                </Link>
              </li>
              <li>
                <Link href="/solutions/automation-workflows" className="hover:text-primary transition-colors">
                  Workflows
                </Link>
              </li>
              <li>
                <Link href="/solutions/consulting-training" className="hover:text-primary transition-colors">
                  Consulting
                </Link>
              </li>
              <li>
                <Link href="/solutions/ai-audit" className="hover:text-primary transition-colors">
                  AI Audit
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-sm uppercase tracking-wider">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/about" className="hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/resources" className="hover:text-primary transition-colors">
                  Resources
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-primary transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-sm uppercase tracking-wider">Contact</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-primary" />
                <span>{contactConfig.email}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary" />
                <span>{contactConfig.phone}</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary shrink-0" />
                <span>{contactConfig.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Saksham AI Solutions. All rights reserved.</p>
          <p>Built for the future of Indian SMEs.</p>
        </div>
      </div>
    </footer>
  )
}
