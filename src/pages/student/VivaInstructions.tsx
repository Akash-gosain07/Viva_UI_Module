// src/pages/student/VivaInstructions.tsx
import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import {
  Mic2, Clock, Globe, Shield, CheckCircle, AlertTriangle,
  ChevronRight, BookOpen, Volume2, Wifi,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { PageHeader } from "@/components/common/PageHeader"
import { useState } from "react"

const rules = [
  "Ensure you are in a quiet environment with minimal background noise before starting.",
  "Allow browser microphone access when prompted. The examination cannot proceed without it.",
  "Each question has a time limit. Answer within the allocated time to avoid auto-submission.",
  "Speak clearly and at a moderate pace. The AI transcribes your responses in real time.",
  "Do not refresh the page or navigate away during the examination — session will be flagged.",
  "You may pause briefly between thoughts, but avoid extended silence (>30 seconds).",
  "Each question can be answered only once. Review carefully before submitting.",
  "Technical issues must be reported within 24 hours of the examination via the support portal.",
]

const languages = [
  { code: "EN", name: "English", native: "English" },
  { code: "HI", name: "Hindi", native: "हिन्दी" },
  { code: "TA", name: "Tamil", native: "தமிழ்" },
  { code: "TE", name: "Telugu", native: "తెలుగు" },
  { code: "KN", name: "Kannada", native: "ಕನ್ನಡ" },
  { code: "ML", name: "Malayalam", native: "മലയാളം" },
  { code: "MR", name: "Marathi", native: "मराठी" },
  { code: "BN", name: "Bengali", native: "বাংলা" },
]

const checklist = [
  { id: "mic", label: "Microphone connected and working" },
  { id: "quiet", label: "In a quiet environment" },
  { id: "browser", label: "Using a supported browser (Chrome, Firefox, Edge)" },
  { id: "internet", label: "Stable internet connection" },
  { id: "rules", label: "Read and understood all examination rules" },
]

export function VivaInstructions() {
  const navigate = useNavigate()
  const [checked, setChecked] = useState<Record<string, boolean>>({})
  const allChecked = checklist.every((item) => checked[item.id])

  return (
    <div className="max-w-4xl mx-auto">
      <PageHeader
        title="Examination Instructions"
        description="Data Structures & Algorithms · 10 Questions · 30 Minutes"
        breadcrumbs={[
          { label: "Dashboard", href: "/student/dashboard" },
          { label: "Viva Instructions" },
        ]}
      />

      <div className="grid md:grid-cols-3 gap-4 mb-6">
        {[
          { icon: Clock, label: "Duration", value: "30 Minutes", color: "text-blue-600", bg: "bg-blue-50" },
          { icon: Mic2, label: "Format", value: "Voice Response", color: "text-purple-600", bg: "bg-purple-50" },
          { icon: Globe, label: "Language", value: "8 Supported", color: "text-green-600", bg: "bg-green-50" },
        ].map((item, i) => {
          const Icon = item.icon
          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <Card>
                <CardContent className="p-4 flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${item.bg}`}>
                    <Icon className={`w-4 h-4 ${item.color}`} />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">{item.label}</p>
                    <p className="text-sm font-semibold">{item.value}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {/* Rules */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Shield className="w-4 h-4 text-amber-600" />
              Rules & Regulations
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {rules.map((rule, i) => (
              <div key={i} className="flex gap-2.5 text-sm">
                <span className="w-4 h-4 bg-slate-100 rounded-full flex items-center justify-center text-xs font-medium text-slate-600 flex-shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <span className="text-slate-600 leading-relaxed">{rule}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="space-y-4">
          {/* Supported Languages */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Globe className="w-4 h-4 text-green-600" />
                Supported Languages
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-2">
                {languages.map((lang) => (
                  <div key={lang.code} className="flex items-center gap-2 p-2 bg-slate-50 rounded-md">
                    <Badge variant="outline" className="text-xs px-1.5 font-mono">
                      {lang.code}
                    </Badge>
                    <div>
                      <p className="text-xs font-medium">{lang.name}</p>
                      <p className="text-xs text-muted-foreground">{lang.native}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Technical Requirements */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Wifi className="w-4 h-4 text-blue-600" />
                Technical Requirements
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {[
                { icon: Volume2, text: "Working microphone (built-in or external)" },
                { icon: Wifi, text: "Stable broadband connection (5+ Mbps)" },
                { icon: BookOpen, text: "Modern browser: Chrome 90+, Firefox 85+, Edge 90+" },
              ].map((req, i) => {
                const Icon = req.icon
                return (
                  <div key={i} className="flex items-center gap-2 text-sm text-slate-600">
                    <Icon className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
                    {req.text}
                  </div>
                )
              })}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Pre-exam checklist */}
      <Card className="mb-6">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-green-600" />
            Pre-Examination Checklist
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-2 gap-3">
            {checklist.map((item) => (
              <label key={item.id} className="flex items-center gap-3 cursor-pointer group">
                <div
                  onClick={() => setChecked((c) => ({ ...c, [item.id]: !c[item.id] }))}
                  className={`w-4 h-4 rounded border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                    checked[item.id]
                      ? "bg-green-600 border-green-600"
                      : "border-slate-300 group-hover:border-green-400"
                  }`}
                >
                  {checked[item.id] && (
                    <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                <span className="text-sm text-slate-700">{item.label}</span>
              </label>
            ))}
          </div>

          {!allChecked && (
            <div className="flex items-center gap-2 mt-4 p-3 bg-amber-50 border border-amber-100 rounded-md text-xs text-amber-700">
              <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0" />
              Please check all items before proceeding to the examination.
            </div>
          )}
        </CardContent>
      </Card>

      <Separator className="mb-6" />

      <div className="flex items-center justify-between">
        <Button variant="outline" onClick={() => navigate("/student/dashboard")}>
          Return to Dashboard
        </Button>
        <Button
          size="lg"
          disabled={!allChecked}
          onClick={() => navigate("/student/viva")}
        >
          Start Examination <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}
