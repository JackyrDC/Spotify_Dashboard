"use client"

import { ChatBox } from "@/app/dashboard/chat/ChatBox"
import { ResultsTable } from "../app/dashboard/results/resultsTable"
import { useQuery } from "../app/features/useQuery"

export default function Home() {
  const { status, data, error, executeQuery } = useQuery()

  return (
    <main className="min-h-screen bg-gray-950 text-white p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-green-400 mb-1">
            Spotify AI Dashboard
          </h1>
          <p className="text-gray-400">
            Ask anything about 113,999 tracks in natural language
          </p>
        </div>

        <ChatBox />
        <ResultsTable data={data} status={status} />
      </div>
    </main>
  )
}