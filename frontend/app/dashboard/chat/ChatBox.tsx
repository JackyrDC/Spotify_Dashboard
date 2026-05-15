"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, Loader2 } from "lucide-react"
import { useQuery } from "@/app/features/useQuery"
import { QueryStatus } from "@/app/shared/types"

const SUGGESTIONS = [
  "What are the 10 most popular genres?",
  "Which artist has the most tracks?",
  "Top 5 most danceable songs?",
  "Average energy by genre?",
]

interface ChatBoxProps {
  onSubmit: (question: string) => void
  status: string
  sql?: string
  error?: string | null
}

export function ChatBox({ onSubmit, status, sql, error }: ChatBoxProps) {
  const [input, setInput] = useState("")

  function handleSubmit() {
    if (!input.trim() || status === "loading") return
    onSubmit(input.trim())
  }

  function handleSuggestion(suggestion: string) {
    setInput(suggestion)
    onSubmit(suggestion)
  }

  return (
    <Card className="bg-gray-900 border-gray-800">
      <CardHeader>
        <CardTitle className="text-green-400 text-lg">
          Ask about the data
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">

        {/* Input */}
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            placeholder="e.g. What are the most energetic genres?"
            className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
          />
          <Button
            onClick={handleSubmit}
            disabled={status === "loading"}
            className="bg-green-500 hover:bg-green-400 text-black font-semibold"
          >
            {status === "loading"
              ? <Loader2 className="w-4 h-4 animate-spin" />
              : <Search className="w-4 h-4" />
            }
          </Button>
        </div>

        {/* Suggestions */}
        <div className="flex flex-wrap gap-2">
          {SUGGESTIONS.map((s) => (
            <Badge
              key={s}
              variant="outline"
              className="cursor-pointer border-gray-700 text-gray-400 hover:border-green-500 hover:text-green-400 transition-colors"
              onClick={() => handleSuggestion(s)}
            >
              {s}
            </Badge>
          ))}
        </div>

        {/* SQL generado */}
        {data?.sql && (
          <div className="bg-gray-950 rounded-lg p-3">
            <p className="text-xs text-gray-500 mb-1">Generated SQL</p>
            <code className="text-xs text-green-300">{data.sql}</code>
          </div>
        )}

        {/* Error */}
        {error && (
          <p className="text-red-400 text-sm">{error}</p>
        )}

      </CardContent>
    </Card>
  )
}