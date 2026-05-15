import { useState } from "react"
import axios from "axios"
import { QueryRequest, QueryResponse, QueryStatus } from "@/app/shared/types"

export function useQuery() {
  const [status, setStatus] = useState<QueryStatus>("idle")
  const [data, setData] = useState<QueryResponse | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function executeQuery(question: string) {
    setStatus("loading")
    setError(null)
    setData(null)

    try {
      const request: QueryRequest = { question }
      const response = await axios.post<QueryResponse>(
        "http://localhost:8000/api/query",
        request
      )
      setData(response.data)
      setStatus("success")
    } catch (err) {
      const message = axios.isAxiosError(err)
        ? err.response?.data?.detail ?? "Connection error"
        : "Unexpected error"
      setError(message)
      setStatus("error")
    }
  }

  function reset() {
    setStatus("idle")
    setData(null)
    setError(null)
  }

  return { status, data, error, executeQuery, reset }
}