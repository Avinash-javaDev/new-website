"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Mail, Phone, MapPin, MessageSquare, Bot } from "lucide-react"
import { contactConfig } from "@/config/contact"
import { TalkToAIButton } from "@/components/talk-to-ai-button"

export default function ContactPage() {
  const initialFormState = {
    fullName: "",
    companyName: "",
    website: "",
    country: "",
    industry: "",
    email: "",
    phone: "",
    positionTitle: "",
    decisionMaker: "",
    budgetRange: "",
    timeline: "",
    lookingFor: "",
    briefDescription: "",
  }

  const [form, setForm] = useState(initialFormState)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")
  const [currentStep, setCurrentStep] = useState(1)

  // Required fields mapped properly per step
  const stepValidation: Record<number, (keyof typeof form)[]> = {
    1: ["companyName", "country"],
    2: ["fullName", "email"],
    3: ["industry", "positionTitle"],
    4: [],
    5: ["budgetRange"],
  }

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

 const validateCurrentStep = () => {
  const requiredFields = stepValidation[currentStep] || []

  for (const field of requiredFields) {
    const value = form[field]
    if (!value || value.trim() === "") {
      setMessage("Please fill all mandatory fields marked with *.")
      return false
    }
  }

  setMessage("")
  return true
}


 const nextStep = () => {
  setMessage("")  // ⭐ clear old error first

  const isValid = validateCurrentStep()

  if (!isValid) {
    setMessage("Please fill all mandatory fields marked with *.")
    return
  }

  setCurrentStep((prev) => Math.min(prev + 1, 5))
}




 const prevStep = () => {
  setMessage("")  // ⭐ clear error
  setCurrentStep((prev) => Math.max(prev - 1, 1))
}


  const submitForm = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    // Final validation before submit
    const allRequired: (keyof typeof form)[] = [
      "fullName",
      "companyName",
      "country",
      "industry",
      "positionTitle",
      "budgetRange",
    ]

    for (const field of allRequired) {
      const value = form[field]
      if (!value || value.trim() === "") {
        setMessage("Please fill all mandatory fields marked with *.")
        return
      }
    }

    setLoading(true)

    try {
      // Trim all values before sending
      const cleanedForm = Object.fromEntries(
        Object.entries(form).map(([key, value]) => [
          key,
          typeof value === "string" ? value.trim() : value,
        ])
      )

      const response = await fetch("/api/submitForm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cleanedForm),
      })

      const result = await response.json()

      if (response.ok) {
        setMessage("Submitted successfully!")
        setForm(initialFormState)
        setCurrentStep(1)

        // Only auto-clear success
        setTimeout(() => setMessage(""), 4000)
      } else {
        setMessage(result.error || "Something went wrong while submitting.")
      }
    } catch (error) {
      console.error("Submission error:", error)
      setMessage("Network error. Please try again.")
    } finally {
      setLoading(false)
    }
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

            {/* Contact Form with new multi-step fields but same colors */}
            <Card className="bg-card border-white/5 shadow-2xl overflow-hidden">
              <CardHeader className="bg-muted/50 border-b border-white/5 p-8 text-center">

                <CardTitle className="text-2xl font-bold italic">Submit your Inquiry</CardTitle>
                <CardDescription>
                  Answer a few quick questions about your business and AI needs so our team can prepare a tailored
                  response.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-8">
                <form onSubmit={submitForm} className="space-y-6">
                  {/* Step info */}
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>Step {currentStep} of 5</span>
                  </div>

                  {/* Step 1 */}
                  {currentStep === 1 && (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">
                          Company Name <span className="text-red-500">*</span>
                        </label>
                        <Input name="companyName" value={form.companyName} onChange={handleInputChange} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Website (optional)</label>
                        <Input name="website" value={form.website} onChange={handleInputChange} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">
                          Country <span className="text-red-500">*</span>
                        </label>
                        <Input name="country" value={form.country} onChange={handleInputChange} />
                      </div>
                    </div>
                  )}

                  {/* Step 2 */}
                  {currentStep === 2 && (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">
                          Full Name <span className="text-red-500">*</span>
                        </label>
                        <Input name="fullName" value={form.fullName} onChange={handleInputChange} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">
                          Email <span className="text-red-500">*</span>
                        </label>
                        <Input name="email" type="email" value={form.email} onChange={handleInputChange} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Phone (optional)</label>
                        <Input name="phone" type="tel" value={form.phone} onChange={handleInputChange} />
                      </div>
                    </div>
                  )}

                  {/* Step 3 */}
                  {currentStep === 3 && (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">
                          Industry <span className="text-red-500">*</span>
                        </label>
                        <Input name="industry" value={form.industry} onChange={handleInputChange} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">
                          Position / Title <span className="text-red-500">*</span>
                        </label>
                        <select
                          name="positionTitle"
                          value={form.positionTitle}
                          onChange={handleInputChange}
                          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                        >
                          <option value="">Select position</option>
                          <option value="CEO / Founder">CEO / Founder</option>
                          <option value="Director / VP">Director / VP</option>
                          <option value="Head of Department">Head of Department</option>
                          <option value="Manager">Manager</option>
                          <option value="Individual Contributor">Individual Contributor</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Are you a decision maker?</label>
                        <select
                          name="decisionMaker"
                          value={form.decisionMaker}
                          onChange={handleInputChange}
                          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                        >
                          <option value="">Select</option>
                          <option value="Yes">Yes</option>
                          <option value="Influencer">Influencer</option>
                          <option value="No">No</option>
                        </select>
                      </div>
                    </div>
                  )}

                  {/* Step 4 */}
                  {currentStep === 4 && (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">What are you looking for?</label>
                        <select
                          name="lookingFor"
                          value={form.lookingFor}
                          onChange={handleInputChange}
                          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                        >
                          <option value="">Select an option</option>
                          <option value="AI Audit">AI Audit</option>
                          <option value="AI Consultancy & Automation">AI Consultancy & Automation</option>
                          <option value="AI Training & Education">AI Training & Education</option>
                          <option value="AI SaaS Solutions">AI SaaS Solutions</option>
                          <option value="AI Outsourcing / Dedicated Team">AI Outsourcing / Dedicated Team</option>
                          <option value="Custom AI Software / Product Development">
                            Custom AI Software / Product Development
                          </option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Brief description of requirement</label>
                        <Textarea
                          name="briefDescription"
                          value={form.briefDescription}
                          onChange={handleInputChange}
                          className="min-h-[100px]"
                        />
                      </div>
                    </div>
                  )}

                {/* Step 5 */}
{currentStep === 5 && (
  <div className="space-y-4">
    <div className="space-y-2">
      <label className="text-sm font-medium">
        Estimated Budget for AI Initiative <span className="text-red-500">*</span>
      </label>

      <Input
        type="number"
        name="budgetRange"
        value={form.budgetRange}
        onChange={handleInputChange}
        placeholder="Enter budget amount (e.g. 5000)"
        min="0"
        step="1"
      />
    </div>

    <div className="space-y-2">
      <label className="text-sm font-medium">
        Timeline
      </label>

      <Input
        type="text"
        name="timeline"
        value={form.timeline}
        onChange={handleInputChange}
        placeholder="e.g. 6 months, 1 year, 1.5 years"
      />
    </div>
  </div>
)}



                  {/* Navigation + submit */}
                  <div className="flex items-center justify-between pt-4 border-t border-white/5">
                    {currentStep > 1 ? (
                      <Button type="button" variant="outline" onClick={prevStep}>
                        Previous
                      </Button>
                    ) : (
                      <span />
                    )}

                    {currentStep < 5 ? (
                      <Button type="button" onClick={nextStep}>
                        Next
                      </Button>
                    ) : (
                      <Button type="submit" disabled={loading} className="min-w-[150px]">
                        {loading ? "Submitting..." : "Submit Inquiry"}
                      </Button>
                    )}
                  </div>

                  {message && (
                    <div
                    className={`mt-4 rounded-md border px-3 py-2 text-sm text-center ${

                        message.includes("successfully")
                           ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-300"
                          : "bg-destructive/10 border-destructive/40 text-destructive"
                      }`}
                    >
                      {message}
                    </div>
                  )}

                  
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
