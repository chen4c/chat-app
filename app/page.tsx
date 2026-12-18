"use client"

import { useState, type FormEvent } from "react"
import { useChat } from "@ai-sdk/react"

import { ChatComposer } from "@/components/chat/ChatComposer"
import { ChatHeader } from "@/components/chat/ChatHeader"
import { ChatTranscript } from "@/components/chat/ChatTranscript"

export default function Page() {
  const [input, setInput] = useState("")
  const { messages, sendMessage, status, stop, error } = useChat()
  const isGenerating = status === "submitted" || status === "streaming"

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const text = input.trim()
    if (!text || isGenerating) return

    setInput("")
    void sendMessage({ text })
  }

  return (
    <main className="flex min-h-svh items-center justify-center bg-muted/30 p-3 sm:p-6">
      <section className="flex h-[min(900px,calc(100svh-1.5rem))] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border bg-background shadow-sm sm:h-[min(900px,calc(100svh-3rem))]">
        <ChatHeader />
        <ChatTranscript
          messages={messages}
          isGenerating={isGenerating}
          onSuggestionSelect={setInput}
        />
        <ChatComposer
          input={input}
          onInputChange={setInput}
          onSubmit={handleSubmit}
          isGenerating={isGenerating}
          error={error}
          onStop={stop}
        />
      </section>
    </main>
  )
}
