"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { QueryResponse } from "@/app/shared/types"

interface ResultsTableProps {
  data: QueryResponse | null
  status: string
}

export function ResultsTable({ data, status }: ResultsTableProps) {
  if (!data || status === "idle") return null

  const results = data.results
  if (!results.length) return (
    <Card className="bg-gray-900 border-gray-800">
      <CardContent className="p-6">
        <p className="text-gray-500 text-sm">No results found.</p>
      </CardContent>
    </Card>
  )

  const columns = Object.keys(results[0])

  return (
    <Card className="bg-gray-900 border-gray-800">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-white text-lg">Results</CardTitle>
        <Badge variant="outline" className="border-green-500 text-green-400">
          {results.length} rows
        </Badge>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-72">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-800">
                {columns.map((col) => (
                  <th key={col} className="text-left text-gray-400 pb-2 pr-4 font-medium">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {results.map((row, i) => (
                <tr key={i} className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors">
                  {columns.map((col) => (
                    <td key={col} className="py-2 pr-4 text-gray-300">
                      {String(row[col] ?? "")}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}